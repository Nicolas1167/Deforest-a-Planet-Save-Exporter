# Deforest a Planet · Save tools

[Open the tools website](https://deforest.ism-tools.com/) · [View the game on Steam](https://store.steampowered.com/app/5326060/)

Choose where you played **Deforest a Planet**. Both routes transfer progress to Steam on Windows. Back up your PC save first. Progress cannot be merged.

| Starting point | Tool | Availability |
| --- | --- | --- |
| Android phone | [Android to PC Save Exporter](https://deforest.ism-tools.com/#requirements) | Public beta · USB |
| itch.io | [Browser extension](#itchio-to-pc) | Manual install · Chrome or Edge |
| Downloaded save | [Windows Save Importer](https://deforest.ism-tools.com/windows.html) | Planned · use the manual steps below for now |

## Android to PC

1. Save and close the game on Android. Open [the exporter](https://deforest.ism-tools.com/) in desktop Chrome or Edge. Use your PC for this step. The USB picker on the phone cannot select the phone itself. No browser extension is needed.
2. Enable USB debugging in Android Developer options. Connect your unlocked phone to a trusted PC with a USB data cable.
3. Click **Connect device**, select your phone and approve the debugging prompt. Click **Find save files**.
4. Download `deforest-save-11.json` and its `.bak` if available. Disconnect and turn off USB debugging.
5. Follow [the Android import instructions](https://deforest.ism-tools.com/#import). Launch the game and verify your planet and progress.

The exporter reads only those two files from `Android/data/com.venusiangames.deforestaplanet/files/`. It does not upload or convert them. **Compatibility across versions is unconfirmed.** Keep the Android originals and a separate copy of your entire Steam save folder.

## itch.io to PC

Move your [itch.io game](https://venusian-games.itch.io/deforest-a-planet) to **Steam on Windows** using Chrome or Microsoft Edge. The extension downloads a copy of your browser save. You choose when to put it in the Steam folder.

**[Download the extension ZIP](https://github.com/Nicolas1167/Deforest-a-Planet-Save-Exporter/releases/latest/download/Deforest-a-Planet-Save-Exporter.zip)** | [Report a problem](https://github.com/Nicolas1167/Deforest-a-Planet-Save-Exporter/issues)

> **Back up your Steam save first.** Importing replaces your Steam progress. The two games cannot be merged. Your itch.io save stays in your browser.

### 1. Install in Chrome or Edge

This manual installation is available while the Chrome Web Store submission is under review.

1. Download the extension ZIP above. In File Explorer, right-click it and choose **Extract All**. Keep the extracted folder somewhere permanent.
2. Use the **same browser and profile** where you played. Paste `chrome://extensions` in Chrome's address bar or `edge://extensions` in Edge's.
3. Turn on **Developer mode** and click **Load unpacked**.
4. Select the extracted folder containing `manifest.json`. Select the folder, not the ZIP or the file.
5. Open the puzzle-piece menu and look for **Save Exporter for Deforest a Planet**.

### 2. Download your itch.io save

1. Open [Deforest a Planet on itch.io](https://venusian-games.itch.io/deforest-a-planet). Start the game, confirm your progress and let it autosave.
2. Keep that tab active. Open the extension and click **Download save**.
3. Check the planet number in the popup. Find `deforest-save-11.json` in your downloads. Keep a copy outside the Steam folder.

### 3. Import into Steam on Windows

1. If you have never launched the Steam edition, run it once so it creates a save. Quit the game and wait for Steam Cloud to finish syncing if enabled.
2. Open File Explorer (**Windows + E**) or the Run dialog (**Windows + R**, or search for **Run** in the Start menu). Paste the following path into the address bar or the Run box and press **Enter**.

   `%USERPROFILE%\AppData\LocalLow\Venusian Games\Deforest a Planet\`

3. Show file name extensions in File Explorer. **Stop if the Steam save has a different number.** Copy `deforest-save-11.json` and `deforest-save-11.json.bak` (if present) to a separate backup folder. Verify the copies before continuing.
4. Copy the downloaded save into the game folder as `deforest-save-11.json`. Remove any download suffix such as ` (1)`. **Optional:** Make a second copy of the imported file there named `deforest-save-11.json.bak` so both files contain the same progress.
5. Launch through Steam. Check your planet and upgrades before continuing. If Steam shows a sync conflict, pause and verify which copy you want before choosing.

## Restore your original Steam save

Quit the game and wait for synchronization to finish. Move the current save and its .bak file (if present) out of the game folder. Copy the original files back from your backup, keeping their exact names. Relaunch through Steam and check your progress.

## Troubleshooting

- **No save found?** Check the browser profile and wait for an autosave. Do not clear site data. Doing so could erase your browser progress.
- **Can't read the game tab?** Check the extension's site access, reload itch.io and start the game again.
- **Unsupported format?** Version 1.1.0 checks for save version 9, epoch 11. Renaming a different save cannot convert it.
- **Finished transferring?** You can remove the extension from the extensions page. Manual installs do not update automatically.

## Compatibility and privacy

Tested on Windows from **itch.io V1.1.8P to Steam V1.2.3P** with Steam Cloud enabled. The downloaded cloud copy matched the imported local save after two exits. Restoring the original Steam progression and syncing it back to Steam Cloud also worked. Advanced itch.io saves and conflicts across multiple devices remain untested.

The extension uses browser scripting and navigation permissions to locate the embedded game on `venusian-games.itch.io` and `html-classic.itch.zone`. When you click **Download save**, it reads one local storage entry, checks the format and downloads the original JSON. It has no analytics or upload service. [Read the privacy policy](Deforest-a-Planet-Save-Exporter-Extension-1.1.0/privacy.html).

## Project notes

This unofficial community tool was developed with AI assistance and tested manually. Use it at your own risk. Game updates may break compatibility. I plan to maintain it until the developer provides a built-in transfer option or the tool is no longer needed.

For bug reports, include your browser, game versions and the exact error message. **Keep your save files private.** They contain device identifiers.

To inspect or test the source, load the [extension folder](Deforest-a-Planet-Save-Exporter-Extension-1.1.0) unpacked. No build step is required.

## Planned Windows Save Importer

Place `deforest-save-11.json` beside the script and double-click it with the game closed. The planned script will validate the file, back up the existing saves, replace the main save and verify the copy before showing the backup location. The goal is to use built-in Windows tools with no separate installation.

## License

[GNU General Public License v3.0 only](LICENSE) (GPL-3.0-only). Copyright (c) 2026 Nicolas1167.

You may use, modify and redistribute the extension under GPLv3. If you distribute a modified version, keep the license and copyright notices, identify your changes and provide the corresponding source under GPLv3. The game itself is not included.
