---
purpose: ai-agent-handoff
read_when:
  - before_resuming_work
  - before_handing_off_work
  - when_context_is_missing
update_when:
  - work_is_paused
  - handoff_summary_changes
  - verification_status_changes
---

# Handoff

## Where to find the current state

Read these sources directly instead of relying on values copied here:

- Branch, commits, and uncommitted changes: `git status` and `git log`
- Repository version and external Skill pins: `pom.xml`
- Published versions: the `v*` tags and GitHub Releases
- Unfinished work: `TODO.md`
- Reasons for past choices: `DECISIONS.md`

## Facts that are easy to get wrong

- `igapyon-miku-scm` is bundled from
  [miku-scm-skills](https://github.com/igapyon/miku-scm-skills) and can draft PR,
  Release, and About text. The same upstream repository also holds the
  independent `igapyon-github-writer` Skill, which this bundle does not include.
- `igapyon-miku-daybook` is maintained in
  [miku-daybook-skills](https://github.com/igapyon/miku-daybook-skills). The
  `daybook-*` plans in `docs/plans/` are historical.
- `scripts/check-bundled-updates.mjs` only reads and reports. Pin updates follow
  `DEVELOPMENT.md`. It uses the `gh` login or `GH_TOKEN`. If it reports that
  authentication is required, ask the user to run `gh auth login`.

Older handoff notes are in
[the handoff history](docs/maintenance/2026-10-26-handoff-history.md) and in Git.
Do not delete installed Skills or unrelated local `workplace/` data.
