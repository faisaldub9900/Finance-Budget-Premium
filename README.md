# Finance Budget Premium

Mobile-first offline-capable finance PWA with local audio/video player and Android debug APK workflow.

## Android APK
Every push to `main` and manual workflow run builds an installable Android debug APK.
Open GitHub → Actions → “Build Android APK and Source ZIP” → latest successful run → Artifacts.
Download `Finance-Budget-Premium-Android-APK`, extract it, then install `app-debug.apk` on Android (allow install from this source if prompted).

## PWA
Publish with the included GitHub Pages workflow. Open the HTTPS Pages address on mobile and choose Install app / Add to Home screen.

## Local storage
Transactions and media are stored locally on this device/browser. Export backups regularly. The media player supports user-selected local audio/video and direct downloadable file URLs only; it does not bypass DRM or platform restrictions.
