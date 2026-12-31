---
order: 120
path: "developer/taurifier/architecture"
parent: "developer/taurifier"
group: "Developer Guides"
title: "Architecture & IPC Contract"
summary: "Layering rules, dependency direction, background workers, and command registration."
---
Template apps follow one dependency direction: the pure core depends on nothing local, platform adapters and I/O shells sit around it, and the entry point only composes.

| Layer | Responsibility |
| --- | --- |
| **Core (lowest)** | Pure functions for parsing, filtering, paging, and layout math with zero OS or clock side effects. |
| **Service / platform** | Per-OS modules (`platform/{windows,linux,mobile}`) reached through clean interfaces or `#[cfg]` gates. |
| **UI shell** | Renders immediately from in-memory defaults and hydrates persisted state asynchronously after first paint. |

### Command contract

:::features
**One registry**
Every Rust command is an async `#[tauri::command]` returning `Result<T, String>`, registered once in `generate_handler!` with purpose-named snake_case verbs (`system_colors`, `cache_put`, `secure_get`). Renaming a command updates the bridge in the same pass.

**Bridge is the only invoke surface**
The frontend bridge wraps every `invoke()` and plugin call exactly once with typed shapes; pages and components never touch `__TAURI__` or plugin APIs directly. Expected-absence reads degrade to `null`/defaults; real failures surface.

**Nothing blocks the runtime**
Long-running work runs on dedicated worker threads with channel-owned state or `spawn_blocking` — command handlers never block the async runtime on disk or CPU.
:::

### Store & capabilities

:::features
**Template SQLite store**
One dedicated Rust worker thread exclusively owns the SQLite connection (`cache` for app data, `secure` for secrets); commands resolve over a channel so disk I/O can never block the UI. App-specific state uses new tables/keys through the same worker — never a second connection.

**Least-privilege ACL**
Permissions live in `capabilities/*.json`, scoped to the local shell window only. Remote/wrapped-site content receives no Tauri IPC capabilities, `http` allowlists are per-scheme+host, and filesystem scope is path-anchored — user-chosen directories are added at runtime from an explicit dialog pick.
:::
