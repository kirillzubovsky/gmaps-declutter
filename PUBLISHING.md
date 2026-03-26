# Google Maps Declutter — Publishing to Browser Stores

A step-by-step guide for publishing this extension to the Chrome Web Store, Firefox Add-ons, Edge Add-ons, and Opera Addons.

---

## Before You Start

You'll need:
- The extension source code (this folder)
- A ZIP file of the extension (see below)
- Screenshots of the extension in action (1280x800 recommended)
- A 440x280 promotional tile image (for Chrome)
- A short description and a detailed description

### Creating the ZIP

```bash
cd gmaps-declutter
zip -r ../gmaps-declutter.zip . \
  -x '.git/*' \
  -x 'resize_icons.py' \
  -x '*.md' \
  -x 'icons/maps-declutter.png' \
  -x 'icons/._*'
```

This creates a clean ZIP with only the files browsers need: `manifest.json`, `popup.html`, `popup.js`, and the sized icons.

---

## 1. Chrome Web Store

**Cost:** $5 one-time developer registration fee.
**Review time:** Usually 1–3 business days. Can take longer on first submission.

### Steps

1. **Register as a developer**
   - Go to [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)
   - Sign in with a Google account.
   - Pay the $5 registration fee.
   - Verify your email address.

2. **Create a new item**
   - Click **"New Item"** in the dashboard.
   - Upload your `gmaps-declutter.zip` file.

3. **Fill in the listing**
   - **Name:** Google Maps Declutter
   - **Summary (132 chars max):** Toggle saved places on Google Maps. Hide Favorites, Want to Visit, and other lists with one click.
   - **Description:** Expand on what the extension does, why it exists, and how to use it.
   - **Category:** Productivity
   - **Language:** English

4. **Upload assets**
   - **Icon:** Already in the ZIP (128x128), but you can upload a separate store icon.
   - **Screenshots:** At least 1 screenshot (1280x800 or 640x400). Show the popup on Google Maps.
   - **Promotional tile (optional but recommended):** 440x280 image.

5. **Privacy & permissions**
   - **Single purpose:** "Toggles visibility of saved/starred places on Google Maps."
   - **Permissions justification:**
     - `activeTab`: To interact with the current Google Maps tab.
     - `scripting`: To inject the toggle script into the Maps page.
     - `storage`: To remember the toggle state.
   - **Host permissions:** Explain that `google.com/maps` access is required to find and toggle the saved-places UI elements.
   - You will need a **privacy policy** if collecting any data. If you collect nothing, state that clearly: "This extension does not collect, store, or transmit any user data."

6. **Distribution**
   - Choose "Public" for everyone, or "Unlisted" if you want a link-only install.

7. **Submit for review**
   - Click "Submit for review."
   - Wait for the approval email (usually 1–3 days).

### After Approval
- Your extension gets a permanent URL: `https://chrome.google.com/webstore/detail/google-maps-declutter/YOUR_ID`
- Updates: Upload a new ZIP with a bumped `version` in `manifest.json`, then submit for review again.

---

## 2. Firefox Add-ons (addons.mozilla.org)

**Cost:** Free.
**Review time:** Auto-approval for most extensions. Manual review may follow later.

### Steps

1. **Create a developer account**
   - Go to [Firefox Add-on Developer Hub](https://addons.mozilla.org/developers/)
   - Sign in with a Firefox/Mozilla account (create one if needed).

2. **Submit a new add-on**
   - Click **"Submit a New Add-on"**.
   - Choose **"On this site"** (for public listing) or **"On your own"** (self-hosted).
   - Upload your ZIP file.

3. **Firefox compatibility notes**
   - Manifest V3 is supported on Firefox 109+.
   - Firefox may flag `host_permissions` — if validation fails, you may need to move them into the `permissions` array for Firefox compatibility, or add a `browser_specific_settings` key:
     ```json
     "browser_specific_settings": {
       "gecko": {
         "id": "maps-declutter@yourdomain.com",
         "strict_min_version": "109.0"
       }
     }
     ```
   - Consider maintaining a separate `manifest.json` for Firefox if needed.

4. **Fill in listing details**
   - Name, summary, description, category, tags.
   - Upload screenshots and an icon.

5. **Source code disclosure**
   - Firefox may ask if you use a build tool/minifier. If the ZIP is just raw source (which ours is), say "No" — what you see is what you get.

6. **Submit**
   - The add-on is typically auto-signed and available within minutes.
   - Manual review may happen later but won't block publishing.

### After Approval
- URL: `https://addons.mozilla.org/en-US/firefox/addon/google-maps-declutter/`
- Updates: Bump `version` in manifest.json, re-upload the ZIP.

---

## 3. Microsoft Edge Add-ons

**Cost:** Free.
**Review time:** 1–7 business days.

### Steps

1. **Register as a developer**
   - Go to [Edge Add-ons Developer Dashboard](https://partner.microsoft.com/dashboard/microsoftedge/overview)
   - Sign in with a Microsoft account.
   - No fee required.

2. **Create a new extension**
   - Click **"Create new extension"**.
   - Upload your `gmaps-declutter.zip` — Edge accepts Chrome Manifest V3 ZIPs directly.

3. **Fill in the listing**
   - Name, description, category (Productivity).
   - Upload screenshots (1280x800) and the 128x128 icon.

4. **Privacy**
   - Declare what data you collect (none).
   - Provide a privacy policy URL or statement.

5. **Submit for review**
   - Edge reviews tend to take a bit longer than Chrome.
   - You'll get an email when approved.

### After Approval
- URL: `https://microsoftedge.microsoft.com/addons/detail/google-maps-declutter/YOUR_ID`
- Updates: Upload new ZIP with bumped version.

---

## 4. Opera Addons

**Cost:** Free.
**Review time:** Typically 1–5 business days. Can be slow.

### Steps

1. **Create a developer account**
   - Go to [Opera Addons Developer Portal](https://addons.opera.com/developer/)
   - Sign in with an Opera account.

2. **Upload the extension**
   - Click **"Upload new addon"**.
   - Upload your ZIP file (Opera accepts Chrome Manifest V3 extensions).

3. **Fill in details**
   - Name, description, category.
   - Upload screenshots and icon.

4. **Submit**
   - Opera's review process can be slower than others.

---

## Summary Table

| Store | Cost | Review Time | Manifest V3 | URL |
|-------|------|-------------|-------------|-----|
| Chrome Web Store | $5 one-time | 1–3 days | ✅ Native | chrome.google.com/webstore/devconsole |
| Firefox Add-ons | Free | Minutes (auto) | ✅ Since v109 | addons.mozilla.org/developers/ |
| Edge Add-ons | Free | 1–7 days | ✅ Native | partner.microsoft.com/dashboard/microsoftedge |
| Opera Addons | Free | 1–5 days | ✅ Native | addons.opera.com/developer/ |

---

## Tips

- **Version bumping:** Every store update requires a higher `version` in `manifest.json`. Use semver (e.g., 3.1.0 → 3.1.1 for fixes, 3.2.0 for features).
- **Screenshots sell:** A good before/after screenshot of a cluttered vs clean map will drive installs.
- **Privacy policy:** Even "we collect nothing" needs to be stated. Host a simple page on GitHub Pages or your site.
- **Consistent branding:** Use the same icon, name, and description across all stores.
- **Cross-browser testing:** Test on each browser before submitting. Firefox in particular may have quirks with Manifest V3.
