---
order: 335
path: "developer/gemini"
parent: "developer/applications"
group: "Developer Guides"
title: "Gemini"
summary: "Architecture, profile layout, and build workflow for the desktop-only Gemini Taurifier app."
---
Gemini is a desktop-only declarative Taurifier profile (`taurifier.json`, modular ITCSS `styles/`, `shell/inject/`, `shell/frontend/`, and `shell/backend/`) targeting **Linux**, **Windows**, and **macOS**.

### Workflow

```
taurifier . --out ./app
cd ./app && npm install && npx tsc --noEmit && npx vite build
cargo build --features tauri/custom-protocol
```

:::features
**Dual-backend Local Agent Mode**
Personal Google accounts run through **Antigravity CLI (`agy`)** with `--conversation` resume (since Google retired individual consumer OAuth on `@google/gemini-cli`). Workspace/Enterprise (`GOOGLE_CLOUD_PROJECT`) and BYO API Key (`GEMINI_API_KEY` stored via OS keyring) run through **`@google/gemini-cli`**.

**Native OAuth popups & multi-account handoff**
Uses Tauri `NewWindowResponse::Create` with `about:blank` initial handoff and `window_features` so OAuth popups share the isolated session jar with zero Tauri IPC. Same-host non-auth popup navigations (e.g., `/u/1/app`) hand off cleanly to the main `content` webview and close the popup.

**SQLite & keyring persistence**
Stores preferences, `SavedProfile` entries (with `webAccountSlot`), `SavedWorkspace` entries, and sessions via `taurifier-crate-cache`. API keys live in the OS keyring (`keyring` + `taurifier-crate-vault` private fallback) with no renderer getter.
:::

:::callout
Mobile builds (Android/iOS) are intentionally out of scope because Local Agent Mode requires local CLI runtimes, workspace filesystem access, and subprocess sandboxing. Releases dispatch through HELIX Forge (`slug=gemini`).
:::
