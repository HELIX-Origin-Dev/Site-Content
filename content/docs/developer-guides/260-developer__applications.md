---
order: 260
path: "developer/applications"
group: "Developer Guides"
title: "Application Development"
summary: "Per-app developer guides: build commands, state models, and verification for each shipped app."
---
Every shipped application's developer guide lives in this section: how it is built, verified, and released. Pick your app below — guides describe the app as it ships today.

:::features
**Profile apps (wrapper-first)**
The repo is data, not code: `manifest.json` plus injects and a compiled userstyle. There is no app codebase to edit — you change the profile, re-wrap with `taurifier "<App>" "<url>" ./manifest.json --out ./app`, and build from inside `app/` with `taurifier build --debug --no-bundle` (release legs pass explicit bundle targets). The generated `app/` workspace is disposable, gitignored build output.

**Standalone apps**
The repo carries its own frontend and Rust crate (LZ Launcher): you develop against the real source, run the hash-gated frontend build and Rust checks locally, and build with the Tauri CLI.
:::

:::callout
Every guide follows the same shape — **Commands** (exact copy-paste verification), **Workflow** (where the knobs actually live), and the release path (HELIX Forge catalogue dispatch, rc-first, promoted to stable). Sign-in is always the wrapped site's own; no app in this section stores account credentials.
:::
