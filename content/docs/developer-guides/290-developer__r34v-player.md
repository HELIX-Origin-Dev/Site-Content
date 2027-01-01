---
order: 290
path: "developer/r34v-player"
parent: "developer/applications"
group: "Developer Guides"
title: "R34V Player"
summary: "Declarative Taurifier custom-shell Rule34Video app, offline MP4 downloads, and theme."
---
R34V Player is a declarative Taurifier custom-shell profile (`taurifier.json`, `styles/`, `shell/inject/`, `shell/frontend/`, `shell/backend/`) for `rule34video.com`, sharing its frosted-glass streaming UI with sister app R34G Player (accented in rose/pink) with native login, playback, and offline MP4 downloads.

### Commands

```
taurifier "R34V Player" "https://rule34video.com" ./taurifier.json --out ./app
cd ./app
npm install
npm run typecheck
npm run build
```

### Workflow

:::features
**Declarative Profile**
`taurifier.json` carries target URL, tray, ad blocking (`adguardScope`), `ownedWebview`, `taurifier-plugin-download-engine`, downloads asset scope, and `targetPlatforms`.

**Custom UI & Theme**
`shell/frontend/` and `styles/` define the custom streaming shell, dashboard, and dark frosted-glass theme; `shell/backend/` wires native session login and custom download paths defaulting to `{VIDEOS}/{APP_NAME}`.

**Icons & Releases**
The master icon is `images/icon.png` (512×512 beveled squircle); Taurifier derives all platform icon sets automatically at wrap time.
:::

:::callout
Releases dispatch through HELIX Forge (`slug=r34v-player`).
:::
