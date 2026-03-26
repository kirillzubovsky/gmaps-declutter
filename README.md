# Google Maps Declutter

A browser extension that toggles saved places (Favorites, Want to Visit, Starred, etc.) on Google Maps with one click. No more cluttered maps.

![Maps Declutter](icons/maps-declutter.png)

## The Problem

Google Maps shows all your saved places — favorites, starred locations, want-to-go pins, and bookmarked spots — all at once. If you've been saving places for years, your map becomes an unreadable mess of overlapping markers.

**Google provides no built-in way to hide them all at once.**

## The Solution

Maps Declutter adds a toolbar button that instantly hides (or shows) all your saved place markers. One click for a clean map. One click to bring them back.

## How It Works

The extension uses multiple strategies to catch all saved-place markers:

- **CSS injection** — hides known saved-place layer classes
- **DOM manipulation** — finds and hides marker elements by their attributes
- **Overlay pane detection** — hides container layers that hold saved-place content
- **Mutation observer** — catches new markers added as you pan and zoom

## Install

### From Source (all Chromium browsers)

1. Clone or download this repository
2. Open your browser's extensions page:
   - Chrome: `chrome://extensions/`
   - Edge: `edge://extensions/`
   - Brave: `brave://extensions/`
   - Opera: `opera://extensions/`
   - Arc: `arc://extensions/`
   - Vivaldi: `vivaldi://extensions/`
3. Enable **Developer mode**
4. Click **Load unpacked** and select this folder
5. Pin the extension to your toolbar

See [INSTALL.md](INSTALL.md) for detailed instructions for each browser, including Firefox.

## Usage

1. Navigate to [Google Maps](https://www.google.com/maps)
2. Click the Maps Declutter icon in your toolbar
3. Click **Hide** to hide all saved places
4. Click **Show** to restore them

## Permissions

| Permission | Why |
|-----------|-----|
| `activeTab` | Interact with the current Google Maps tab |
| `scripting` | Inject the toggle script into Maps |
| `storage` | Remember your toggle preference |
| `host_permissions` (google.com/maps) | Access the Maps page DOM to find and hide markers |

**This extension collects no data.** It runs entirely locally in your browser.

## Project Structure

```
gmaps-declutter/
  manifest.json   — Extension manifest (Manifest V3)
  content.js      — Injected into Maps pages, handles hiding/showing
  content.css     — CSS rules for hiding saved-place layers
  popup.html      — Extension popup UI
  popup.js        — Popup logic, communicates with content script
  icons/          — Extension icons (16, 32, 48, 128px)
```

## Contributing

Contributions are welcome. Google Maps changes its DOM structure frequently, so marker-targeting selectors may need updates over time.

1. Fork the repo
2. Create a feature branch
3. Make your changes
4. Test on Google Maps
5. Submit a pull request

## Publishing

See [PUBLISHING.md](PUBLISHING.md) for instructions on submitting to the Chrome Web Store, Firefox Add-ons, Edge Add-ons, and Opera Addons.

## Author

Created by [Kirill Zubovsky](https://kirillzubovsky.com).

Sponsored by [Postal](https://postal.wtf) — capture notes, tasks, and ideas from anywhere.

## License

[MIT](LICENSE)
