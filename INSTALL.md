# Google Maps Declutter — Installation Guide

Toggle your saved places (Favorites, Want to Visit, Starred, etc.) on Google Maps with one click. No more cluttered maps.

---

## Google Chrome / Chromium

1. Download or clone this repository and unzip it if needed.
2. Open Chrome and go to `chrome://extensions/`
3. Enable **Developer mode** (toggle in the top-right corner).
4. Click **"Load unpacked"** in the top-left.
5. Select the `gmaps-declutter` folder (the one containing `manifest.json`).
6. The extension icon should appear in your toolbar. Pin it for easy access:
   - Click the puzzle-piece icon (Extensions) in the toolbar.
   - Click the pin icon next to "Google Maps Declutter".
7. Open Google Maps and click the extension icon to toggle your saved places.

> **Note:** Chrome will show a warning banner about developer mode extensions on every launch. This is normal for unpacked extensions and can be dismissed.

### Updating (Chrome)
When you pull or download a new version:
1. Go to `chrome://extensions/`
2. Click the refresh icon (↻) on the Google Maps Declutter card.

---

## Microsoft Edge

Edge uses the same Manifest V3 format as Chrome, so the extension works as-is.

1. Download or clone this repository.
2. Open Edge and go to `edge://extensions/`
3. Enable **Developer mode** (toggle in the bottom-left).
4. Click **"Load unpacked"** in the top area.
5. Select the `gmaps-declutter` folder.
6. Pin the extension to your toolbar from the Extensions menu (puzzle-piece icon).
7. Open Google Maps and click the extension icon.

> **Note:** Edge may show a "Turn off developer extensions" prompt on launch. Click the three dots (⋯) and select "Keep" to suppress it for this extension.

---

## Mozilla Firefox

Firefox requires a slightly different format, but you can load it temporarily for testing or permanently via about:config.

### Temporary Install (resets on restart)
1. Open Firefox and go to `about:debugging#/runtime/this-firefox`
2. Click **"Load Temporary Add-on..."**
3. Navigate to the `gmaps-declutter` folder and select `manifest.json`.
4. The extension will load and appear in the toolbar.

> **Warning:** Temporary add-ons are removed when Firefox restarts. See the permanent method below.

### Permanent Install (unsigned)
1. Go to `about:config` in Firefox.
2. Search for `xpinstall.signatures.required` and set it to `false`.
   - **Note:** This only works on Firefox Developer Edition, Nightly, or ESR. Standard Firefox does not allow disabling signature checks.
3. Zip the contents of `gmaps-declutter` into a `.xpi` file:
   ```
   cd gmaps-declutter
   zip -r ../gmaps-declutter.xpi . -x '.git/*' 'resize_icons.py'
   ```
4. Open `about:addons` → click the gear icon → "Install Add-on From File..."
5. Select the `.xpi` file.

> **Firefox compatibility note:** Manifest V3 is supported in Firefox 109+. If you see errors, make sure you're on a recent version. Some Manifest V3 features may behave slightly differently — if the extension has issues on Firefox, the `host_permissions` in manifest.json may need to be moved to `permissions` for Firefox.

---

## Brave Browser

Brave is Chromium-based — the install is identical to Chrome.

1. Open Brave and go to `brave://extensions/`
2. Enable **Developer mode** (top-right toggle).
3. Click **"Load unpacked"**.
4. Select the `gmaps-declutter` folder.
5. Pin it and use it on Google Maps.

---

## Opera / Opera GX

1. Open Opera and go to `opera://extensions/`
2. Enable **Developer mode** (top-right toggle).
3. Click **"Load unpacked"**.
4. Select the `gmaps-declutter` folder.
5. Pin the extension from the sidebar Extensions panel.

---

## Vivaldi

1. Open Vivaldi and go to `vivaldi://extensions/`
2. Enable **Developer mode** (top-right toggle).
3. Click **"Load unpacked"**.
4. Select the `gmaps-declutter` folder.
5. The extension appears in the address bar area. Right-click to pin it.

---

## Arc Browser

1. Open Arc and go to `arc://extensions/` (or `chrome://extensions/`).
2. Enable **Developer mode**.
3. Click **"Load unpacked"**.
4. Select the `gmaps-declutter` folder.
5. The extension icon will appear in Arc's toolbar area.

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Extension icon doesn't appear | Click the Extensions puzzle-piece icon and pin it |
| "Manifest file is missing or unreadable" | Make sure you selected the folder containing `manifest.json`, not a parent folder |
| Nothing happens when clicking the icon | Make sure you're on `google.com/maps` — the extension only works on Maps tabs |
| Chrome/Edge nags about developer mode | This is expected for unpacked extensions — dismiss the banner |
| Firefox: "This add-on could not be installed" | Make sure you're on Firefox 109+ and try the temporary install method |

---

## Uninstalling

On any Chromium browser: Go to `chrome://extensions/` (or the browser's equivalent), find "Google Maps Declutter", and click **Remove**.

On Firefox: Go to `about:addons`, find the extension, click the three dots, and select **Remove**.
