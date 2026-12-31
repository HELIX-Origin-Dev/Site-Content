---
order: 130
path: "developer/taurifier/icons-and-packaging"
parent: "developer/taurifier"
group: "Developer Guides"
title: "Icons & Packaging"
summary: "Master 512x512 icon generation, Windows ICO derivation, and platform bundle targets."
---
Every app maintains a crisp, transparent-background `512×512` master `icon.png`, and every derived size comes from that master through the standard `tauri icon` pipeline — never from hand-drawn approximations.

| File set | Used for |
| --- | --- |
| `32x32.png`, `64x64.png`, `128x128.png`, `128x128@2x.png` | Desktop icon sizes derived from the master |
| `icon.ico` (multi-size `16/32/48/64/128/256`) | Required for Windows resource compilation |
| Android mipmap set + `minSdkVersion = 24` | Carried by `Tauri.android.toml`; packages come from `tauri android build` |

:::callout
Linux ships `.deb` + `.rpm` + `.AppImage`, Windows ships `.exe` (NSIS) + `.msi`, and Android ships a universal `.apk`. Every platform builds only where the app manifest declares it in `targetPlatforms` — the manifest is how runners know which platforms to build. macOS (`.dmg`) and iOS (`.ipa`) are built by the daily backfill workflow when runner capacity allows.
:::

### Signing & installer verification

:::callout
**Windows:** release builds sign the inner app exe during bundling — certificate thumbprint + RFC 3161 timestamp supplied via a CI-generated merge config from org secrets (never a literal in the repo) — with purpose-written publisher/copyright/description metadata, so binaries never ship metadata-empty. **macOS** uses ad-hoc signing (`signingIdentity: "-"`) with a `15.0` minimum-system-version floor. Installer changes verify **dry-run only** (`HELIX_INSTALL_DRYRUN=1`) — never a real install/uninstall on a dev machine.
:::
