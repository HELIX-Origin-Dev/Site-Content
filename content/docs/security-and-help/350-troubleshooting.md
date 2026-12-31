---
order: 350
path: "troubleshooting"
group: "Security & Help"
title: "Troubleshooting & FAQ"
summary: "Solutions for common Linux, Windows, Android, and YouTube sign-in issues."
---
### YouTube playback or library looks wrong

:::callout
The YouTube app is a native webwrapper: sign-in, subscriptions, history, and library are the site's own pages inside the app window — there is no API key, OAuth client setup, or separate account sync to configure. If playback or your library misbehaves, open the app, confirm you are signed in on the site itself, and hard-reload the page (`Reload` from the tray menu or window shortcuts). SponsorBlock skipping uses its public API anonymously and needs no key.
:::

### AppImage fails to launch on Linux

:::callout
Ensure executable permissions are set (`chmod +x`) and that `libfuse2` is installed, or run with `--appimage-extract-and-run`.
:::

### Old icon still appears on Linux taskbar

```
rm -f ~/.cache/icon-cache.kcache ~/.cache/plasma_theme_*
gtk-update-icon-cache -f -t ~/.local/share/icons/hicolor
kbuildsycoca6 --noincremental
```

### Windows SmartScreen warning

:::callout
Unsigned builds may trigger a SmartScreen prompt. Verify the file hash against `SHA256SUMS.txt`, then choose **More info → Run anyway**.
:::

### Android APK blocked

:::callout
Allow installation from unknown sources for your browser or file manager when prompted, then open the `.apk` again.
:::
