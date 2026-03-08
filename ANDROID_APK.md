# Android APK Build Guide

## Goal: Updates Without New APK
After one initial install, all users receive new app changes by redeploying the web app (no new APK each time).

## Required Architecture
1. Host app on a stable HTTPS domain (example: `https://app.your-domain.com`).
2. Build APK with `CAPACITOR_SERVER_URL` pointing to that domain.
3. Push future updates by redeploying web/server code on that domain.

## Configuration
1. Copy `.env.android.example` to `.env.production`.
2. Fill real production values:

```bash
# API backend
VITE_API_BASE_URL=https://api.your-domain.com

# Remote app URL for Capacitor WebView
CAPACITOR_SERVER_URL=https://app.your-domain.com

# Force remote mode (prevents accidental bundled APK)
FORCE_REMOTE_UPDATES=true

# Google login
VITE_GOOGLE_CLIENT_ID=1234567890-abc.apps.googleusercontent.com
GOOGLE_CLIENT_ID=1234567890-abc.apps.googleusercontent.com
SESSION_SECRET=strong-random-secret

# Optional if API and APP are on different domains over HTTPS
# SESSION_COOKIE_SAMESITE=none
```

## Quick Auto-Config
If you already have deployed app URL, generate `.env.production` automatically:

```bash
npm run mobile:configure-remote -- https://your-app-domain.com
```

If API domain is different:

```bash
npm run mobile:configure-remote -- https://app.example.com https://api.example.com
```
## Build APK (one time)
```bash
npm run mobile:apk:debug
```

APK output:
`android/app/build/outputs/apk/debug/app-debug.apk`

## How Live Updates Work
- Build step auto-generates `app-version.json`.
- App checks for new version periodically.
- When new deploy is detected, user sees `Update` action.
- Timer state is saved/restored so session can continue after reload.

## What Still Requires New APK
- Native Android changes only (Gradle, manifest, native plugins, Java/Kotlin code).

## Optional: Open Android Studio
```bash
npm run mobile:open:android
```

## Requirements
- Node.js + npm
- JDK 17+
- Android Studio + Android SDK
- `ANDROID_HOME` configured

