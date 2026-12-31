---
order: 20
path: "getting-started/platforms"
parent: "getting-started"
group: "User Guides"
title: "Supported Platforms"
summary: "Operating systems, CPU architectures, and installer formats shipped in releases."
---
HELIX Origin applications declare every platform they ship in their manifest (`targetPlatforms`) across Linux, Windows, macOS, Android, and iOS — release runners build exactly the declared platforms, desktop architectures span `x64` and `arm64`, and macOS/iOS builds arrive via the daily backfill described below.

### Release Matrix

| Platform | Packages shipped |
| --- | --- |
| Linux (`x64` / `amd64`) | `.deb` package, `.rpm` package, and portable `.AppImage` |
| Linux (`arm64` / `aarch64`) | `.deb` package, `.rpm` package, and portable `.AppImage` |
| macOS (`x64` / `arm64`) | `.dmg` disk image (ad-hoc signed) |
| iOS | Unsigned `.ipa` for sideloading (AltStore/SideStore-class tools) |
| Windows (`x64`) | `.exe` (NSIS per-user installer) and `.msi` |
| Windows (`arm64`) | `.exe` (NSIS per-user installer) and `.msi` |
| Android | Universal `.apk` package |

### macOS & iOS

:::callout
**macOS** (`.dmg`) and **iOS** (`.ipa`) builds are produced by the daily backfill workflow when Apple runner capacity allows, and attach to the same release — they can lag the automated Linux, Windows, and Android assets.
:::
