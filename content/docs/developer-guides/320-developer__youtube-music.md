---
order: 320
path: "developer/youtube-music"
parent: "developer/applications"
group: "Developer Guides"
title: "YouTube Music"
summary: "Build commands for the YouTube Music wrapper profile."
---
YouTube Music is a manifest-only Taurifier profile: the live site in a compact tray-resident window, plus one download-toast userstyle inject.

### Workflow

```
taurifier . --out ./app
taurifier --build ./app
```

:::features
**Manifest is the whole app**
Target URL, tray residency, compact window size, and the inject list all live in `manifest.json` — there are no app-option CLI flags to keep in sync.

**The one inject**
`inject/download-toast.css` ships as-is and is declared in the manifest.

**Regenerate & build**
The generated `app/` is disposable, gitignored build output — regenerate after every manifest change, never hand-edit it.
:::

:::callout
Desktop platforms only (linux/windows/macos per `targetPlatforms`); releases dispatch through HELIX Forge (`slug=youtube-music`), rc-first. There is no menu bar (org standard — `showMenuBar` stays off in every manifest); quit by middle-clicking the tray icon.
:::
