---
order: 107
path: "apps/miru-yomi"
group: "Applications"
title: "MiruYomi"
summary: "Cross-platform manga reader and anime viewer powered by self-contained WebAssembly extensions and a built-in local library."
---
MiruYomi is a cross-platform desktop and mobile reader and viewer for manga, manhwa, webtoons, doujins, anime, and opt-in adult sources. Every online source ships as a self-contained, SHA-256-verified WebAssembly (`.wasm`) crate — zero providers, domains, or parsers are hardcoded inside the app.

:::features
**Extension-only architecture**
Fresh installs include only the official repository index URL (`https://miru-yomi.helix-origin.club/extensions/index.json`) and zero pre-installed sources.

**Built-in local library**
CBZ archives, folder chapters, and local video files work immediately inside the Library tab with no extension required.

**OS-native credential security**
API keys and OAuth tokens are stored in your OS native keyring, with compact popup-blocked in-app sign-in windows when a provider uses password or session login.
:::

### Official Endpoints

| Endpoint | Purpose |
| --- | --- |
| `https://miru-yomi.helix-origin.club/` | Official MiruYomi homepage |
| `https://miru-yomi.helix-origin.club/extensions/index.json` | Official extension catalog (`miruyomi-ext/v1`) |
| `https://miru-yomi.helix-origin.club/extensions/schema.json` | JSON Schema Draft 2020-12 for repository validation |
| `https://miru-yomi.helix-origin.club/extensions/wasm/<file>.wasm` | Compiled, SHA-256-verified WebAssembly crates |
| `https://miru-yomi.helix-origin.club/oauth/callback/` | Stateless PKCE/OAuth callback handoff to `miruyomi://oauth/callback` |

### Adding Extensions

Open **Sources → Available** to install extensions from the official repository, or **Sources → Repositories** to add a third-party HTTPS index or local directory (`localdir:<abs-path>`). Each install downloads the `.wasm` binary, verifies its SHA-256 digest, checks `ext_abi_version() === 1`, reads its embedded `ext_manifest()`, and grants only that crate's declared HTTPS hosts.
