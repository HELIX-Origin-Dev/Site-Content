---
order: 210
path: "developer/standards/tui"
parent: "developer/standards"
group: "Developer Guides"
title: "Terminal UI Standard"
summary: "The three-pane terminal design every HELIX Origin TUI follows, across PowerShell, Node, and other stacks."
---
HELIX Origin terminal interfaces share one three-pane design, mapped onto each platform's native widgets. The layout is the same everywhere; only the rendering mechanism differs by stack.

### The layout

:::features
**Framed panes**
A framed title bar (project abbreviation, version, current view), an actions/list pane beside a DETAILS & STATUS pane, a wide CONSOLE pane, and a framed hint bar. List rows carry short titles and the current value; explanations live in DETAILS & STATUS. All text is inset one column inside its borders.

**Rendering**
Frames are drawn once per view and size, and subsequent updates rewrite only the rows that changed. In modes without an alternate screen, the last row stays blank so writing never scrolls the viewport.

**Terminal courtesy**
The cursor is hidden while a TUI is active and restored on exit. TUIs fit the terminal as-is and never auto-maximize it; manual resizes settle before/redrawing once; input happens inside the panes.

**Themes**
Border glyphs come from capability-selected theme sets (UTF-8 rounded, OEM block elements, ASCII fallback) rather than a hardcoded choice.
:::

### Per-stack notes

| Stack | Approach |
| --- | --- |
| PowerShell | The reference implementation: framed snapshots per project, syntax compatible with Windows PowerShell 5.1 and PowerShell 7, diff rendering with absolute cursor positioning. |
| Node / TypeScript | A pure state/render core kept separate from the terminal I/O shell — raw-mode input, key decoding, coalesced redraws, and full cleanup (cursor, colors, screen) on exit. |
| Other stacks | The same invariants mapped onto each framework's layout widgets (curses/Textual, ratatui, Bubble Tea, and similar), with headless snapshot tests where the framework supports them. |

:::callout
**Elevation is requested only when needed.** Privilege is probed first, and elevation prompts appear only for actions that require them — interfaces show the current privilege level rather than elevating at startup. Existing TUIs adopt the design through their rendering layer while keeping their existing behavior and headless modes.
:::
