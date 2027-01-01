---
order: 280
path: "developer/nh-reader"
parent: "developer/applications"
group: "Developer Guides"
title: "NH Reader"
summary: "Declarative Taurifier custom-shell nhentai.net reader, native login, and CBZ downloads."
---
NH Reader is a declarative Taurifier custom-shell profile (`taurifier.json`, `styles/`, `shell/inject/`, `shell/frontend/`, `shell/backend/`): it renders a custom frosted-glass reader UI backed by embedded native session login, local SQLite caching, and parallel per-page CBZ pack downloads.

### State Model

Authoritative library, settings, and download queue state live in memory for instant rendering and hydrate asynchronously from SQLite on startup.

### Commands & Workflow

```
taurifier "NH Reader" "https://nhentai.net" ./taurifier.json --out ./app
cd ./app
npm install
npm run typecheck
npm run build
```

:::features
**Declarative Profile**
`taurifier.json` configures window, tray, ad blocking (`adguardScope`), plugins, and target platforms; UI components live in `shell/frontend/`, themes in `styles/`, site hooks in `shell/inject/`, and Rust backend extensions in `shell/backend/`.

**Native Login & Downloads**
Authentication runs inside the native webview with session cookies synced to the app shell, and CBZ archives pack downloaded pages into the user-configurable download folder.

**Regenerate & Build**
Taurifier regenerates the disposable workspace (`./app`) cleanly with zero manual edits to generated `src/` or `src-tauri/`.
:::

:::callout
Releases run through HELIX Forge (`slug=nh-reader`), which installs frontend dependencies inside the generated workspace automatically.
:::
