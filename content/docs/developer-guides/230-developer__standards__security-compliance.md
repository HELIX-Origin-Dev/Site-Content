---
order: 230
path: "developer/standards/security-compliance"
parent: "developer/standards"
group: "Developer Guides"
title: "Per-OS Security Compliance"
summary: "Native security expectations for Linux, Windows, Android, and desktop webviews."
---
| Platform | Native baseline |
| --- | --- |
| **Linux** | XDG Base Directory paths (`XDG_CONFIG_HOME` / `XDG_DATA_HOME`), `libsecret`/KWallet where available, least-privilege file modes (`0600` on secrets/sessions). |
| **Windows** | Least-privilege `asInvoker` per-user installs, `%APPDATA%`/`%LOCALAPPDATA%` separation, safe reparse-point handling, and clean execution-policy discipline. |
| **macOS** | Hardened Runtime, minimal explicit entitlements, ATS on (`NSAllowsArbitraryLoads: false`), Keychain-backed secrets, `~/Library/Application Support` data locations. |
| **Android** | Scoped Storage, minimal runtime permissions, HTTPS-only network security config, `PackageInstaller`/`FileProvider` instead of raw `file://` URIs. |
| **Desktop webviews** | `contextIsolation: true`, `sandbox: true`, `nodeIntegration: false`, strict production CSP, and deny-by-default permission handlers. |

:::callout
**Secrets custody:** credentials live in the platform secure store (Electron `safeStorage`, OS keychain/keystore, Android Keystore) or in environment-injected org secrets — never plaintext in tracked files, config, logs, or comments. User directories are always resolved dynamically from OS environment/APIs, never hardcoded profile paths, and links/junctions are stat-followed.
:::

:::callout
**Artifact hygiene:** `.gitignore` must carry the agent-artifact set (`/.opencode/`, `AGENTS.md`, `HANDOFF.md`, `CLAUDE.md`, `/.cursor/`, `/.continue/`, `.env*`, logs) in the grouped HELIX format; deliverable-grade binaries ship via Releases or Git LFS, never as regular tracked blobs.
:::
