# Finance Budget Premium

Mobile-first Finance Budget app with an offline-first PWA shell.

## Publish
- This repository is configured for GitHub Pages deployment using the included workflow.
- Open Settings → Pages if GitHub Pages is not already enabled.
- Visit the published HTTPS URL once while online, wait for the app to load, then choose Install app / Add to Home screen in the browser.

## Offline notes
- The first visit must be online so the service worker can cache the app shell.
- Existing entries and settings stored in this browser remain on this device while offline.
- Currency rates that require external network services refresh only when online; offline mode can only use locally saved values.
- Local browser data does not automatically synchronize between devices. Export backups regularly.
- Do not clear browser site data if you need to retain locally stored records.
