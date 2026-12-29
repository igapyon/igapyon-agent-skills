---
name: igapyon-agent-skills-installer
description: Install or update skills from the igapyon-agent-skills release ZIP for supported coding agents, a shared skills directory, or an explicitly specified skills directory.
---

# Agent Skills Installer

Use `node lib/install.mjs --help` from this skill's directory or invoke the helper by its absolute path. Node.js 18 or later is required. GitHub CLI is required only for Release lookup and download. The helper supports single-disk ZIP archives without ZIP64, with stored or deflate-compressed entries.

Before presenting destination choices, run `node lib/install.mjs --list-destinations`. Show only the existing directories it returns, with their eligibility. When exactly one exists, confirm that destination instead of presenting a choice. When multiple exist, offer each destination and all of them. A custom skills directory may also be explicitly specified by the user. When none exist, explain that an existing destination with at least one installed skill is required.

Use `--host all` to process all discovered destinations with the selected mode. This requires every discovered destination to contain an installed skill. For other selections, use the corresponding host below. Select the destination independently of the mode:

| Option | User skills directory |
| --- | --- |
| `--host codex` | `~/.codex/skills/` |
| `--host claude` | `~/.claude/skills/` |
| `--host copilot` | `~/.copilot/skills/` |
| `--host gemini` | `~/.gemini/skills/` |
| `--host opencode` | `~/.config/opencode/skills/` |
| `--host cursor` | `~/.cursor/skills/` |
| `--host agents` | `~/.agents/skills/` |

- `--dest PATH` selects an explicit skills directory.
When presenting mode choices, use the short mode names followed by their descriptions, in the user's language:

- `all`: Install or update every skill in the ZIP.
- `installed-only`: Update only installed skills that are also in the ZIP.
- `selected`: Install or update specified skills.

Pass the chosen name as `--mode all`, `--mode installed-only`, or `--mode selected`. For `selected`, pass `--skill NAME` and repeat `--skill` to select several skills.

Every mode requires at least one installed skill in the destination. An installed skill is a real directory containing a regular `SKILL.md` file. In installed-only mode, update only installed skills that are also in the ZIP.

By default, search published stable Releases in GitHub order until a distribution ZIP is found. Use `--tag TAG` to pin a Release, or `--zip PATH` for a manually downloaded distribution ZIP.

Run without `--apply` to show the archive, previous Release tags, and file changes. Use `--apply` when the user has authorized those changes. The helper mirrors each selected directory, deleting destination-only files in it, and verifies the result before recording it. Keep the same `--workplace PATH` across runs to retain history; it defaults to `workplace/` under the current directory. Report the applied skills and any failure from the helper output.
