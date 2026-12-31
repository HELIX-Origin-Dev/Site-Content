---
order: 220
path: "developer/standards/naming-and-modularity"
parent: "developer/standards"
group: "Developer Guides"
title: "Naming & Modularity"
summary: "Purpose-based naming, zero org prefixes in code, and single-responsibility module boundaries."
---
:::features
**Purpose naming**
Verbs name functions (`applyBossKey`, `parseRGBTriplet`), nouns name data (`settingsState`), booleans read as predicates (`isSignedOut`, `hasNextPage`). Files and modules are named for their single responsibility, so the path itself explains the owner.

**No org prefixes in code**
Never prepend `Helix` or `HelixOrigin` to internal files, types, or functions — the org name is branding (docs, titles), never a code prefix. Established acronyms (UI, API, DB, URL, IPC) stay intact; invented abbreviations are banned.

**One responsibility per file**
Extract a second responsibility into its own purpose-named module rather than growing a monolithic file. Entry points stay thin composition roots; dependency direction points inward to the pure core.

**Shared helpers over duplication**
The second copy of a logic block is a smell, the third a mandate to extract. One canonical definition per constant, token, route, channel, config key, and error shape — declared once in its home module.

**Collision checks before naming**
Before naming anything new — project, repo, crate, module, feature, abbreviation — check existing repos, roadmaps/research (including planned-only projects), and GitHub. Identical or confusingly similar names get resolved by renaming *before* scaffolding.

**Abbreviations are reference keys**
Every project carries a short abbreviation (initials of the full display name, recorded in the app's catalogue `catalog.json`) for identifiers, logs, and metadata fetches — while formal titles, artwork, and package product names always use the full display name.
:::
