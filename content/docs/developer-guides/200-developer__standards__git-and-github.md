---
order: 200
path: "developer/standards/git-and-github"
parent: "developer/standards"
group: "Developer Guides"
title: "Git & GitHub Operations"
summary: "Repo targeting, mutation approval, branch lifecycle, and verified gh usage for HELIX Origin repositories."
---
A few conventions keep multi-repository work predictable across shells and machines.

:::features
**Explicit targeting**
Commands name their repository explicitly — `git -C "<repo-path>"` and `gh <command> -R <owner>/<repo>` — so the current directory never decides where a change lands. Local and remote operations run as separate, single-purpose steps.

**Pre-commit hygiene**
Reviewing `git status --short` before staging confirms new files are visible and that secrets, credentials, logs, and build output stay untracked. Unanchored ignore patterns are a common cause of accidentally hidden new directories.

**Verified tooling**
`gh` JSON fields are checked against the CLI's supported set before use, and long issue/PR/release bodies are passed via files rather than fragile inline strings.

**Branch lifecycle**
Update branches are single-use: one branch, one pull/merge request, deleted on merge. Stale merged branches are removed rather than reused; repositories that allow direct `main` pushes still run all gates first.
:::

### Releases

Catalogue app releases are published (not drafted) by HELIX Forge's shared workflow, with notes rendered from the tagged `CHANGELOG.md` section. Asset filenames carry no version number — the version lives in the tag and release title. A shipped release is never deleted or retagged; fixes ship forward as new versions. Release channels and promotion gates are covered under *Release Channels & Promotion*.
