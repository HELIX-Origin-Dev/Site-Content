---
order: 190
path: "developer/standards/coding"
parent: "developer/standards"
group: "Developer Guides"
title: "Coding Standards"
summary: "The shared engineering standard: naming, modularity, shared helpers, pure logic, errors, dependencies, and verification discipline."
---
Every HELIX Origin project follows one shared coding standard, regardless of language or framework. This page summarizes the standard that applies across the organization; framework-specific guides build on it.

### Naming

Names describe what code does or holds, so the right code area can be found by name alone. Verbs name functions and actions, nouns name state and data, and booleans read as predicates. One canonical definition exists per constant, token, route, config key, and error shape — shared helpers live beside their domain, and duplicated logic is extracted rather than copied.

### Structure

:::features
**One responsibility per module**
Files are named for their single responsibility and organized by domain. Entry points stay thin composition roots; dependencies point inward toward a pure core that platform adapters and I/O shells build on.

**Platform isolation**
OS-specific behavior lives in per-OS modules behind a single accessor or cfg gates — never scattered through shared code — so adding a platform means adding a module.
:::

### Pure logic first

Decision logic — paging, parsing, filtering, layout math — lives in pure functions with no hidden dependencies on the DOM, operating system, clock, or randomness. Side-effecting shells stay thin around that core, which makes the logic straightforward to unit-test headlessly. Where tests need control over time, randomness, or transport, those are injected as parameters.

### State and background work

Applications keep authoritative state in memory and persist it to an on-device SQLite cache with serialized writes. Disk, network, archive, and sync work runs on background threads or chunked asynchronous work, so interfaces stay responsive; apps render immediately from in-memory defaults and hydrate persisted state after first paint.

### Errors and logging

Failures are surfaced, not swallowed: expected absence (nothing saved yet, an optional tool missing) is distinguished from real failure, programmatic failures carry typed shapes, and messages to users say what happened and what to do next. Retries are bounded. Logging is contextual with a quiet production default, and secrets never appear in logs, configuration, or error text.

### Comments

Comments explain why — a constraint, a platform quirk, a non-obvious invariant — rather than narrating what the next line does. If a name needs a comment to be understood, the name is improved instead.

### Scripts and dependencies

Scripts are thin one-job wrappers over the native tools (compiler, test runner, bundler) and honor a dry-run mode. Dependencies are pinned through committed lockfiles; warnings are treated as defects and fail verification; deprecated dependencies are replaced rather than suppressed. Tools fetched at build time are pinned by version and SHA-256 hash.

### Configuration and secrets

User directories are resolved from OS-standard locations at runtime, never hardcoded. Each application has a single version source that manifests and packaging derive from. Secrets belong in the platform secure store or CI secret storage — never in tracked files.
