---
order: 140
path: "developer/helix-download-engine"
group: "Developer Guides"
title: "Taurifier Plugin Download Engine"
summary: "Universal modular Tauri download plugin: ranged fetch, provider host logic, SQLite site-page cache, scan-derived registry."
---
**Taurifier Plugin Download Engine** (slug `taurifier-plugin-download-engine`) is the universal Tauri v2 download plugin for wrapped-site shells. Sites do not hand files to the webview download pipeline — signed URLs redirect inline and session-less fetches are refused — so the plugin fetches queued downloads itself in Rust with the webview's own cookies, Referer, and stock user agent: parallel ranged chunks when the host honors ranges, single-stream otherwise.

### Modules

| Module | Responsibility |
| --- | --- |
| `contract` | Shared keys, webview label, queued-request shape, media classification (`MediaKind`). |
| `provider` | Download-host logic: file naming, folder derivation, cover source, classification — declared per request by the consuming app. |
| `downloads` | Queue poll, authed ranged fetch, library placement, scan-derived registry, cancel/delete/status. |
| `site_pages` | SQLite-cached site page fetches (10-minute TTL, parse-before-cache) behind the shell pager path. |
| `metadata` | `helix_*` embedded tagging (fill-in only), cover frames, media probes. |
| `content_eval` / `util` | Owned-child evaluation helpers and pure naming/parsing logic. |

### Providers

:::callout
The engine core is app-agnostic; host-specific logic is a **provider** decision. Consumers declare `provider`, `mediaType`, `folderName`, and `coverUrl` per queued request — generic defaults preserve behavior, named providers (for example `rule34video`) override only what their host changes. Adding a host means one provider impl plus one registry arm, never an engine fork.
:::

### Commands

| Command | Purpose |
| --- | --- |
| `poll_download_request` | Consume one queued download, fetch it, place and stamp it. |
| `download_status` | Job snapshot + scan-derived registry; also consumes page cancel/delete keys. |
| `download_cancel` | Cooperative cancel of the active fetch. |
| `download_delete` | Delete a downloaded item, confined to the library root. |
| `site_page_request` | Serve one queued site-page fetch via the SQLite cache. |

### Direct Multi-ID Mode (`v0.3.0+`, opt-in `features = ["direct"]`)

Apps needing concurrent, resumable direct file downloads (`.part` + Range resume `206`/`416`, `tcp_nodelay`, 2 MiB `BufWriter`, adaptive 4-segment parallel HTTP `Range` downloads for fresh uncapped files ≥ 16 MiB when `Accept-Ranges: bytes` is advertised, HTML/dangerous-ext guards, SHA-256/MD5 verification, speed limits, and per-ID cancel) enable `features = ["direct"]` (automatically enabled by Taurifier when `scripts/shell/hosts/*.rs` or `"directDownloads": true` is present).

The plugin itself stays **strictly app- and host-agnostic**: it provides the `HostProvider` trait, thread-safe `HostRegistry`, shared HTTP/cookie/bot-gate/URL helpers (`src/hosts/common.rs`), and `init_with_hosts(providers)`. Consuming apps supply their own host provider modules under `scripts/shell/hosts/`.

| Command | Purpose |
| --- | --- |
| `direct_download_file` | Start a concurrent streaming download with optional hash checks and speed cap. |
| `direct_download_cancel` | Cancel an active direct download by ID. |
| `direct_download_dir` | Resolve the platform's default Downloads directory. |
| `direct_list_providers` | List host providers registered by the consuming app. |
| `direct_resolve_host` | Resolve a mirror URL through a registered `HostProvider`. |

Consumed by declaring `"plugins": ["taurifier-plugin-download-engine"]` in `taurifier.json`; the builder stamps the dependency, registration, and capability grants (`:default`, plus explicit `allow-direct-*` grants when `direct` mode is enabled). Source: the public `taurifier-plugin-download-engine` repository in the Taurifier `Plugins` group on GitLab.
