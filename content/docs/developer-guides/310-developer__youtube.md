---
order: 310
path: "developer/youtube"
parent: "developer/applications"
group: "Developer Guides"
title: "YouTube"
summary: "Wrapper profile build commands and inject workflow for the YouTube app."
---
YouTube is a pure Taurifier profile (`manifest.json` + injects + userstyle; no app code, no custom shell).

### Workflow

```
taurifier . --out ./app
taurifier --build ./app
```

:::features
**Edit the injects**
`inject/sponsorblock.js` (segment skipping) and `inject/theater-mode.js` (true theaterstage layout) ship as-is; styling sources in `styles/*.scss` recompile into the userstyle.

**Regenerate & build**
The generated `app/` workspace is disposable and gitignored — never edit it directly; regenerate after every profile change.

**No keys anywhere**
SponsorBlock uses its public API anonymously; sign-in is the site's own inside the webview. There is no Data API key, OAuth client, or account-sync surface to configure.
:::

:::callout
Releases dispatch through HELIX Forge (`slug=youtube`), rc-first, then promoted to stable.
:::
