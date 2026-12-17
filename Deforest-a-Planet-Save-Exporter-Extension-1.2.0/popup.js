const gamePage = "https://venusian-games.itch.io/deforest-a-planet";
const embedOrigin = "https://html-classic.itch.zone";
const saveKey = "deforest-a-planet.save.11";
const filename = "deforest-save-11.json";

const exportButton = document.querySelector("#export");
const gameLink = document.querySelector("#game");
const status = document.querySelector("#status");

class ExportError extends Error {}

function setStatus(message, state = "idle") {
  status.textContent = message;
  status.dataset.state = state;
}

async function activeGameTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.url || tab.id === undefined) return undefined;

  const page = new URL(tab.url);
  if (page.origin + page.pathname.replace(/\/$/, "") === gamePage) return tab;
}

// Chrome serializes these functions into separate documents. Pass all inputs explicitly.
function findGameEmbed(expectedPage) {
  if (location.origin + location.pathname.replace(/\/$/, "") !== expectedPage) return null;
  return document.querySelector("iframe#game_drop")?.src || null;
}

function readGameSave(expectedUrl, parentOrigin, key) {
  if (location.href !== expectedUrl ||
      location.ancestorOrigins.length !== 1 ||
      location.ancestorOrigins[0] !== parentOrigin) {
    return { error: "The game frame changed. Reload the game page and try again." };
  }

  try {
    return { json: localStorage.getItem(key) };
  } catch {
    return { error: "This browser blocked access to the game’s save. Check your site settings and try again." };
  }
}

function validateSave(json) {
  let save;
  try {
    save = JSON.parse(json);
  } catch {
    throw new ExportError("The browser save contains invalid JSON.");
  }

  if (save?.Version !== 9 || save.Epoch !== 11) {
    throw new ExportError("This save format is unsupported. This exporter supports version 9, epoch 11.");
  }

  if (!save.Meta || !save.Run ||
      !Number.isInteger(save.Meta.PlanetIndex) || save.Meta.PlanetIndex < 0 ||
      !Number.isInteger(save.Counter) || save.Counter < 0 ||
      typeof save.WorldSignature !== "string" || !save.WorldSignature) {
    throw new ExportError("The browser save is missing required game data.");
  }

  return save;
}

async function getSave(tabId) {
  const [page] = await chrome.scripting.executeScript({
    target: { tabId },
    func: findGameEmbed,
    args: [gamePage],
  });
  const embedUrl = page?.result;
  if (!embedUrl || new URL(embedUrl).origin !== embedOrigin) {
    throw new ExportError("Start the game on itch.io, wait for it to load, then try again.");
  }

  const frames = await chrome.webNavigation.getAllFrames({ tabId });
  const frame = frames?.find(({ parentFrameId, url }) => parentFrameId === 0 && url === embedUrl);
  if (!frame) {
    throw new ExportError("The game frame is still loading. Wait a moment and try again.");
  }

  const [entry] = await chrome.scripting.executeScript({
    target: { tabId, frameIds: [frame.frameId] },
    func: readGameSave,
    args: [embedUrl, new URL(gamePage).origin, saveKey],
  });
  if (entry?.result?.error) throw new ExportError(entry.result.error);
  const json = entry?.result?.json;
  if (json == null) {
    throw new ExportError("No compatible save was found. Play until the game autosaves, then try again.");
  }

  return json;
}

function downloadSave(json) {
  const url = URL.createObjectURL(new Blob([json], { type: "application/json" }));
  const link = Object.assign(document.createElement("a"), { href: url, download: filename });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

function showGameLink() {
  exportButton.hidden = true;
  gameLink.hidden = false;
  setStatus("Open the itch.io game in the browser profile where you played.");
}

async function initialize() {
  try {
    if (!await activeGameTab()) {
      showGameLink();
      return;
    }

    setStatus("Start the game and let it autosave before you download.");
    exportButton.disabled = false;
  } catch {
    showGameLink();
  }
}

exportButton.addEventListener("click", async () => {
  exportButton.disabled = true;
  exportButton.textContent = "Reading save…";
  setStatus("Reading your itch.io save.");

  try {
    const tab = await activeGameTab();
    if (!tab) {
      showGameLink();
      return;
    }

    const json = await getSave(tab.id);
    const save = validateSave(json);
    downloadSave(json);
    setStatus(`Download requested for planet ${save.Meta.PlanetIndex + 1}. Check your browser’s downloads.`, "success");
  } catch (error) {
    const message = error instanceof ExportError
      ? error.message
      : "Couldn’t read the game tab. Check that the extension has site access, then reload the itch.io page and retry.";
    setStatus(message, "error");
  } finally {
    exportButton.textContent = "Download save";
    exportButton.disabled = false;
  }
});

initialize();
