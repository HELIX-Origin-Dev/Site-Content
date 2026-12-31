---
order: 280
path: "developer/nh-reader"
parent: "developer/applications"
group: "Developer Guides"
title: "NH Reader"
summary: "Native nhentai.net wrapper profile, inject workflow, and local checks."
---
NH Reader is a Taurifier profile: the live nhentai.net site runs in the platform webview with its own login and bookmarks, enhanced only by profile injects — there is no standalone app codebase in the repo.

### State Model

Authoritative library, settings, and download queue state live in memory for instant rendering and hydrate asynchronously from SQLite on startup.

### Commands & workflow

```
npm ci
npm run typecheck
npm run build
cargo check --manifest-path src-tauri/Cargo.toml
```

:::features
**Edit the profile**
`manifest.json` is the whole app definition (URL, windows, tray, ad blocking, inject list, `targetPlatforms`); enhancements live in `inject/*.js` (ad removal, gallery grid fill, reader view, download pack, app chrome).

**Compile the userstyle**
Styling comes from `styles/*.scss`; recompile with `node scripts/compile-userstyle.js` and commit the regenerated `inject/nh-userstyle.css` with it.

**Regenerate & build**
`taurifier . --out ./app` regenerates the disposable workspace (never edited or committed directly); `taurifier --build ./app` builds the manifest-declared platform legs.
:::

:::callout
Ad blocking is scoped strictly to excess wrapper-induced ads (`adguardScope`), downloads save through the template download manager with save-as prompts, and releases run through HELIX Forge (`slug=nh-reader`), rc-first.
:::
