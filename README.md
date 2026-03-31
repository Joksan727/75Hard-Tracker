# Jibari 75 Hard Tracker

A simple mobile-first 75 Hard tracker built for Joksan.

## Files

- `index.html` — app shell
- `style.css` — styling
- `app.js` — local tracker logic
- `manifest.json` — web app metadata
- `sw.js` — offline cache service worker

## How to deploy on GitHub Pages

1. Create a new GitHub repository.
2. Upload all files from this folder to the root of the repository.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and the `/ (root)` folder.
6. Save.
7. Wait for GitHub Pages to publish the site.

Your URL will usually look like:

`https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/`

## iPhone install

1. Open the GitHub Pages URL in Safari.
2. Tap **Share**.
3. Tap **Add to Home Screen**.
4. Open it from your home screen like an app.

## Data storage

This version stores daily logs in local browser storage.
That means entries stay on the device/browser you use and do not sync automatically across devices.
