---
order: 110
path: "developer/taurifier"
group: "Developer Guides"
title: "Taurifier Framework"
summary: "Core Tauri v2 desktop and Android app toolkit, build pipeline, and security defaults."
---
**Taurifier** standardizes how HELIX Origin applications are scaffolded, themed, secured, and packaged across Linux, Windows, and Android. It is a pure webwrapper generator: a naked profile (site URL only) builds and launches exactly like stock `tauri init` plus the runtime overlay, and every extra capability is opt-in per profile from its manifest.

:::features
**Thin composition roots**
Services and IPC handlers wire up cleanly in one place.

**Pure core logic**
Unit-testable logic separated from OS, DOM, and network shells.

**Secured by default**
Strict CSP, scoped capability files, and deny-by-default permission handlers.

**Companion crates & plugins**
Opt-in pure-Rust crates and Tauri v2 plugins live in their own public repositories under the Taurifier `Crates` and `Plugins` groups on GitLab, resolved per `taurifier.json` declaration:
- **Crates:** `taurifier-crate-adshield`, `taurifier-crate-archive`, `taurifier-crate-cache`, `taurifier-crate-metadata` (19 built-in free/keyed providers + custom `MetadataProvider` registry), `taurifier-crate-process`, `taurifier-crate-vault`, and `taurifier-crate-worker`.
- **Plugins:** `taurifier-plugin-compat`, `taurifier-plugin-discord-rpc`, `taurifier-plugin-download-engine`, `taurifier-plugin-mpris`, and `taurifier-plugin-tray`.

Custom-shell frontends and extensions are declared directly in the profile (`styles/`, `shell/inject/`, `shell/frontend/`, and `shell/backend/{hosts,platform,rust,capabilities.json,Cargo.extra.toml,resources}`, plus root `package.json`) using `template/shell-framework/` (including reusable `windows.rs`, `macos.rs`, `linux.rs`, and shared `mobile.rs` templates) so apps build with zero manual edits to generated `src/` or `src-tauri/`. Taurifier automatically generates Tauri v2 ACL permission files and `main`-scoped capability grants for every profile extension command (`stamp_extension_permissions`), registers `singleInstance` ahead of plugins and custom URI schemes, auto-discovers `shell/inject/**/*.{css,js,mjs}`, and keeps owned-webview navigation/popup guards strictly universal (`host + path` `internalUrls` matching plus `adblock` checks).
:::

### Pipeline at a glance

| Step | What happens |
| --- | --- |
| **Resolve** | The profile `taurifier.json` (fallback `manifest.json`) is the configuration source — every declared field passes through generically, and `targetUrl` is optional when a custom `shell` is declared. |
| **Scaffold** | Stock `tauri init` creates the workspace; no prebuilt app tree and no bundled framework variants. |
| **Overlay** | Only the Taurifier runtime is overlaid (template `src/`, config, per-OS `Tauri.<os>.toml` files, injects, options). |
| **Build** | Loose app binary by default (`--nobundle`); installers only when bundle targets are requested. Binaries land under `src-tauri/target/release/`. |

:::callout
**Opt-in feature modules:** generic template capabilities stay off by default and are enabled per profile from `taurifier.json` — e.g. tray now-playing text, an owned shell child webview (`ownedWebview`), scoped ad blocking (`adguardScope`), separate-process tray residency (`taurifier-plugin-tray`), native MPRIS media controls (`taurifier-plugin-mpris`), and cross-OS Windows compatibility launching (`taurifier-plugin-compat`). Naked profiles behave exactly as plain webwrappers, and the CLI only wraps profiles or passes through native `tauri` subcommands.
:::

:::callout
**Online catalogue:** per-app profile repos live under `HELIX-Origin/Taurifier/Catalogue` on GitLab and are wrapped from a local directory (building an app by bare slug was removed in Taurifier 55.8.0 — the catalogue is the online store, not a build input); releases and icons serve from `/catalog/releases.json` and `/catalog/icon/{slug}.png`, and builders resolve companion-crate git URLs through `/catalog/repos.json` (org-token authenticated). The old premade-profiles repo is retired and unused.
:::
