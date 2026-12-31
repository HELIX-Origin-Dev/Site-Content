---
order: 160
path: "developer/helix-tui"
group: "Developer Guides"
title: "HELIX TUI"
summary: "Browse rules, skills, agent integrations, templates, and docs in a three-pane terminal UI — interactively or headless."
---
**HELIX TUI** is the cross-platform PowerShell terminal browser for this standards repo: framed title bar, an actions list beside a DETAILS & STATUS preview pane, a CONSOLE tail, and a framed hint bar — content-only updates, never auto-maximized, cursor restored on every exit.

### Launch

```
tools/app.ps1        # PowerShell 7+ (all platforms) or Windows PowerShell 5.1
tools/app.cmd        # CMD launcher (Windows)
tools/app.sh         # POSIX launcher (Linux/macOS)
```

:::features
**Catalog categories**
Rules, skills, agent integrations, templates, and docs — each item shows its path as identity and a file preview in DETAILS & STATUS; selecting an item opens it with the OS default app.

**Headless modes**
`-List` prints the catalog grouped by category, `-Category` filters to one category, `-Search` matches title/path/category, and `-Json` with `-List` or `-Version` emits structured output for scripts.

**Shared engine**
The frame engine is vendored under `tools/HelixTui` (from the org HELIX TUI engine, MIT) so the repo is self-contained; no Windows-only APIs are used — file opening delegates to `open`/`xdg-open`.

**Glyph themes**
UTF-8 rounded, OEM block elements, or ASCII fallback — selected by terminal capability detection, never hardcoded. Text sits inset exactly one column inside every pane border.
:::

:::callout
The same three-pane invariants apply to every HELIX terminal UI (see the TDCM/Docker-class TUI standard in the rules): frames drawn once per view+size, manual resizes settle in-loop, and input stays buffered inside the panes — no loose line prompts mid-frame.
:::
