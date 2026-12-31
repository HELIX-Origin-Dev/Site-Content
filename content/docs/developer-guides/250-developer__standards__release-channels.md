---
order: 250
path: "developer/standards/release-channels"
parent: "developer/standards"
group: "Developer Guides"
title: "Release Channels & Promotion"
summary: "Alpha, beta, and release-candidate channels: what each badge means and how promotion gates work."
---
HELIX Origin releases move through explicit SemVer pre-release channels. The suffix lives only in the **tag** (`vX.Y.Z-alpha.N`, `vX.Y.Z-beta.N`, `vX.Y.Z-rc.N`); internal app versions (`VERSION`, manifests, lockfiles) always stay clean `X.Y.Z`, so promotion carries the exact same commit's assets forward without rebuilding.

| Channel | Meaning |
| --- | --- |
| **Alpha (`-alpha.N`)** | Experimental and volatile — very high chance of failures. Rare; reserved for integrations still being figured out. |
| **Beta (`-beta.N`)** | Testing builds that are potentially more stable but **not yet fully tested**. Used while a new app or integration completes its test pass. |
| **Release candidate (`-rc.N`)** | The standard verification gate — real per-platform assets are built and checked before anything ships stable. |
| **Stable (`vX.Y.Z`)** | The promoted release. |

### Promotion Gates

:::features
**Alpha ↔ beta ↔ rc hops need approval**
Alpha never auto-promotes to beta, and beta never auto-promotes to rc — both hops require an explicit maintainer approval pass (`helix-approved` in the source release notes) after bugs are worked out and features work.

**RC auto-promotes to stable**
Once the asset set is complete (every platform/arch present, checksums regenerated).

**Testing builds stay opt-in**
Alpha and beta builds get their own opt-in download choices with a status notice on their catalogue cards, and never replace the previous stable version.

**Shipped tags are immutable**
A shipped tag is never moved or deleted; fixes always move forward as new versions.
:::
