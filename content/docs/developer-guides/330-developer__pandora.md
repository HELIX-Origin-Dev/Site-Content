---
order: 330
path: "developer/pandora"
parent: "developer/applications"
group: "Developer Guides"
title: "Pandora"
summary: "Build commands for the Pandora mini-player profile."
---
Pandora is a manifest-only Taurifier profile: a compact mini-player (380×560) wrapping the native Pandora site at mini-player size with tray residency.

### Workflow

```
taurifier . --out ./app
taurifier --build ./app
```

:::features
**Manifest is the whole app**
Window size, tray, ad blocking, and the `nowPlaying` selectors all live in `manifest.json`; tray text and the native media widget feed from those selectors.

**Native MPRIS player**
Because Pandora itself never declares a media session during playback, the opt-in `nativeMpris`/`nowPlaying` template features register the app's own system media player (pause/skip/replay in the desktop media widget).

**Regenerate & build**
The generated `app/` is disposable, gitignored build output — regenerate after every manifest change, never hand-edit it.
:::

:::callout
Releases dispatch through HELIX Forge (`slug=pandora`), rc-first, then promoted to stable. Middle-clicking the tray icon quits outright.
:::
