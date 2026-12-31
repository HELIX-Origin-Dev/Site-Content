---
order: 50
path: "apps/lz-launcher"
group: "Applications"
title: "LZ Launcher"
summary: "Desktop storefront, local library manager, and launcher for LewdZone games — downloads, extraction, artwork, and tracking on your device."
---
A desktop-only storefront and launcher for LewdZone games: browse the catalogue, download and extract games into a managed local library, and launch them from a dynamic, paginated grid. Your library is **local-only** and never syncs with your account.

:::features
**Managed downloads**
Multi-host resolution with mirror failover, extraction into `{slug}/app/`, and background workers that never block browsing.

**Artwork providers**
Metadata refresh probes Steam, GOG, and VNDB (keyless) plus SteamGridDB and IGDB (opt-in keys in Settings) by exact title, alongside the site's own cover art.

**Protocol shortcuts**
Desktop/start-menu shortcuts launch through LZ first (splash screen, optional update check, then the game). Windows games on Linux are catalogued but launched from Steam — add them there yourself.

**Updates**
Per-game update checks against the catalogue, optional update-before-launch, and in-place package upgrades on Linux.
:::

### Your library

:::callout
Installed games are tracked by per-game manifests under `{slug}/data/` with site artwork in `data/assets/`. Signing in only unlocks login-gated download hosts and mirrors — it never imports favorites or changes your local library, and games you remove stay removed.
:::

### User Guide

:::features
**Dynamic Grid Sizing**
Columns adapt smoothly to your window width using responsive CSS grids paired with JS column measurement.

**Bottom-Bar Pagination**
Large libraries paginate automatically with Prev/Next controls in the bottom dock slot.

**Background Downloads & Archives**
Downloads and archive extraction run off the UI thread so browsing stays responsive.

**Local-Only Library**
Installed games, bookmarks (Wishlist), and collections live only on this device. There is no Favorites sync — organize with collections via the `+` button, and removals are final.

**Sign-In Unlocks Hosts**
Your LewdZone sign-in is used only to unlock login-gated download hosts and mirrors; it never changes your local library.
:::

| At a glance |  |
| --- | --- |
| Platforms | Linux, Windows, macOS (desktop-only — no Android/iOS builds) |
| Library | Local-only, manifest-tracked (`{slug}/data/manifest.json`) |
| Windows games on Linux | Catalogued with full art/metadata; launched from Steam (added by you) |
