# igapyon-agent-skills

Practical ways to work with AI agents, drawn from igapyon's writing, software
development, daybook records, and music work. Choose a skill for a recurring
task, read how it works, and adapt its conventions to your own work.

The skills capture decisions that matter in practice: keeping a writer's
voice, recording why a decision was made, preparing material for an AI to
read, and retaining an audio master while preparing a video for sharing.
They bring task guidance together with references, templates, assets, or
executable helpers where needed, so you can produce files and records you can
inspect and continue using. Workflows for review and skill maintenance also
help you improve the way you work with an agent.

The release bundle contains **32 skills**: **12 maintained in this repository**
and **20 bundled from pinned upstream repositories**. Install only the skills
you need, including their supporting files. Many writing workflows target
Japanese content and carry conventions from the author's work; the catalog and
individual skills explain their scope.

Download the bundle from [GitHub Releases](https://github.com/igapyon/igapyon-agent-skills/releases)
to choose from all 32 skills. A source checkout contains the 12 internal skill
directories; external skills are incorporated when the release bundle is built.

## Choose By Task

These common tasks provide starting points. Follow a link for the expected
inputs, results, prerequisites, and an example request; the full catalog follows.

| What you want to do | Where to start |
| --- | --- |
| Polish a Japanese post while keeping your own voice | [Music post writer](#igapyon-companion-musicpost-writer) or [tech post writer](#igapyon-companion-techpost-writer). |
| Prepare a technical article | [Mikuku](#igapyon-mikuku-agent) for the article body, [Note writer](#igapyon-note-writer) for Note metadata and article management, or [Qiita writer](#igapyon-qiita-writer) for a Qiita article. |
| Keep work history, decisions, and next actions connected | [Daybook](#igapyon-miku-daybook) for work records or [agent state management](#igapyon-agent-state-management) for repository work. |
| Extract Office text or create documents from Markdown | [miku-ms-office](#igapyon-miku-ms-office) for Office extraction and conversion, or [miku-md2formats](#igapyon-miku-md2formats) for Markdown outputs. |
| Prepare files for an AI conversation or knowledge source | [miku-text-bundle](#igapyon-miku-text-bundle) for text collections, [miku-repo-bundle](#igapyon-miku-repo-bundle) for repository material, or [AI assistant builder](#igapyon-miku-ai-assistant-builder) for Copilot or Gemini knowledge preparation. |
| Create software or review a proposed result | [miku-soft developer](#igapyon-miku-soft-developer) for miku-soft projects, [miku-review](#igapyon-miku-review) for evidence-based review across implementation, design, and requirements, or [reviewer](#igapyon-reviewer) for concrete findings before merging or publishing. |
| Query a relational database | [miku-rdb-select](#igapyon-miku-rdb-select) to run a focused SELECT through the Java CLI and explain what complete or partial results establish. |
| Handle Git/GitHub work or draft GitHub text | [miku-scm](#igapyon-miku-scm) for synchronization, commits, PR/Release/About drafts, approved Issue operations, and release audits. |
| Improve prompts or maintain an existing Agent Skill | [miku-prompt-lint](#igapyon-miku-prompt-lint) for instruction problems or [miku-skill-optimizer](#igapyon-miku-skill-optimizer) for reducing and restructuring a skill while checking its behavior. |
| Turn a project outline into a plan you can share | [miku-project](#igapyon-miku-project) for a WBS, Excel workbooks, Gantt charts, and reports. |
| Convert score notation or prepare recorded audio | [miku-score](#igapyon-miku-score) for score formats and previews or [FFmpeg helper](#igapyon-ffmpeg-helper) for retained WAV masters and videos for YouTube. |

## Skill Catalog

Both tables describe the complete set shipped in the release bundle. Use a skill
name to jump to its detailed explanation, expected results, and example.

### Maintained In This Repository (12)

| Skill | What it helps you achieve |
| --- | --- |
| [igapyon-agent-state-management](#igapyon-agent-state-management) | Resume repository work with clear goals, decisions, unfinished tasks, and next actions. |
| [igapyon-companion-musicpost-writer](#igapyon-companion-musicpost-writer) | **Experimental.** Make a Japanese music post easier to read while keeping it recognizably yours. |
| [igapyon-companion-techpost-writer](#igapyon-companion-techpost-writer) | **Experimental.** Turn rough technical observations into a readable Japanese post while preserving your voice. |
| [igapyon-diary-writer](#igapyon-diary-writer) | Turn daily notes into diary source ready for igapyon's existing publishing process. |
| [igapyon-ffmpeg-helper](#igapyon-ffmpeg-helper) | Turn an orchestra recording into a retained WAV master and a YouTube-ready video. |
| [igapyon-miku-soft-developer](#igapyon-miku-soft-developer) | Turn an application idea or maintenance request into a project following miku-soft's design rules. |
| [igapyon-mikuku-agent](#igapyon-mikuku-agent) | Create Japanese technical essays and explanatory visuals with Mikuku's recognizable voice. |
| [igapyon-note-writer](#igapyon-note-writer) | **Experimental.** Keep a Note article's publishable Markdown, metadata, and publication state in sync. |
| [igapyon-qiita-writer](#igapyon-qiita-writer) | **Experimental.** Turn development knowledge into a technical article that readers can understand and try. |
| [igapyon-repo-conventions](#igapyon-repo-conventions) | Give a repository predictable local-work, configuration, and contribution conventions. |
| [igapyon-reviewer](#igapyon-reviewer) | Identify concrete issues before merging or publishing, with evidence and a clear fixing order. |
| [igapyon-agent-skills-installer](#igapyon-agent-skills-installer) | Install or update skills from a release ZIP for Codex, Claude Code, Copilot, Gemini CLI, OpenCode, Cursor, or a shared or custom directory. |

### Bundled From Upstream Repositories (20)

| Skill | What it helps you achieve |
| --- | --- |
| [igapyon-miku-ai-assistant-builder](#igapyon-miku-ai-assistant-builder) | Turn a mixed folder into reviewable knowledge files and instructions for a Copilot agent or Gemini Gem. |
| [igapyon-miku-bpmn](#igapyon-miku-bpmn) | Discover and run reusable process definitions in split-v1 BPMN, Markdown, and Mermaid files; use supported markdown-v2 flows and refine processes from evidence. |
| [igapyon-miku-jtd2md](#igapyon-miku-jtd2md) | Convert Ichitaro documents to Markdown and extract embedded images. |
| [igapyon-miku-daybook](#igapyon-miku-daybook) | Record work in activities, retain deferred actions in todos, manage jobs with tasks, and grow thematic knowledge in topics. |
| [igapyon-miku-indexgen](#igapyon-miku-indexgen) | Make a directory easier to navigate or consume through a generated file catalog. |
| [igapyon-miku-json2xlsx](#igapyon-miku-json2xlsx) | Turn JSON records into an inspectable Excel workbook with an explicit account of the data layout. |
| [igapyon-miku-md2formats](#igapyon-miku-md2formats) | Convert Markdown into HTML, editable DOCX, XLSX, or PPTX with local miku-soft tools. |
| [igapyon-miku-ms-office](#igapyon-miku-ms-office) | Make Word, Excel, and PowerPoint content available to text-based AI workflows, and prepare basic Office outputs from Markdown. |
| [igapyon-miku-project](#igapyon-miku-project) | Turn project ideas or existing plans into a structured WBS, revise them through conversation, and share Gantt charts and reports. |
| [igapyon-miku-prompt-lint](#igapyon-miku-prompt-lint) | Find instruction and context problems that can make an agent choose the wrong task or execute it inconsistently. |
| [igapyon-miku-skill-optimizer](#igapyon-miku-skill-optimizer) | Inspect and improve a specific Agent Skill for usability, reliability, security and cost while preserving required behavior. |
| [igapyon-miku-rdb-select](#igapyon-miku-rdb-select) | Draft focused database queries, run authorized investigations through the Java CLI, and interpret status and results. |
| [igapyon-miku-repo-bundle](#igapyon-miku-repo-bundle) | Prepare a portable repository reference package with source, documentation, and provenance. |
| [igapyon-miku-repo-scale](#igapyon-miku-repo-scale) | **Experimental.** Measure a repository's file, line, role, and language mix with a pinned local CLI. |
| [igapyon-miku-review](#igapyon-miku-review) | Review writing, code, prompts, and Agent Skills against criteria; connect findings to evidence and revisit design or requirements. |
| [igapyon-miku-scm](#igapyon-miku-scm) | Run fixed workflows to synchronize and commit repository work, draft GitHub text, handle approved Issue operations, and audit releases. |
| [igapyon-miku-score](#igapyon-miku-score) | Move a score between supported formats, prepare AI-editable score text, and inspect a rendered result. |
| [igapyon-miku-text-bundle](#igapyon-miku-text-bundle) | Turn a directory of text files into manageable Markdown parts for AI handoff or knowledge preparation. |
| [igapyon-miku-text-file-ops](#igapyon-miku-text-file-ops) | **Experimental.** Search and edit encoding-sensitive text without silently changing its encoding or line-ending conventions. |
| [igapyon-miku-toolbox](#igapyon-miku-toolbox) | Generate passwords locally using miku-toolbox's fixed character sets and generation rules. |

## Get Started

1. Download `igapyon-agent-skills-<version>.zip` from [GitHub Releases](https://github.com/igapyon/igapyon-agent-skills/releases) and extract it.
2. Choose a skill from the tables above and read its detailed description below.
3. Follow [INSTALL.md](INSTALL.md) from the extracted archive root to install or update the complete selected `skills/<skill-name>/` directory. It covers the installer for Codex, Claude Code, and other supported agents, and manual copying for Codex.
4. Read the skill's `SKILL.md` for its invocation rules, setup, and required tools, then request the workflow you want to run.

For Git/GitHub operations and PR, Release, or About drafts, install
[`igapyon-miku-scm`](#igapyon-miku-scm). GitHub Writer's capabilities are included
in this skill; they were previously distributed through the separate
`igapyon-github-writer` skill.

For example, `Use miku-ms-office to extract this DOCX into Markdown` requests
Office text extraction, while `Use miku-project to prepare an Excel Gantt for
this release plan` requests a project-planning deliverable. Use the exact
activation rules documented by the selected skill.

To run miku-bpmn's saved release process, name it (P00002) or ask for a
release, and include any target, version, or scope limits. A request only to
commit and push does not start the release process.

## Before You Use A Skill

Read the selected skill's description and `SKILL.md` to check what material
you should provide, what result to expect, and how to invoke it. Many skills
start only when explicitly requested by name. Some require Node.js, Java,
FFmpeg, GitHub CLI, or a compatible service account; bundled helpers still
need their documented runtime. Copy the complete skill directory so its
references, scripts, runtimes, templates, and assets remain available.

Check the conventions you are adopting. The diary workflow targets igapyon's
diary layout, Note article management uses the `mikuku-articles` repository,
and Mikuku has a specific character voice. Other workflows also carry their
own file, project, or style assumptions. When adapting a skill for your work,
update the relevant instructions, templates, and references together.

Check the scope of file changes, review, and publication in the selected
workflow. For example, the reviewer reports findings, while the FFmpeg helper
prepares a video for manual upload to YouTube Studio. Conversion workflows
describe format and preservation limits. These boundaries help you decide
which steps to request and which results to inspect.

## Release Bundle Contents

| Path | Contents |
| --- | --- |
| `README.md` | A guide to the 32 skills and how to choose one. |
| `INSTALL.md` | Installation, update, and drift-check instructions. |
| `skills/` | Complete installable skill directories, each with a `SKILL.md` entry point. |
| `EXTERNAL_SKILLS.lock` | The upstream repositories, pinned commit SHAs, and names included in that release bundle. |
| `LICENSE` | The distribution license; preserve additional licenses and attribution within skills. |

The release ZIP records every outer archive entry at `00:00:00 UTC` on the UTC
date when the Maven build started. ZIP timestamps do not store a timezone.

For Note articles, `igapyon-mikuku-agent` handles the article body, and
`igapyon-note-writer` supports publishing metadata and canonical article
management.

## Detailed Skill Descriptions

### igapyon-agent-state-management

**When it helps**

A repository task spans several sessions and you need to recover what was decided, what remains open, and where to continue. The result is a small set of shared notes that both you and the next agent can use without reconstructing the entire conversation.

**What you can achieve**

- Keep objectives and completion conditions in `GOAL.md`, active tasks and blockers in `TODO.md`, decisions and reasons in `DECISIONS.md`, and the current handoff in `HANDOFF.md`.
- Resume work by checking those notes against the actual repository state and produce a focused account of the next steps and unresolved decisions.
- Record reusable build, test, package, and comparison procedures so a later session can follow an established execution decision.

**Example:** Use igapyon-agent-state-management to resume this repository, explain what is unfinished, and prepare a handoff for the next session.

[Full workflow, setup, and invocation rules](skills/igapyon-agent-state-management/SKILL.md).

### igapyon-companion-musicpost-writer

**Status:** Experimental.

**When it helps**

You have impressions from a rehearsal, concert, instrument adjustment, or listening session and want help making them readable while keeping your own expressions and observations. It supports a conversation in which you accept and adjust small changes.

**What you can achieve**

- Turn fragments and rough paragraphs into a lightly polished Japanese post about performance, practice, instruments, recordings, or music.
- Improve wording, paragraph flow, and line breaks while retaining accepted phrasing, parenthetical remarks, and the experience you actually described.
- Apply focused replacements and assemble the latest full draft when requested. Receive the edited text with a brief comment, making each change easy to assess.

**Example:** Use igapyon-companion-musicpost-writer to polish these violin rehearsal notes, keep my parenthetical remarks, and show the complete post after our revisions.

[Full workflow, setup, and invocation rules](skills/igapyon-companion-musicpost-writer/SKILL.md).

### igapyon-companion-techpost-writer

**Status:** Experimental.

**When it helps**

You have an observation about AI coding, a development experiment, or a personal project and want to publish it in your own words. The workflow helps shape the thought through small edits while retaining the author's level of certainty and personal perspective.

**What you can achieve**

- Organize fragments, social posts, blog drafts, and development notes into a coherent reading order.
- Clarify wording and paragraph boundaries, keeping accepted expressions, parenthetical comments, and the distinction between observations and established facts.
- Apply requested changes and present the assembled current text, so you can judge the whole post as it develops.

**Example:** Use igapyon-companion-techpost-writer to turn these notes about an AI coding experiment into a short post, keeping the tentative parts tentative.

[Full workflow, setup, and invocation rules](skills/igapyon-companion-techpost-writer/SKILL.md).

### igapyon-diary-writer

**When it helps**

You want events, technical work, release activity, or personal observations recorded in igapyon's own diary. It connects the writing task to the diary's actual file format and processing conventions so the entry fits the existing site.

**What you can achieve**

- Create or revise a diary source entry such as `diary/YYYY/igYYMMDD.src.md` from supplied facts and notes.
- Apply the diary's date, section, keyword, and directive conventions, using the normal entry and year-index templates where useful.
- Check how source content relates to generated Markdown, indexes, keywords, and other igapyonv3 processing when an entry's published form needs investigation.

**Scope and prerequisites:** This workflow targets the `diary` repository. Mikuku-authored Note articles use their own article workflow and canonical repository.

**Example:** Use igapyon-diary-writer to record today's release work and what I learned as a diary entry that fits the existing site.

[Full workflow, setup, and invocation rules](skills/igapyon-diary-writer/SKILL.md).

### igapyon-ffmpeg-helper

**When it helps**

You have a copied ZOOM H4essential rehearsal recording and want to preserve a useful master while preparing something people can listen to or watch online. The skill supplies a repeatable sequence from source inspection to checked delivery files.

**What you can achieve**

- Select trim ranges, inspect audio properties, measure peaks, and apply simple gain adjustment while retaining the source sample rate and 32-bit float WAV master by default.
- Join selected recordings after trimming and adjustment, and create requested listening or sharing variants from the retained master.
- Combine the audio with a still image to produce a YouTube-ready video, then check duration, audio format, bitrate, and decoded true peak.

**Scope and prerequisites:** FFmpeg must be installed. The normal workflow produces the upload-ready file; YouTube Studio upload is performed manually.

**Example:** Use igapyon-ffmpeg-helper to cut the concert pieces from this rehearsal, retain adjusted WAV masters, and make a still-image video for YouTube.

[Full workflow, setup, and invocation rules](skills/igapyon-ffmpeg-helper/SKILL.md).

### igapyon-miku-jtd2md

Convert a local Ichitaro `.jtd` document to Markdown, with optional image extraction and a conversion report. The bundled CLI supports Node.js 22 or later or Java 8 or later.

[Full workflow, setup, and invocation rules](https://github.com/igapyon/miku-jtd2md-skills/blob/cc2fc287763f516f3b12fd3f09540bf8b97ed261/skills/igapyon-miku-jtd2md/SKILL.md).

### igapyon-miku-daybook

**When it helps**

You can start, continue, and resume work from dated activities alone. Keep actions set aside for later in lightweight todos, linked to their discovery. Use tasks to manage a job's progress and next actions, and topics to maintain knowledge, specifications, and adopted decisions. Tasks keep a short actionable conclusion and link to topic detail. Day-plans derive planned work from task and schedule records.

**What you can achieve**

- Record work episodes in activity files with daily letter suffixes starting at `aaa` and continuing past `zzz` to `aaaa`. Create and update tasks and schedules when needed, with priorities, planned periods, current conclusions, next actions, and links to supporting material.
- Capture separately deferred actions as todos without required priority or planned dates. List open items across months, complete them through activity-based work, or transfer them to a saved task while keeping the origin and handoff links.
- Use the project-root README's `activity_record_clock_times` and `detailed_activity_mode` settings to control activity clock times and the default recording mode. If these settings are absent, omit clock times and use Checkpoint Mode. The user can change mode with “activity記録して”, “コマンドを記録して”, or “再現できるようにして”, and return to Checkpoint Mode with “activityあまり記録しないで”.
- Activities capture conversation progress, todo/task/topic changes, and URL results, including access failures. Use past URL references as context while leaving uncertain relationships open.
- Refine same-day activities while preserving the sequence of work and decisions; preserve older accounts with dated supplements and corrections.
- At the start of a substantive topic during active use, consider existing daybook records as context and consult them as needed, keeping speculative connections unconfirmed.
- List and search activities by date and text. Use the previous-record links to read attempts, corrections, and decisions in order and resume the selected work. Consolidate knowledge directly into a topic when wanted, with links to its source activities.
- Keep topics outside the date hierarchy under root `topics/`, directly there or in useful subdirectories. Save without settling a category, use links for overlapping themes, and keep existing paths stable.
- Consolidate a particular job into a task when requested, keeping work state and next actions easy to find. Current conclusions and selected decision history are both valid strategies; when the intended strategy is unclear, confirm the choice before writing the task.
- Keep existing attachment paths stable. For new attachments, prefer a clearly related existing task; otherwise use the activity's identifier without creating a task just for storage. A later task links to those files at their saved paths.
- Resume from activity records for ordinary history and resumption. Use a legacy waypoint only when explicitly requested, and share an activity link and intended scope for a new handoff.
- Use a repository or directory as a daybook, and resume related project work from another path while keeping references one-way from daybook to project.
- Keep temporary work files in an ignored, date-scoped `workplace/YYYYMMDD/` tree, grouping skill-specific files below it; use an external temporary directory when the path is not ignored.
- Generate day-plan snapshots from task and schedule records; open todos remain separately available in work overviews. Explicitly check whether a supplied URL relates to an existing task.
- Show a complete provisional period containing the requested date as a clearly labelled work candidate, while keeping other provisional dates in review and Backlog separate.
- When asked to work on or resume a specific task, keep its observed progress, adopted approach, remaining work, and next actions current; activities retain the dated history.
- Keep date-planned work separate from a dedicated Backlog section; Backlog tasks can remain undated until they are scheduled.
- Bring named GitHub Issues into the documented intake workflow and prepare the bundled GitHub Actions notification workflow when requested.

**Scope and prerequisites:** Markdown records are the source of truth. The bundled `.mjs` tools need Node.js and the included skill files; they do not require `npm install` or `npm ci`. A clear daybook request or current repository handoff can direct use; a name mention or skill review alone does not initially start record operations. On activation, the skill resolves the roots and reads available README settings first. Without an operation it then waits for input; subsequent substantive discussion or a user-provided URL starts activity capture. Explicit no-recording and file restrictions take precedence. GitHub Issue intake requires the bundled miku-scm skill to be installed. Notification delivery requires setup in the target repository.

**Example:** Use igapyon-miku-daybook to record today's investigation in an activity and keep the separately needed configuration fix as a todo, linking to that activity.

[Full workflow, setup, and invocation rules](https://github.com/igapyon/miku-daybook-skills/blob/8b7c76e7d74b8a7bab27993584ce52e2f1c47254/skills/igapyon-miku-daybook/SKILL.md).

### igapyon-miku-soft-developer

**When it helps**

You want to create or maintain a miku-soft project and need its repository shape, product boundaries, and implementation approach to follow the shared design conventions. It connects a concept or requested repair to the relevant project workflow and starter assets.

**What you can achieve**

- Clarify the application concept and repository name, select a project type, and use the corresponding creation workflow.
- Guide Node.js CLI and web projects, Java/Maven conversion work, Maven-plugin or web separation, Agent Skills, and MCP servers.
- Inspect an existing project, carry out a bounded maintenance change, and use the relevant build and verification procedures.

**Scope and prerequisites:** Use the skill through an explicit miku-soft developer request. The selected project references define the concrete architecture and implementation rules.

**Example:** Use igapyon-miku-soft-developer to turn this conversion-tool idea into a miku-soft CLI project with the appropriate source and repository structure.

[Full workflow, setup, and invocation rules](skills/igapyon-miku-soft-developer/SKILL.md).

### igapyon-mikuku-agent

**When it helps**

You want to develop an article through a conversation with Mikuku, retaining the character's observations and expression while explaining a technical subject. The same skill can guide the text and visual material used to present that article.

**What you can achieve**

- Write and revise Note technical essays from supplied facts, experiences, and ideas, then check tone, expression density, or text characteristics when requested.
- Prepare whole-article or section graphic-recording material, use bundled character assets, and guide image generation and integration into the article.
- Render Markdown tables to PNG, and use the experimental PNG-to-SVG workflow for black-and-white linework with separately identified construction guides.

**Scope and prerequisites:** Activate the requested character or workflow explicitly. Image creation and rendering use the tools available in the execution environment.

**Example:** Use igapyon-mikuku-agent to turn this development experience into a Note essay, then prepare illustrations that explain the main ideas.

[Full workflow, setup, and invocation rules](skills/igapyon-mikuku-agent/SKILL.md).

### igapyon-note-writer

**Status:** Experimental.

**When it helps**

A Mikuku essay is being prepared or updated for Note, and its title, hashtags, canonical file, and public URL need to stay consistent. The skill handles the publishing information around the article so those details remain traceable as the draft changes.

**What you can achieve**

- Prepare Note front matter, title and hashtag proposals, draft/publication status, and confirmed URLs.
- Create or update the canonical Markdown in `mikuku-articles`, carrying relevant factual changes from another medium while preserving existing publishing data and the author's voice.
- Check paragraph flow and publication preparation, and route article illustrations or table images to the Mikuku visual workflows.

**Scope and prerequisites:** `igapyon-mikuku-agent` handles the article body and character voice. This skill provides Note-specific management and publishing preparation.

**Example:** Use igapyon-note-writer to prepare the metadata for this finished Mikuku essay and update its canonical file after I provide the published URL.

[Full workflow, setup, and invocation rules](skills/igapyon-note-writer/SKILL.md).

### igapyon-qiita-writer

**Status:** Experimental.

**When it helps**

You have code, a README, or development notes and want readers to grasp the tool's purpose, reproduce its usage, and understand its limits. The skill shapes that material for Qiita's technical-article context.

**What you can achieve**

- Produce an outline or full Japanese article with an appropriate title, tags, and Qiita front matter.
- Explain what the software achieves, how to use it, important commands and configuration, design decisions, and known limitations in a useful reading order.
- Use general article, CLI reference, and CLI/Maven-plugin patterns, drawing on the relevant canonical examples found through scoped search or the optional article index.

**Scope and prerequisites:** Note publishing metadata is handled by `igapyon-note-writer`. Supplementary use for a Note article requires an explicit request.

**Example:** Use igapyon-qiita-writer to turn this CLI README into an article that explains the problem it solves and lets readers reproduce the main workflow.

[Full workflow, setup, and invocation rules](skills/igapyon-qiita-writer/SKILL.md).

### igapyon-repo-conventions

**When it helps**

You want a repository to follow igapyon's established operating rules, with a clear place for scratch work and documentation of how the repository is maintained. It helps keep local outputs and repository configuration deliberate.

**What you can achieve**

- Select ignore rules for `.DS_Store`, local environment files, dependencies, generated outputs, and local Codex deployments while preserving shared examples, fixtures, and distribution files.
- Set up the documented `workplace/.gitkeep` arrangement for local scratch material.
- Maintain Java/Maven JVM settings and explain repository operation rules in the root README.
- Use contribution and attribution-document templates, or inspect direct child Git repositories for uncommitted work while excluding scratch and vendored directories.

**Example:** Use igapyon-repo-conventions to prepare this repository's ignore rules and local workspace, then document the operating conventions.

[Full workflow, setup, and invocation rules](skills/igapyon-repo-conventions/SKILL.md).

### igapyon-reviewer

**When it helps**

You want to know what could prevent a software or writing artifact from working well for its intended audience. The result is a prioritized report you can act on, with confirmed issues distinguished from uncertain concerns.

**What you can achieve**

- Review code, repositories, packages, Agent Skills, articles, documentation, social posts, and GitHub, UI, or CLI text.
- Apply the relevant review perspectives for the target's conventions, audience, and stage of work.
- Receive consolidated findings with severity, file/line references or other evidence, the practical impact, and targeted alternatives where useful.

**Scope and prerequisites:** This is a review workflow. Editing or implementation begins only when explicitly requested as a subsequent phase.

**Example:** Use igapyon-reviewer to identify what would confuse a first-time reader of this README and show the most important fixes first.

[Full workflow, setup, and invocation rules](skills/igapyon-reviewer/SKILL.md).

### igapyon-agent-skills-installer

Install or update all bundled skills, update installed skills only, or select skills by name. Use a GitHub Release or a local distribution ZIP. The destination must already contain at least one skill with a `SKILL.md` file in every mode.

[Installer instructions](skills/igapyon-agent-skills-installer/SKILL.md).

### igapyon-miku-bpmn

**When it helps**

You want to discover, define, assemble, or run processes based on
a miku-daybook activity and related tasks, or validate and refine a saved
process through use.

**What you can achieve**

- Identify reusable work from activity history and relevant tasks; distinguish
  recorded actions from plans and mark inferences.
- Define processes with task instructions and BPMN structure; run saved
  processes or compose a parent Process that calls selected processes in order.
- Define split-v1 processes in adjacent BPMN and Markdown files with a Mermaid diagram generated from BPMN; run them through the bundled Node.js CLI. Continue supported sequential markdown-v2 flows using the CLI.
- Prepare work for later process discovery by recording meaningful action
  groups in Detailed Activity Mode.
- Guide human User Tasks one operation at a time or as a group, check reports,
  and resume at the first incomplete operation.
- Compare recorded runs with a saved definition and refine the process from
  evidence.
- Turn an observed problem with an Agent Skill or app into a clear improvement
  request for its development team, with an optional send-and-confirm flow.
- Follow the target project's temporary-file rules when process runs need scratch files.

**Scope and prerequisites:** igapyon-miku-daybook activities support process discovery. The bundled Node.js CLI runs split-v1 and supported markdown-v2 definitions; local Service Task handlers require explicit trust and `--allow-handlers`.

**Example:** Use miku-bpmn to discover a reusable process from selected
activities, show its evidence, then run a parent Process and record its human
handoffs and result. Or use it to prepare an improvement request from a problem
you encountered while using an Agent Skill or app.

[Full workflow, setup, and invocation rules](https://github.com/igapyon/miku-bpmn-skills/blob/499a31dc0afa7296e95aa132ebd23d3636add3b6/skills/igapyon-miku-bpmn/SKILL.md).

### igapyon-miku-ai-assistant-builder

**When it helps**

You have documents, notes, source text, and structured data that you want to use as an assistant's knowledge. This beta workflow prepares a deliberate set of input files and instructions, and leaves a repeatable job for future content updates.

**What you can achieve**

- Inventory a selected folder, identify text-bundle and JSON/JSONL conversion candidates, and make room for manually supplied material.
- Review JSON-to-XLSX mappings, bundle supported text, and prepare the Markdown or DOCX knowledge files appropriate to the selected service.
- Generate a conversion job, an upload folder, assistant input-field Markdown, and preparation/execution records. Reuse the job when the content changes but the agreed configuration stays fixed.

**Scope and prerequisites:** Targets Microsoft 365 Copilot Agent Builder or Google Gemini Gem Classic. The user reviews and uploads the files with a compatible account. Node.js 22+ is required; the optional Java backend also requires Java 17+.

**Example:** Use miku-ai-assistant-builder to prepare these project documents and JSON records as knowledge for a Gemini Gem, with a job I can rerun next month.

[Full workflow, setup, and invocation rules](https://github.com/igapyon/miku-ai-assistant-builder-skills/blob/cf1f0bbe42ca9ea8af9a1c6f09c2956a85224b80/skills/igapyon-miku-ai-assistant-builder/SKILL.md).

### igapyon-miku-indexgen

**When it helps**

A directory needs a structured inventory for browsing or for a tool that consumes file metadata. The skill creates the catalog from the actual files, allowing it to be regenerated after additions, moves, or edits.

**What you can achieve**

- Create or refresh `index.json` for a selected directory using the supported scan options.
- Produce optional `index.md` for human browsing, with file paths, metadata, and summaries where the generator supplies them.
- Regenerate an existing adopted index through the product runtime, keeping the inventory aligned with the directory rather than manually editing generated entries.

**Scope and prerequisites:** Adoption is optional. Generated title-like summaries should be checked against the original document when choosing material.

**Example:** Use miku-indexgen to create JSON and Markdown catalogs of this documentation directory so people and tools can locate its files.

[Full workflow, setup, and invocation rules](https://github.com/igapyon/miku-indexgen-skills/blob/cc6578a2aea71aea71955398231e249a96561e29/skills/igapyon-miku-indexgen/SKILL.md).

### igapyon-miku-json2xlsx

**When it helps**

You have JSON or JSONL that is awkward to review as raw text and want to inspect it in sheets and columns. The beta workflow first exposes the structure and assumptions, then creates a workbook using the chosen mapping.

**What you can achieve**

- Inspect paths, types, arrays, missing/null values, and bounded samples before deciding how the workbook should represent the data.
- Use automatic mapping for a file input, or review an explicit mapping to control columns and child sheets. Automatic mapping keeps arrays in JSON columns.
- Receive an XLSX with an English `README` data dictionary and the mapped sheets, plus diagnostics and an optional saved automatic mapping for reuse.

**Scope and prerequisites:** The output target and material assumptions are reviewed before writing; replacement of an existing workbook requires explicit authorization.

**Example:** Use miku-json2xlsx to turn these order records into an Excel workbook, with orders on one sheet and explicitly mapped line items on a child sheet.

[Full workflow, setup, and invocation rules](https://github.com/igapyon/miku-json2xlsx-skills/blob/aab690d54a55022a7366b5325b103a5832d85a99/skills/igapyon-miku-json2xlsx/SKILL.md).

### igapyon-miku-md2formats

**When it helps**

You want to turn Markdown into a requested deliverable: a portable HTML file,
an editable Word document, an Excel workbook, or a PowerPoint presentation.

**What you can achieve**

- Convert Markdown to HTML, DOCX, XLSX, or PPTX with the
  corresponding miku-soft CLI.
- Create HTML through the bundled Node.js `miku-md2html` or Java
  `miku-md2html-java` CLI; choose either backend for DOCX, XLSX, and PPTX.
- Select the initial HTML theme and embed supported local raster images when
  needed, and receive the converter's diagnostics and output path.
- Keep conversion local and produce only the requested output format.

**Scope and prerequisites:** Node.js 22+ is required for Node.js CLIs; Java 8+
is required for Java CLIs. All four formats have both backends, and CLI options
may differ. The skill asks for a target format when it is unclear.

**Example:** Use miku-md2formats to convert this Markdown guide to DOCX, keeping
the source file and using a requested output path.

[Full workflow, setup, and invocation rules](https://github.com/igapyon/miku-md2formats-skills/blob/ebab6f5a6c9fdd351e05e82d66df041b608b3b41/skills/igapyon-miku-md2formats/SKILL.md).

### igapyon-miku-ms-office

**When it helps**

Information you want to analyze is inside Office files. This skill gives the agent a readable Markdown representation that can be searched, compared, summarized, or reused alongside other text. It can reduce the need to manually copy document, table, or slide text into a conversation.

**What you can achieve**

- Extract text from Word documents, Excel workbooks, and PowerPoint presentations into Markdown using the corresponding miku-soft converter.
- Use the extracted Markdown as the input to the agent's next task: explain a specification, review tabular text, compare terminology across documents, or prepare a summary from slide content.
- Create experimental DOCX, XLSX, or PPTX outputs from Markdown when you specify the target format, allowing text prepared with the agent to become an Office deliverable.
- Select the appropriate bundled Node.js or Java converter and preserve its diagnostics. The conversion step runs locally without LLM/API calls.

| Starting material | File you receive | What it enables |
| --- | --- | --- |
| A Word specification (`.docx`) | Markdown (`.md`) | Ask the agent to explain requirements, compare passages, or turn the extracted text into another document. |
| An Excel workbook (`.xlsx`) | Markdown (`.md`) | Inspect the extracted sheets and tables as text that the agent can read and discuss. |
| A PowerPoint presentation (`.pptx`) | Markdown (`.md`) | Review slide text, compare messages across presentations, or draft a briefing from the extracted material. |
| Markdown you prepared | Experimental `.docx`, `.xlsx`, or `.pptx` | Share a basic Office-format deliverable, subject to the selected converter's content support. |

**Scope and prerequisites:** Extraction is text-focused. Layout, charts, images, and other visual content have converter-specific limits, and round-trip fidelity is not guaranteed. Summarization and analysis are subsequent agent tasks; the converter produces the text representation.

**Example:** Use miku-ms-office to extract this Word specification and PowerPoint briefing to Markdown, then use the extracted text to compare their terminology and draft a summary.

[Full workflow, setup, and invocation rules](https://github.com/igapyon/miku-ms-office-skills/blob/1b2dbd8ea7e7d7681664a0f12a954b61d8130e17/skills/igapyon-miku-ms-office/SKILL.md).

### igapyon-miku-project

**When it helps**

You want a planning conversation to result in a usable project plan: phases and tasks, their relationships, and a schedule that can be reviewed and shared. The skill works with miku-project's structured plan so different reports can come from the same state instead of being maintained as separate plans.

**What you can achieve**

- Develop a work breakdown structure (WBS) from goals or deliverables, organize phases and tasks, and record the dependencies needed to discuss the order of work.
- Revise an existing plan through targeted changes: split a large task, adjust the schedule, or change dependencies. Validate changes against the current state and compare the before/after plan.
- Create reports that make the plan useful to other people, including an Excel WBS/Gantt, schedule images, readable Markdown, or a complete report bundle.
- Import or export MS Project XML, structural XLSX, and workbook JSON when exchanging or continuing a plan. The editable structural workbook and the presentation-oriented Excel WBS report have distinct roles.

| What you need | What you can produce |
| --- | --- |
| A plan to review or share in Excel | A WBS XLSX report, including the documented Excel Gantt workflow. |
| A schedule image for discussion | Daily or weekly SVG reports, or monthly-calendar SVG entries. |
| A plan to include in repository documentation | WBS Markdown or Mermaid Gantt text. |
| A set of presentation/report files | A report-bundle ZIP generated from the current plan. |
| Data for another edit or compatible tool | Structural workbook XLSX, workbook JSON, or MS Project XML through supported import/export operations. |

**Scope and prerequisites:** The skill helps structure, edit, exchange, and present the plan. The user reviews its business validity and practical feasibility; browser-side visual review remains useful. Available operations follow the selected runtime/backend.

**Example:** Use miku-project to plan a small website release, break it into design, implementation, and testing tasks with dependencies, then produce an Excel Gantt and a weekly SVG for our planning discussion.

[Full workflow, setup, and invocation rules](https://github.com/igapyon/miku-project-skills/blob/7a855f3695d1f8143db6e8ce6fe0c50362d98566/skills/igapyon-miku-project/SKILL.md).

### igapyon-miku-prompt-lint

**When it helps**

A prompt, Agent Skill, or repository instruction set seems ambiguous, overbroad, or hard to follow. This workflow reviews the supplied material for concrete contract and context problems and gives you evidence-based changes to consider.

**What you can achieve**

- Assess the prompt, surrounding context, Agent Skill, and supplied repository/harness material at the levels actually present.
- Report documented checkpoint and anti-pattern findings with rule identifiers, evidence, practical impact, and suggested corrections.
- Follow up with focused rewrite guidance or an appropriate prompt skeleton when requested, while leaving unknown requirements visible.

**Scope and prerequisites:** Invoke with `igapyon-miku-prompt-lint` or `miku-prompt-lint`. A `$` mention must match the complete name or registered alias. Missing prerequisites are reported as unassessed rather than inferred.

**Example:** Use miku-prompt-lint to check why this skill activates for unrelated requests and identify the instructions that need tightening.

[Full workflow, setup, and invocation rules](https://github.com/igapyon/miku-prompt-lint-skills/blob/de4dd1747c567b5705dcfa8ea7fb75fe7c0800c3/skills/igapyon-miku-prompt-lint/SKILL.md).

### igapyon-miku-skill-optimizer

**When it helps**

You explicitly request an inspection, optimization, restructuring or compaction of a specific Agent Skill.

**What you can achieve**

- Inspect a Skill's structure, retrieval, execution, security and cost, then report evidence and improvement opportunities.
- When edits are requested, preserve required behavior and authority boundaries and verify changes against an appropriate baseline.

**Scope and prerequisites:** Inspection is read-only; changes require an edit request. Runtime comparisons use the models specified by the Skill when available.

**Example:** Inspect this Agent Skill for retrieval and execution problems, then propose a focused improvement.

[Full workflow, setup, and invocation rules](https://github.com/igapyon/miku-skill-optimizer-skills/blob/67efcf25eac3b387a0335293622b2a91d0ecf7d2/skills/igapyon-miku-skill-optimizer/SKILL.md).

### igapyon-miku-rdb-select

**When it helps**

You need to answer a database question with a focused relational query and report whether the result is complete, partial, or unknown.

**What you can achieve**

- Draft a focused query, run an explicitly authorized investigation, or interpret saved artifacts without rerunning a query implicitly.
- Use typed bind parameters through the versioned Java CLI with local connection settings and a separately supplied JDBC driver.
- Check query identity and completion status before interpreting rows, and request physical source-column metadata only when useful.

**Scope and prerequisites:** Invoke the Skill explicitly. Skill v0.4.6 bundles miku-rdb-select-java CLI v0.4.6. Java, a JDBC driver, and local connection settings are required. The upstream H2 integration suite passed with Java 17; Oracle has not been verified against a live database. Physical source-column metadata is opt-in. The CLI does not enforce SELECT-only SQL, so use a dedicated read-only account restricted to the approved data.

**Example:** Use miku-rdb-select to retrieve up to ten orders for customer 42 and explain what the limited result does and does not establish.

[Full workflow, setup, and invocation rules](https://github.com/igapyon/miku-rdb-select-skills/blob/beeac61309826695b9bfa894c22122a62db4c12f/skills/igapyon-miku-rdb-select/SKILL.md).

### igapyon-miku-repo-bundle

**When it helps**

You want to hand a repository's relevant material to an AI workflow or another reader as a coherent set. This experimental assembler organizes the selected source and documentation together with metadata describing what was included.

**What you can achieve**

- Collect repository metadata, source text, repository documents, and selected external documentation in a documented reference-folder layout.
- Create source/documentation text bundles, a manifest, artifact notes, and checksums, with explicitly selected JAR sidecars or optional class indexes where supported.
- Receive a reference folder and diagnostics that make its scope and artifact provenance inspectable.

**Scope and prerequisites:** The assembler uses existing selected material. Building a repository and uploading the result to an AI service are separate operations.

**Example:** Use miku-repo-bundle to package this Java project's source, design notes, and selected existing JAR as a reference folder for a separate review.

[Full workflow, setup, and invocation rules](https://github.com/igapyon/miku-repo-bundle-skills/blob/f2bf8522f8ec87ff261bbe4d0ebf1d6a790c9089/skills/igapyon-miku-repo-bundle/SKILL.md).

### igapyon-miku-repo-scale

**Status:** Experimental. The pinned upstream package still lists hosted OS/Node
verification and its final release review as pending.

**When it helps**

You want a measured view of a Git repository's size and composition, including
its implementation, tests, generated files, documentation, Agent instructions,
and structured definitions.

**What you can achieve**

- Measure tracked files by file count, bytes, and physical lines, then inspect
  role, category, extension, and language breakdowns.
- Review code/comment line metrics where supported, with coverage and
  diagnostics that distinguish partial or unavailable measurements from zero.
- Include untracked or ignored paths as metadata only when requested.
- Save requested JSON reports only to an agreed destination outside Git administrative data.

**Scope and prerequisites:** Requires Node.js 22+ and Git. The installed skill
uses its pinned local CLI runtime and does not require `npm install`. Invoke it
explicitly by the product or skill name.

**Example:** Use miku-repo-scale to measure this repository's source footprint,
show tests and generated files separately, and explain any coverage gaps.

[Full workflow, setup, and invocation rules](https://github.com/igapyon/miku-repo-scale-skills/blob/dc369d2c512b433cc6062b6bf9dcedeb92af21c0/skills/igapyon-miku-repo-scale/SKILL.md).

### igapyon-miku-review

**When it helps**

You need an evidence-based review of articles, notices, guides, code changes, specifications, tests, prompts, process definitions, or Agent Skills. Findings may call a design or requirement premise into question.

**What you can achieve**

- Check a target against its stated criteria and connect findings to observed evidence, impact, and unresolved assumptions.
- Review writing by tracing reader outcomes and the role of the text; review prompts and Agent Skills by checking inputs, outputs, failure handling, activation rules, and operating scope.
- Revisit implementation, writing, design, or requirements when a finding cannot be resolved at the current level.
- Compare alternatives against the same goals and quality scenarios, while making user decisions explicit.

**Scope and prerequisites:** The Skill returns review findings and decision material. It edits the reviewed target only when you explicitly request that work.

**Example:** Use miku-review to review a guide and an Agent Skill against their intended readers and operating rules, then trace important findings to evidence.

[Full workflow, setup, and invocation rules](https://github.com/igapyon/miku-review-skills/blob/ae238c403b72b86de9803b5614d74a841facd354/skills/igapyon-miku-review/SKILL.md).

### igapyon-miku-scm

**When it helps**

You explicitly request a miku-soft Git or GitHub workflow, such as syncing a
work branch, committing changes, drafting PR, Issue, Release, or About text,
handling an approved Issue operation, or auditing a version, tag, or Release.

**What you can achieve**

- Pull shared work or prepare a verified push using fixed runners and recovery records; sync push commits staged changes and preserves unstaged and untracked work, then creates or verifies a Draft PR.
- Commit ordinary repository changes.
- Draft PR, Issue, Release, and About text from reviewed evidence.
- Prepare approved Issue operations and version/tag/Release audits.
- Recover work from frozen `*-done` and `rescue/done/*` branches using the documented recovery flow.
- Include the canonical worktree root and active daybook root (or mark it unresolved) in local-repository workflow results; keep local paths out of public GitHub text.

**Scope and prerequisites:** Node.js 22+ and Git are required. Sync pull requires
Git 2.45+. GitHub CLI is used only by workflows that require it. After a
successful sync push, the workflow creates or verifies a Draft PR. Humans
review and merge it; tag changes and Release publication also remain human
steps.

**Example:** Use miku-scm to commit the reviewed changes in this repository
and prepare the corresponding PR draft.

The `miku-scm draft recommit push` workflow is also part of this skill.

[Full workflow, setup, and invocation rules](https://github.com/igapyon/miku-scm-skills/blob/367a3eff3554f2942fe4046128949c5eca73f528/skills/igapyon-miku-scm/SKILL.md).

### igapyon-miku-score

**When it helps**

You want to exchange a score with another tool or an AI workflow and then inspect what the conversion produced. MusicXML is the canonical score source, while ABC is the current full-score text format for AI exchange.

**What you can achieve**

- Run documented routes including ABC/MusicXML exchange, ABC-to-MIDI, MIDI-to-MusicXML, and supported MuseScore conversions.
- Produce an SVG score preview through the supported render path, helping you inspect the result rather than relying only on raw notation text.
- Prepare ABC-based AI handoff and report warnings, preservation limits, and conversion loss. Distinguish experimental MEI/LilyPond routes and partial ABC coverage from established operations.

**Scope and prerequisites:** Format coverage follows the bundled specification. It is a conversion/rendering workflow with diagnostics rather than a complete score-engraving editor.

**Example:** Use miku-score to prepare this MusicXML score as ABC for an AI revision, then convert the revised text back and render an SVG for inspection.

[Full workflow, setup, and invocation rules](https://github.com/igapyon/miku-score-skills/blob/f40727cb87df3123ea26e055fe616d421860d423/skills/igapyon-miku-score/SKILL.md).

### igapyon-miku-text-bundle

**When it helps**

You want to pass a collection of files to an AI conversation or knowledge workflow without copying each file individually. The runtime collects and divides the selected text into the documented output parts and their navigation material.

**What you can achieve**

- Create handoff prompt/content/index artifacts, or choose knowledge-source mode for neutral knowledge parts and a separate management index.
- Control part size, input-file limits, directory and extension exclusions, and UTF-8 or Shift_JIS input handling through supported options.
- Receive the generated Markdown parts and a report of skipped files and diagnostics, using the bundled Java runtime or documented Node.js fallback.

**Example:** Use miku-text-bundle to prepare this documentation folder as neutral knowledge-source parts with a chosen character limit.

[Full workflow, setup, and invocation rules](https://github.com/igapyon/miku-text-bundle-skills/blob/4fbe80c649f084fd6dbff1ca0944adda6892cbe7/skills/igapyon-miku-text-bundle/SKILL.md).

### igapyon-miku-text-file-ops

**Status:** Experimental.

**When it helps**

A file uses Windows-31J or another non-UTF-8 encoding, a repository mixes encodings, or ordinary text tools produce decode errors or mojibake. The skill uses the product's explicit encoding and update rules for precise local work.

**What you can achieve**

- Search and read text under a selected project root through structured requests to the bundled standalone CLI.
- Create, update, or delete files according to the runtime's path, patch, and revision semantics.
- Apply the documented encoding, BOM, and newline policy, including explicit conversion when requested, and report decoding or unsupported-operation diagnostics.

**Scope and prerequisites:** The pinned runtime requires Node.js 22 or newer. Use its launcher and encoding policy for the exact supported operations.

**Example:** Use miku-text-file-ops to find a configuration value in these Windows-31J files and update it while preserving the repository's encoding and line endings.

[Full workflow, setup, and invocation rules](https://github.com/igapyon/miku-text-file-ops-skills/blob/cd270f0736c9a7b5760a6a2b28942e6ddb1c5692/skills/igapyon-miku-text-file-ops/SKILL.md).

### igapyon-miku-toolbox

**When it helps**

You explicitly ask to use miku-toolbox for a local utility such as password generation. The skill does not take over a generic password request when the product is not named.

**What you can achieve**

- Generate one password using the fixed character sets and generation rules, with the documented defaults or requested length and excluded character types.
- Continue with the most recent successful conditions in the current conversation, including requests for another password.
- Run the bundled local helper with Node.js 22 or later.

**Scope and prerequisites:** The current utility is password generation. Invoke the product or skill by name; the bundled helper requires Node.js 22 or later.

**Example:** Use miku-toolbox to generate a 16-character password without symbols.

[Full workflow, setup, and invocation rules](https://github.com/igapyon/miku-toolbox-skills/blob/ecc03c3dec6019845535140d3b920ade9909d7c2/skills/igapyon-miku-toolbox/SKILL.md).

## Provenance And Licenses

External skill sources are pinned by full commit SHA in [pom.xml](pom.xml).
Their detailed workflow links above point to those upstream revisions. Each
release bundle includes `EXTERNAL_SKILLS.lock` so its external contents can be
identified independently of later upstream changes.

The root [LICENSE](LICENSE) covers this distribution. Preserve license and
attribution files included within individual skills.

## Development And Repository Operations

See [DEVELOPMENT.md](DEVELOPMENT.md) (Japanese) for repository layout, version
alignment, tests and builds, release packaging, upstream updates, local skill
synchronization, canonical article storage, and daybook record conventions.
The [reference discovery policy](docs/policies/reference-discovery.md) explains
how skill references and optional indexes are maintained.

For repository maintenance, follow that developer guide and read the existing
`GOAL.md`, `TODO.md`, `DECISIONS.md`, and `HANDOFF.md` before resuming work.
