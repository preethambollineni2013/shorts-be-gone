# Shorts Be Gone

A tiny browser extension that removes YouTube Shorts from YouTube.

## What it does

- Hides the Shorts shelf on the homepage, subscriptions, and search results

- Removes the **Shorts** button from the left sidebar (full and mini)

- Hides individual Shorts in video grids and lists

- Redirects `/shorts/ID` links to the normal player (`/watch?v=ID`)

- Toolbar popup with an on/off toggle (saved between sessions)

## Install (Chrome / Edge / Brave)

1. Download or clone this repo.

2. Open `chrome://extensions` and enable **Developer mode**.

3. Click **Load unpacked** and select this folder.

4. Open YouTube.

## Known limits

- YouTube changes its markup often. If a Shorts element comes back, open an issue with the element's tag name.

## License

MIT
