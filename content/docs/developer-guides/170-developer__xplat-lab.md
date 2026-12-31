---
order: 170
path: "developer/xplat-lab"
group: "Developer Guides"
title: "XPlat Lab"
summary: "Reproducible VM, container, and Android test environments with checksum-verified images, plus copyable GitHub sandbox workflows."
---
**XPlat Lab** houses tooling for booting clean test environments and validating packaged desktop builds where they will actually run — one command surface over every backend, with images fetched on demand and verified against distro checksums.

### Backends

| Backend | When it is the signal |
| --- | --- |
| **QEMU** (default) | Ground truth for kernel/filesystem/packaging behaviour: real Linux (and Windows) guests, KVM/HVF/WHPX hardware acceleration with `tcg` fallback. |
| **Docker / Podman** | Faster container lanes where a container is representative of the claim being tested. |
| **Android AVD** | Headless emulator verification for Android builds on request. |

### First run

```
./bin/xplat doctor    # host OS, hypervisor & tool inspection — always first
./bin/xplat fetch     # download + checksum-verify images
./bin/xplat create    # prepare the instance
./bin/xplat start     # boot it
./bin/xplat wait      # block until it answers
./bin/xplat run uname -a
./bin/xplat cp ./file guest:/tmp/f
./bin/xplat screenshot out.png
./bin/xplat stop
```

:::features
**One verb surface**
`doctor`, `fetch`, `create`, `start`, `wait`, `status`, `run`, `cp`, `screenshot`, `ssh`, `stop`, `reset` dispatch identically regardless of executor; the TUI (`./bin/xplat tui`) is a control surface over the same dispatch, with a streaming CONSOLE pane.

**Layout & configuration**
Nothing huge lives in the repo: caches and instance state resolve from environment (`XPLAT_QEMU_DIR`, `XPLAT_CACHE_DIR`, `XPLAT_INSTANCES_DIR`), then a gitignored per-machine `xplat.local.json`, then portable defaults (`~/.xplat/`).

**Guests stay on-demand**
Boot → verify → stop. Guests are ephemeral verification environments, not long-running services — never commit images or guest state, and run sessions sequentially alongside other builds on low-memory hardware.
:::

:::callout
When local VMs are unavailable, the shipped `examples/github-workflows/` sandbox workflows (`linux-sandbox.yml.example`, `android-sandbox.yml.example`) run the same pattern on GitHub-hosted runners — copy one into a repo's `.github/workflows/` to get a disposable SSH-debug session.
:::
