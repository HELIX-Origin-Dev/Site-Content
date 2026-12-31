---
order: 30
path: "getting-started/installation"
parent: "getting-started"
group: "User Guides"
title: "Installing & Verifying Downloads"
summary: "Step-by-step installation instructions and SHA-256 checksum verification per platform."
---
Open the App Store to download released builds. The store detects your operating system and CPU architecture automatically and hides unreleased apps.

### Debian / Ubuntu Linux (`.deb`)

```
sudo apt install ./AppName_version_amd64.deb
```

### Portable Linux (`.AppImage`)

```
chmod +x AppName_version_amd64.AppImage
./AppName_version_amd64.AppImage
```

If FUSE is not installed on your distribution, run with `--appimage-extract-and-run`.

### Windows (`.exe` / `.msi`)

Run the installer matching your architecture (`x64` or `arm64`). Per-user NSIS installers do not require administrator elevation.

### Android (`.apk`)

Open the downloaded `.apk` file and allow installation from your browser or file manager if prompted.

### Fedora / RHEL Linux (`.rpm`)

```
sudo dnf install ./AppName_version.rpm
```

### macOS (`.dmg`)

Open the `.dmg`, drag the app to Applications, and launch it. Builds are ad-hoc signed, so first launch may require right-click → Open to bypass Gatekeeper.

### iOS (`.ipa`)

iOS builds are unsigned: sideload the `.ipa` with AltStore, SideStore, or a compatible sideloading tool signed with your own Apple ID.

### Reading Release Badges

App cards for pre-release builds carry a status notice:

| Badge | Meaning |
| --- | --- |
| **Alpha** | Experimental — expect failures; for early testers only. |
| **Beta** | A testing build that is potentially stable but not fully tested yet. |
| **Release candidate (rc)** | The final verification build before the stable release. |
| **Stable** | The full release. Alpha and beta builds never replace the previous stable version. |

### Verifying Integrity with `SHA256SUMS.txt`

Download `SHA256SUMS.txt` alongside your installer and verify the hash matches before launching:

```
# Linux
sha256sum -c SHA256SUMS.txt --ignore-missing

# Windows PowerShell
Get-FileHash .\AppName_x64-setup.exe -Algorithm SHA256
```
