---
order: 240
path: "developer/standards/verification"
parent: "developer/standards"
group: "Developer Guides"
title: "Verification & Warning Policy"
summary: "Proportional verification lanes, zero-warning gates, and honest reporting."
---
:::features
**Warnings are defects**
Gates fail on any compiler or linter warning (`#![deny(warnings)]` / `RUSTFLAGS="-D warnings"`). Fix warnings at the source; avoid silent suppressions.

**Proportional checks**
Docs-only changes run formatting/audits only; frontend changes run typecheck and build; Rust changes run cargo check/build. Re-running a green check on unchanged inputs is waste.

**Never bypass pre-releases**
Ship `-rc.N` builds to verify every platform artifact before promoting to stable `vX.Y.Z`.

**Release gate before any tag or dispatch**
Prove the release path end-to-end first (clean-semver internal versions in sync, no tracked build output, dependencies resolving exactly as CI resolves them, typecheck + Rust check green) — and land framework fixes before the releases that consume them.
:::

:::callout
**Real-usage proof:** a claim about interactive behaviour is only proven on the launched artifact with real navigation/interaction — direct-call probes prove pool math and logic only. For Taurifier-built apps, CDP attachment is prohibited (bot-flagged activity): verification is build/typecheck/programmatic, and the user launches the binary. Report what ran versus what remains unverified; do not loop on verification.
:::
