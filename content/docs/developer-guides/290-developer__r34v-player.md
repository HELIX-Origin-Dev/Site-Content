---
order: 290
path: "developer/r34v-player"
parent: "developer/applications"
group: "Developer Guides"
title: "R34V Player"
summary: "Native Rule34Video wrapper profile, inject workflow, and verification commands."
---
R34V Player is a Taurifier owned-webview profile wrapping the live Rule34Video site — its own sign-in, browsing, and playback untouched, running in a shell-owned child webview with an owned listing grid, best-quality downloads via the universal download engine, injected ad removal, and a compiled userstyle on top.

### Commands

```
node scripts/compile-userstyle.js
taurifier "R34V Player" "https://rule34video.com" ./manifest.json --out ./app
taurifier build --debug --no-bundle   # run from inside app/
node scripts/release-gate.mjs
```

### Workflow

:::features
**Edit the profile**
`manifest.json` carries the target URL, tray, ad blocking + scope (`adguardScope`), `ownedWebview`, the `helix-download-engine` plugin and downloads asset scope, inject list, and `targetPlatforms`; shipped injects are `inject/ad-removal.js`, `inject/r34v-download.js` (best-quality button, status/cancel/delete, local playback), `inject/r34v-grid.js` (owned grid + pager), and `inject/r34v-nav.js` (popup suppression).

**Compile the userstyle**
Styling sources in `styles/*.scss` compile to `inject/r34v-userstyle.css` via `node scripts/compile-userstyle.js`; commit both together.

**Regenerate & build**
Positional wrap regenerates the disposable workspace; build from inside `app/` with `taurifier build --debug --no-bundle` (release legs pass explicit bundle targets). The release gate must PASS before any tag or Forge dispatch.
:::

:::callout
Releases dispatch through HELIX Forge (`slug=r34v-player`), rc-first, then promoted to stable. The master icon is `images/icon.png` (512×512, transparent) declared in the manifest — wrap derives all platform icon sets from it.
:::
