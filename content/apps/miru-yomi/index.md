---
title: "MiruYomi"
pageTitle: "MiruYomi — Manga Reader & Anime Viewer"
metaDescription: "MiruYomi is a cross-platform manga reader and anime viewer powered by self-contained WebAssembly extensions, a built-in local library, and native OS credential storage."
eyebrow: "Open Extension Architecture · Desktop & Mobile"
heroHeadline: "Your manga, webtoons, and anime — all in one place."
heroLead: "MiruYomi is a fast, cross-platform reader and viewer inspired by Mihon, Tachiyomi, Dantotsu, and Aniyomi. Start clean with your built-in local library, then install only the extensions you choose."
heroImage: "/assets/hero-showcase.jpg"
heroImageAlt: "MiruYomi desktop and mobile interface preview showing organized manga and anime covers"
platforms: "Linux|Windows|macOS|Android|iOS"
stats: "22 Crates:Self-contained official extensions|Zero Built-In:No bundled scrapers or forced sources|5 Platforms:Desktop & mobile from one codebase|System Theme:Automatic dark, light & accent modes"
repoHeading: "Official Extension Repository"
repoLead: "MiruYomi comes pre-configured with this official repository index. Community authors can follow the published JSON Schema to build and host their own extension repositories."
---

:::split
![Tablet displaying manga panels beside a phone showing a vertical color webtoon reader](/assets/reader-showcase.jpg)

### Built for Manga, Manhwa & Vertical Webtoons

Switch seamlessly between right-to-left manga spreads, left-to-right comics, single-page reading, and vertical webtoon scrolling across monitors, tablets, and phones. Reading history, resume progress, and offline download queues stay fast and organized without locking the UI.
:::

:::split reverse
![Widescreen monitor showing an organized dark-mode local media library with progress bars](/assets/library-showcase.jpg)

### A Built-In Local Library Ready From Day One

Your own CBZ archives, folder chapters, and local video files work immediately inside the Library tab with zero extensions required and no cloud account needed. Responsive grids adapt smoothly to any screen size, and an optional 18+ Adult Content gate stays off by default in Settings.
:::

### Private, Modular, and Built Around You

:::features
**You Choose Your Sources**
Fresh installs ship with zero pre-installed extensions. Browse the pre-configured official repository in the Sources tab, or add any community repository you trust.

**Sandboxed WebAssembly Crates**
Every extension compiles to a self-contained, SHA-256-verified `.wasm` bundle. Provider URLs, allowed hosts, and auth rules stay inside the crate — never hardcoded into the app.

**Native OS Credential Security**
API keys and OAuth tokens are saved directly in your OS keyring. Providers without token auth use compact, popup-blocked in-app sign-in windows.
:::

### Frequently Asked Questions

**Does MiruYomi come with sources pre-installed?**
No. Fresh installs start completely clean with only the official repository index URL configured and your built-in Local Library ready to use. Install only the sources you want from **Sources → Available**.

**How are mature or 18+ extensions handled?**
Adult extensions stay hidden across Home, Discover, Anime, Manga, Library, Sources, and Repositories until you explicitly enable Adult Content in Settings.

**Can I add third-party or local development repositories?**
Yes. Open **Sources → Repositories** to add any HTTPS repository conforming to the `miruyomi-ext/v1` JSON Schema, or point to a local directory during extension development.

**Where are my API keys and login credentials stored?**
Credentials live strictly in your operating system's native keyring (`libsecret`/KWallet on Linux, Windows Credential Manager, or macOS Keychain) — never in plaintext config files.
