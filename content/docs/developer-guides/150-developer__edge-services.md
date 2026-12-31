---
order: 150
path: "developer/edge-services"
group: "Developer Guides"
title: "Edge Services"
summary: "Cloudflare Workers behind the Hub, App Store, docs, health dashboard, and catalogue endpoints."
---
**Edge Services** is the TypeScript Cloudflare Worker codebase serving HELIX Origin's web properties: the hub at `www`, the App Store at `store`, these docs at `docs`, the uptime dashboard at `health`, and the `/catalog/*` release proxy, icon, and SVG release-card endpoints the store and builders consume.

### Layout & invariants

:::features
**Modular pages**
HTML renderers live under `workers/health/src/pages/` (layout, hub, store, docs + content collections); shared config, HTTP, and GitHub helpers sit in `shared/` with no local dependencies.

**Zero hardcoded identity**
No deployment hostnames, tokens, or zone IDs in tracked code — runtime config resolves from Worker env bindings and the example INI template.

**Cloud worker**
`workers/cloud` aggregates prefixed-repository discovery into the combined index endpoints builders and workflows consume.
:::

### Configuration & deploys

:::callout
Deploys run from **HELIX Forge**'s `edge-services-deploy` workflow (manual dispatch, per-worker target) — this repository carries no duplicate GitHub Actions workflows. Local verification: `npm ci`, `npm run build:health-css`, `npm run typecheck`, `npm test`, and the wrangler dry-run checks (`check:health` / `check:cloud`). Zone cache rules and Worker routes reconcile declaratively via `scripts/sync-zone.mjs` (dry-run by default).
:::
