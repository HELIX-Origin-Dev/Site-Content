# Site Content

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./.github/branding/banners/readme-banner-1280x320-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="./.github/branding/banners/readme-banner-1280x320-light.png">
    <img src="./.github/branding/banners/readme-banner-1280x320-dark.png" alt="Site Content" width="100%" />
  </picture>
</p>

Source of truth for the public **HELIX Origin** web properties (`www`, `store`, and `docs`). Content is edited here in Markdown, modular ITCSS stylesheets, and plain client scripts, then synced into Cloudflare KV for **[Edge Services](https://gitlab.com/HELIX-Origin/edge-services)** Workers to serve without redeploying Worker code.

## 📂 Repository Layout

- `content/` — Markdown pages with YAML front matter:
  - `hub/index.md` — Editorial hub hero, showcase cards, platform pills, and engineering pillars.
  - `store/index.md` — App Store headings, labels, and testing-builds notice.
  - `docs/` — Book-style documentation organized by category (`user-guides/`, `applications/`, `developer-guides/`, `security-and-help/`).
- `styles/` — Modular ITCSS CSS layers in strict specificity order:
  - `00-settings.css` — Design tokens (`:root` variables).
  - `01-generic.css` — Resets and scroll defaults.
  - `02-elements.css` — Base element styling.
  - `03-objects.css` — Shared layout primitives (`.o-topbar`, `.o-btn`, `.o-quick`).
  - `04-components/{hub,store,docs}.css` — Per-site component styles.
  - `05-utilities.css` — Single-purpose helper classes.
- `scripts/` — Plain client-side JavaScript (`hub.js`, `store.js`, `docs.js`) reading endpoint configuration from `data-*` attributes.

## 🔄 Publishing Flow

```mermaid
flowchart LR
  A["Edit Markdown / CSS / JS"] --> B["Push to Site-Content"]
  B --> C["HELIX-Forge sites.yml (sync-content)"]
  C --> D["Cloudflare KV (site_content:v1)"]
  D --> E["Edge Services Workers Serve Live Pages"]
```

- Every change keeps the Edge Services Workers stateless and thin — Workers parse Markdown, compose ITCSS layers, attach scripts, and fall back to their bundled copy if KV is empty.
- Custom Markdown directives supported in `content/`: `:::callout ... :::` and `:::features ... :::`.
