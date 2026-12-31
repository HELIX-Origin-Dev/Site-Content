---
order: 10
path: "getting-started"
group: "User Guides"
title: "Getting Started"
summary: "Welcome to the HELIX Origin documentation — overview, philosophy, and quick navigation."
---
**HELIX Origin** builds fast, local-first desktop and mobile applications alongside the frameworks, terminal tools, and engineering standards that power them. Every app starts immediately from in-memory state, keeps personal data on your device, and avoids unnecessary telemetry or clutter.

### Where to Go Next

:::features
**New users**
Start with *Supported Platforms* and *Installing & Verifying Downloads*, then open the guide for the app you installed.

**Developers**
Explore *Taurifier*, *HELIX TUI*, *XPlat Lab*, and *HELIX Standards* for architecture, naming, security, and verification conventions.
:::

### Design Priorities

:::features
**Responsive startup**
UI shells render immediately while disk, archive, and network work run on background threads.

**Dynamic layouts**
Card grids resize cleanly to any display width and paginate instead of dumping unbounded lists.

**Per-OS security**
Every app follows native OS storage paths, least-privilege permissions, and strict Content Security Policies.
:::

### How These Docs Are Organized

:::features
**User Guides**
Getting started, supported platforms, and step-by-step installation/verification — everything a new user needs before opening an app for the first time.

**Applications**
One page per shipped app combining its overview with its user guide: what it wraps or builds, its feature set, and an at-a-glance table (platforms, persistence, extras).

**Developer Guides**
Taurifier internals, the org engineering standards (naming, security, verification, release channels), tooling (HELIX TUI, XPlat Lab), and a dedicated per-app section with exact build commands and workflows.

**Security & Help**
What "local-first" concretely guarantees — keystore secret custody, zero telemetry, verifiable downloads — plus troubleshooting for common platform hiccups.
:::
