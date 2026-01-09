# Back To Top – Chrome Extension

A lightweight Chrome extension that adds a floating **“Back to Top”** button to every website.
Click the button to instantly and smoothly scroll back to the top of the page.

Built to be fast, minimal, and privacy-friendly — no tracking, no permissions, no ads.

## Features

* Floating **Back to Top** button on every website
* Appears only when you scroll down
* Smooth scrolling animation
* Custom icon support
* No background scripts
* No permissions required
* Works on all websites

---

## Project Structure

```
back-to-top-extension/
│
├── manifest.json
├── content.js
├── style.css
├── button.png
└── README.md
```

---

## Installation (Developer Mode)

1. Download or clone this repository
2. Open Chrome and go to

   ```
   chrome://extensions
   ```
3. Enable **Developer Mode** (top-right corner)
4. Click **Load unpacked**
5. Select the `back-to-top-extension` folder
6. The extension is now installed

Open any website, scroll down, and the button will appear in the bottom-right corner.

---

## How It Works

* The extension injects a floating button into every webpage using a **content script**
* When the user scrolls down, the button becomes visible
* Clicking the button triggers:

  ```js
  window.scrollTo({ top: 0, behavior: "smooth" })
  ```
* The button icon is loaded from the extension using Chrome’s secure asset system

---

## Customizing the Button

You can replace the button icon by swapping out:

```
button.png
```

Use any square PNG (preferably 512×512 or 1024×1024) with a transparent background.

Reload the extension after changing the image.

---

## Privacy & Security

This extension:

* Does NOT track users
* Does NOT store data
* Does NOT read browsing history
* Does NOT send network requests

It only adds a small UI element to webpages.

---

## Tech Stack

* Vanilla JavaScript
* CSS
* Chrome Extensions Manifest V3

No frameworks. No dependencies.

---

## License

Free to use, modify, and distribute.