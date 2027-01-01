---
order: 150
path: "developer/edge-services"
group: "Developer Guides"
title: "Edge Services"
summary: "Public Cloudflare Workers, release catalogue proxy, SVG release cards, and cf-admin tooling behind HELIX Origin's web properties."
---
**Edge Services** ([`HELIX-Origin/edge-services`](https://gitlab.com/HELIX-Origin/edge-services)) is the public TypeScript Cloudflare Worker codebase powering HELIX Origin's web properties: the Hub at `www.helix-origin.club`, the App Store at `store.helix-origin.club`, these docs at `docs.helix-origin.club`, the live uptime dashboard at `health.helix-origin.club`, and the `/catalog/*` release proxy, icon, and SVG release-card endpoints.

### Hosted properties

| Host / Route | Responsibility |
| --- | --- |
| `www.helix-origin.club` | Organization hub, destination cards, and live released app count |
| `store.helix-origin.club` | Live released-only App Store with OS/arch detection, icons, and `SHA256SUMS.txt` |
| `docs.helix-origin.club` | Multi-page nested documentation loaded from Cloudflare KV (`site_content:v1`) with bundled fallback |
| `health.helix-origin.club` | Live 90-day uptime dashboard, OpenAPI 3.1 contract (`/openapi.json`), diagnostics (`/diag`), and `llms.txt` |
| `/catalog/*` | Release listing JSON, proxied downloads, cached app icons, and SVG release cards (`880×88` wide & `400×150` `grid=1`) |

### Layout & invariants

:::features
**Modular workers & pages**
HTML renderers live under `workers/health/src/pages/` (`layout`, `hubPage`, `storePage`, `docsPage`, `statusPage`); shared config, HTTP, Markdown, and GitHub helpers sit in `shared/` with zero local dependencies.

**KV-backed content with fallback**
`siteContent.ts` reads live docs, hub/store copy, and client scripts from Cloudflare KV (`site_content:v1`) and transparently falls back to `generatedSiteContent.ts` when KV is empty.

**Release cards & non-catalogue projects**
`workers/health/src/catalog.ts` serves live cards for every catalogue app plus `PUBLIC_NON_CATALOG_PROJECTS` (`taurifier`, crates, plugins), embedding repo icons or GitLab project avatars and auto-scaling long titles to fit `400px` grid cards.

**Cross-platform `cf-admin` & OS vault**
`scripts/cf-admin/` wraps Cloudflare's `cf` CLI with presets, secret redaction, and per-OS keyring adapters (`libsecret`/`kwallet-query`, Keychain, DPAPI) behind a three-pane HELIX TUI.

**Zero hardcoded identity**
No deployment tokens, account IDs, or zone IDs live in tracked code — runtime config resolves from Worker env bindings, Wrangler vars, and the example INI template.
:::

### Caching & resilience

- `/catalog/releases.json` is pull-only over a 5-minute KV snapshot (`catalog:releases:v1:<groupId>:all`), retaining the last-good payload strictly as a failure fallback.
- `/catalog/release-card/:slug.svg` caches normal cards for 5 minutes (`public, max-age=300`); fallback `unreleased` cards return `public, max-age=30` without pinning in `caches.default` so newly added projects appear immediately.
- `workers/cloud` aggregates prefixed repositories into `/index.json` (`300s`) and `/repos.json` (`3600s`).

### Configuration, local checks & deploys

:::callout
All verification, KV content syncs, `Release-Hub` mirroring, and Worker deployments run from **HELIX Forge**'s `.github/workflows/sites.yml` workflow (`task`: `sync-all`, `sync-content`, `sync-release-hub`, `deploy-all`, `deploy-health`, `deploy-cloud`, `verify-edge`). Local checks: `npm ci`, `npm run build:health-css`, `npm run build:site-content`, `npm run typecheck`, `npm test`, `npm run check:health`, `npm run check:cloud`, and `npm run format:md`. Zone cache rules and Worker routes reconcile declaratively via `scripts/sync-zone.mjs` (dry-run by default).
:::
