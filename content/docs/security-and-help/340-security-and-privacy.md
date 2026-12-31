---
order: 340
path: "security-and-privacy"
group: "Security & Help"
title: "Security & Privacy"
summary: "Local-first storage, credential protection, zero-telemetry design, and checksum verification."
---
HELIX Origin apps are local-first by design: your libraries, history, and preferences live on your device, secrets live in the OS secure store, and nothing phones home. This page spells out exactly what that means.

:::features
**Local-first storage**
App libraries, watch/reading history, collections, and preferences stay on your device in OS-standard locations (per-user app-data dirs, XDG paths on Linux). Nothing syncs to a HELIX server — there isn't one. Where an app offers account features, they are the wrapped site's own pages inside the webview.

**Secrets in the platform keystore**
Tokens, API keys, and session secrets are encrypted with the OS secure store (Windows DPAPI / macOS Keychain / Linux libsecret or KWallet / Android Keystore) or held only in memory where a session doesn't need persistence. Credentials are never written to plaintext config, databases, or logs.

**Zero secrets in logs**
OAuth tokens, client secrets, API keys, and cookies are never written to logs, comments, or error messages. Logs are purpose-contextual (area, operation, outcome), quiet by default in production, and land in conventional per-OS log locations you can review or delete.

**Deny-by-default webviews**
Desktop webviews run with context isolation, sandboxing, no Node integration, a strict Content Security Policy, and permission handlers that deny by default. Wrapped remote content receives no app IPC capabilities — only the local shell page can call native commands.

**Scoped permissions**
Filesystem access is anchored to your app-data/home/download folders; directories outside that scope are granted only when you pick them in a system dialog. Network allowlists are per-scheme+host, and external URLs are blocked instead of silently opening your system browser (unless an app explicitly documents a handoff).

**No telemetry, no tracking**
There is no analytics, crash-reporting phone-home, or usage metering anywhere in the stack. Background work (downloads, sync-to-site, media fetching) runs only when you trigger it or when the site's own pages do.
:::

:::callout
**Verifiable downloads:** every release ships with `SHA256SUMS.txt` so you can verify file integrity before running an installer — see *Installing & Verifying Downloads* for the exact commands. Windows release builds are Authenticode-signed (inner exe signed during bundling, RFC 3161 timestamps); a self-signed dev certificate satisfies mechanics only and is flagged as untrusted until a trusted OV/EV certificate is adopted org-wide.
:::

:::callout
**Least privilege everywhere:** installers are per-user (`asInvoker`, no elevation prompts for normal installs), files are created with restrictive modes (`0600` on secrets/sessions), and updates replace the app in place without touching your library data. Uninstalling through the OS package manager removes the app and its desktop entries while preserving data you may want to keep.
:::
