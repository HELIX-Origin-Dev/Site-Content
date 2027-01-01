---
order: 300
path: "developer/r34g-player"
parent: "developer/applications"
group: "Developer Guides"
title: "R34G Player"
summary: "Declarative Taurifier custom-shell Rule34Gen app, offline MP4 downloads, and theme."
---
R34G Player is a declarative Taurifier custom-shell profile (`taurifier.json`, `styles/`, `shell/inject/`, `shell/frontend/`, `shell/backend/`) for `rule34gen.com`, sharing its frosted-glass streaming UI with sister app R34V Player (accented in cyan/green) with native login, playback, and offline MP4 downloads.

### Commands

```
taurifier "R34G Player" "https://rule34gen.com" ./taurifier.json --out ./app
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
Releases dispatch through HELIX Forge (`slug=r34g-player`).
:::
