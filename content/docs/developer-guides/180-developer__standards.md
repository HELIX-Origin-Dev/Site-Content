---
order: 180
path: "developer/standards"
group: "Developer Guides"
title: "HELIX Engineering Standards"
summary: "Primary language-agnostic coding standards shared across every HELIX Origin project."
---
Every repository adheres to one shared standard ([`rules/helix-standards.md`](https://github.com/HELIX-Origin-Dev/HELIX-Standards/blob/main/rules/helix-standards.md) in the public **[HELIX Standards](https://github.com/HELIX-Origin-Dev/HELIX-Standards)** repo) covering naming, modularity, security, error handling, and verification — the single source of truth that per-language skills build on.

:::features
**Naming & modularity**
Purpose naming, collision-free names, one responsibility per file, shared helpers over duplication, pure testable cores. See *Naming & Modularity* below.

**Security & secrets**
Per-OS native baselines, platform-keystore secret custody, grouped `.gitignore`/`.gitattributes` hygiene, LF line endings, Git LFS only for deliverable-grade binaries. See *Per-OS Security Compliance*.

**Verification economy**
Run a check once when its inputs change; prove usage claims on the launched artifact, never by direct-call probes. See *Verification & Warning Policy*.

**Releases**
Clean internal versions, channel suffixes only in tags, rc-first publishing, promotion gates, and the pre-publish release gate. See *Release Channels & Promotion*.

**Coding standards**
The full shared standard: purpose naming, modularity, shared helpers, pure logic, state and concurrency, errors, dependencies, and configuration/secrets handling. See *Coding Standards*.

**Git & GitHub operations**
Repo targeting, mutation approval, branch lifecycle, and verified gh usage. See *Git & GitHub Operations*.

**Terminal UIs**
The three-pane TUI design, rendering discipline, and per-stack mappings. See *Terminal UI Standard*.
:::

:::callout
**Skills layer on top:** `electron`, `tauri`, `git-gh-ops`, `helix-platform`, `release`/`release-notes`, `research`, and `verify` carry only their own mechanisms; where a skill and the primary standards overlap, the standards win.
:::

:::callout
**Agent integrations:** distribution templates for Antigravity, Claude Code, Codex, Copilot, Cursor, and OpenCode live in `templates/agents/` as short pointers to the canonical rules — and the whole repo is browsable offline with the HELIX Standards TUI (see *HELIX TUI*).
:::
