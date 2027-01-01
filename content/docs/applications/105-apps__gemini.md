---
order: 105
path: "apps/gemini"
group: "Applications"
title: "Gemini"
summary: "Desktop Google Gemini client combining native Web Mode and local Antigravity / Gemini CLI agent workflows."
---
A desktop-only client for Google Gemini featuring an adaptive system light/dark interface, native Web Mode for `https://gemini.google.com/`, and a 3-pane Local Agent Mode powered by **Antigravity CLI (`agy`)** and **`@google/gemini-cli`**.

:::features
**Web Mode with OAuth popups**
Runs `https://gemini.google.com/` with the platform's stock webview user agent so Google sign-in, third-party connector OAuth popups (Canva, Dropbox, etc.), and multi-account sign-in work inside the app's isolated session jar, with automatic Brand Account filtering.

**Unified Web & Agent profiles**
The always-accessible **Accounts & Setup** popover lets you save profiles linking each Google Web account slot (`/u/0`, `/u/1`, …) with its Agent backend (`Personal (agy)`, `Workspace / Enterprise (gemini)`, or OS-keyring `API Key`), live quota check (`agy usage`), and MCP server toggles.

**Local Agent Mode**
Pick any local workspace folder, inspect files and `git diff`, run streaming `Auto` / `Accept Edits` / `Plan` turns with optional sandboxing, review compact collapsed tool cards, and export redacted Markdown transcripts.
:::

| At a glance |  |
| --- | --- |
| Platforms | Linux, Windows, macOS (desktop-only) |
| Shortcut | `Ctrl+Shift+Space` (Linux/Windows), `Cmd+Shift+Space` (macOS) |
| Theme | Adaptive system light/dark |
