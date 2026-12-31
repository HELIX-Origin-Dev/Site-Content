---
order: 270
path: "developer/lz-launcher"
parent: "developer/applications"
group: "Developer Guides"
title: "LZ Launcher"
summary: "React/Vite frontend, Tauri v2 Rust crate, and Git LFS resources."
---
LZ Launcher is the one standalone app in this section: a hybrid shell (custom React frontend) that owns a native-rendered LewdZone Discovery webview, with a local-only manifest-tracked library. Desktop-only — no Android/iOS builds.

### Commands

```
npm ci
npm run typecheck
npm run build
cargo check --manifest-path src-tauri/Cargo.toml
```

### Workflow

:::features
**Frontend**
React + Vite in `src/renderer`; the bridge in `src/bridge` is the only Tauri invoke surface. Builds go through the hash-gated wrapper (`scripts/build-frontend.mjs`) so repeat builds skip the Vite rebuild.

**Backend**
Tauri v2 Rust crate in `src-tauri`; state persists through the template SQLite worker, heavy work runs on background threads, and per-OS behaviour lives in cfg-gated `platform/` modules.

**Release gate**
Before any tag: `node scripts/release-gate.mjs` must PASS (clean-semver mirrors in sync, no tracked build output, changelog section present, `cargo fetch --locked` resolves, typecheck + Rust check green with warnings as errors).
:::

:::callout
Note that bundled archive utilities under `src-tauri/resources/` are tracked with **Git LFS**, and Rust crates compile under `RUSTFLAGS="-D warnings"` across Linux and Windows. Releases dispatch through HELIX Forge (`slug=lewdzone`), rc-first, then hourly-promoted to stable.
:::
