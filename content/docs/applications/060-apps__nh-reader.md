---
order: 60
path: "apps/nh-reader"
group: "Applications"
title: "NH Reader"
summary: "Desktop and mobile doujin reader for nhentai.net with an asymmetric dashboard and on-device SQLite store."
---
A fast, device-themed doujin reader backed by an on-device SQLite cache on a dedicated Rust worker thread. It wraps the native `nhentai.net` site underneath — login, bookmarks, and sessions work directly.

:::features
**Scoped ad blocking**
Ad blocking is scoped strictly to excess wrapper-induced ads, leaving the site's own ecosystem alone.

**Downloads with save-as**
Downloads save through your own save-as flow, queued in the background without locking the reader UI.

**System-derived theme**
Follows your OS light/dark palette, accent color, and system fonts automatically.
:::

### User Guide

:::features
**Dashboard Layout**
Full-width hero, stats row, Continue Reading carousel, favorites wall beside stacked Downloads and Collections sidebars, Read Later strip, and Latest rail.

**Background Queue**
Download queues and CBZ archive packing run asynchronously without locking the reader UI.
:::

| At a glance |  |
| --- | --- |
| Platforms | Linux, Windows, macOS, Android, iOS |
| Persistence | On-device SQLite cache (dedicated Rust worker thread) |
