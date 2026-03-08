# Render Deployment (No New APK For Web Updates)

## One-time setup
1. Push this project to GitHub.
2. In Render dashboard: `New` -> `Blueprint`.
3. Select your GitHub repo and deploy using `render.yaml`.
4. Wait until the service is live and copy the URL, for example:
   `https://focusflow-rpg.onrender.com`

## Configure Android app to use remote updates
Run:
```bash
npm run mobile:configure-remote -- https://focusflow-rpg.onrender.com
```

Optional if API is on a different domain:
```bash
npm run mobile:configure-remote -- https://app.example.com https://api.example.com
```

Then edit `.env.production` and set:
- `VITE_GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_ID`
- `SESSION_SECRET`

## Build initial APK once
```bash
npm run mobile:apk:debug
```

APK path:
`android/app/build/outputs/apk/debug/app-debug.apk`

## After this (normal workflow)
- For web/app logic/UI changes: just redeploy on Render.
- Users receive update in-app (no new APK).
- New APK is needed only for native Android changes.
