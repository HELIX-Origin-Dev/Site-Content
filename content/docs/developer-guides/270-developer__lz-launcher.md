---
order: 270
path: "developer/lz-launcher"
parent: "developer/applications"
group: "Developer Guides"
title: "LZ Launcher"
summary: "Declarative Taurifier custom-shell game launcher, dual auth, and Linux UMU + Proton."
---
LZ Launcher is a desktop-only declarative Taurifier profile (`taurifier.json`, `styles/`, `shell/inject/`, `shell/frontend/`, `shell/backend/`): a custom frosted-glass storefront and launcher for LewdZone with dual login (Username/Email + Password and compact Google/Discord OAuth popup), fast ranged downloads, local manifest-tracked library scanning, and bundled SHA-256-pinned `umu-run` + Proton support on Linux. No Android/iOS builds.

### Commands

```
taurifier "LZ Launcher" "https://lewdzone.com" ./taurifier.json --out ./app
cd ./app
npm install
npm run typecheck
npm run build
cargo build --features tauri/custom-protocol
```

### Workflow

:::features
**Frontend (`shell/frontend/`, `styles/`)**
React + TypeScript + modular SCSS staged directly into `<out>/` and `<out>/src/styles/` by Taurifier. Dynamic `useGridColumns` layout keeps catalog grids flush (`cols × 4`) above a non-overlapping 3-column floating pill dock.

**Backend (`shell/backend/`)**
Rust extensions, per-OS hooks (`platform/{linux,windows,macos}.rs`), capabilities, and bundled resources staged into `<out>/src-tauri/`. On Linux, bundled `umu-run 1.4.4` launches Windows `.exe` builds in isolated `{slug}/data/proton-prefix` folders with live launch-status pills and persistent `proton-<slug>.log` output.

**Auth & Downloads**
Username/Password and compact `500×680` Google/Discord OAuth popups run inside the native webview to keep CSRF and PKCE cookies first-party; downloads run through `taurifier-plugin-download-engine` with instant pause and delete.
:::

:::callout
Desktop-only (`linux`, `windows`, `macos`). Releases dispatch through HELIX Forge (`slug=lewdzone`).
:::
