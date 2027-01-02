---
purpose: ai-agent-decisions
read_when:
  - before_starting_work
  - when_making_decision
  - when_looping_or_repeating_work
update_when:
  - important_decision_is_made
  - option_is_rejected
  - work_is_deferred
---

# Decisions

This file records important decisions for the AI agent.
Read this before making or revisiting decisions, especially when the work seems to loop.

## 2027-01-03: Remove The Last Internal index.json And Its Generator

Decision:
Remove the `igapyon-qiita-writer` index, the bundled miku-indexgen JARs, the
build step that regenerated the index, and its drift check. This supersedes the
2026-10-14 decision to retain the index.

Reason:
The index was an optional aid for choosing among articles. File names and
content search cover that use, while one index required a generator, a Java
step, and dedicated checks.

Impact:
No internal skill adopts an index. The policy tests and archive checker still
reject undeclared indexes. The `igapyon-miku-indexgen` skill remains bundled.

## 2027-01-03: Require GitHub Authentication For The Update Collector

Decision:
`scripts/check-bundled-updates.mjs` uses `GH_TOKEN`, `GITHUB_TOKEN`, or the `gh`
login, and stops with a request to run `gh auth login` when none is available.
This supersedes the anonymous-only access in the original collector plan.

Reason:
Anonymous requests are limited to 60 per hour. Repeated checks reached that
limit and returned partial results, which stops the bundled update workflow.

## 2026-12-19: Bundle miku-rdb-select From Its Upstream Source

Decision:
Include `igapyon-miku-rdb-select` in the release bundle from the canonical
`miku-rdb-select-skills` repository. Pin the source to full commit SHA
`1a01b4239a3537e4da1bd65c4bb9db17bfeb67cb`, which is both the `devel` HEAD and the
`v0.2.4` tag at the time of this decision. Keep its source and maintenance
in the upstream repository.

Reason:
The user requested the separately maintained Skill as an external bundled
skill. A full commit pin makes the selected source reviewable and reproducible.

Impact:
Add the repository, SHA, and Skill name to `pom.xml` and
`config/skill-index-policy.json`. The source Skill has no `index.json`, so the bundle
omits that optional inventory and keeps its direct references. The pinned
Skill also supplies its versioned Java CLI runtime and examples.
Update the source and release catalogs to 30 Skills: 12 internal and 18
external. This prepares source packaging only; it does not authorize a version
increment, commit, push, tag, or Release publication.

## 2026-12-19: Update miku-rdb-select to v0.4.2

Decision:
Advance the pin for igapyon-miku-rdb-select to the devel HEAD
9ec857b6ad8272c293c2f7f7169a3fdaca33af25. The latest upstream Release is
v0.4.2, and this revision bundles miku-rdb-select-java CLI v0.4.2.

Reason:
The complete external update check found one changed pin among 18 Skills:
the RDB Select repository was four commits ahead. Its Skill definition,
supporting references, examples, and versioned runtime changed; the upstream
README reports H2 integration verification with Java 17. The checker found no
invalid distributed materials. Oracle remains unverified against a live
database.

Impact:
The pom.xml, index policy, and both user-facing catalogs now pin this
revision and describe Skill/CLI v0.4.2. mvn -f pom.xml package generated
target/igapyon-agent-skills-1.20261211.1.zip; the release archive checker
accepted 12 internal and 18 external Skills. The pinned source, staging, and
ZIP Skill trees matched. No version bump, commit, push, tag, or Release was
performed.

## 2026-12-06: Bundle miku-review From Its Upstream Source

Decision:
Include `igapyon-miku-review` in the release bundle from the canonical
`miku-review-skills` repository. Pin the source to the full commit SHA
`bb8016c09a7a0cc0812de4245154350fd11dc7df`, which is both the `devel` HEAD and the `v0.1.0` tag at the time
of this decision. Keep its source and maintenance in the upstream repository.

Reason:
The user requested the Skill as an external bundled skill. A full commit pin
makes the selected source reviewable and reproducible.

Impact:
Add the repository, SHA, and Skill name to `pom.xml` and
`config/skill-index-policy.json`. The source Skill has no `index.json`, so the
bundle omits that optional inventory and keeps its direct reference links.
Update the release and source catalogs to 29 Skills, including 17 external
Skills. This change prepares source packaging only; it does not authorize
a version increment, commit, push, tag, or Release publication.

## 2026-11-17: Place Daybook Record Types At The Repository Root

決定:
daybookの次の標準配置は、記録種別をルートに置きます。
activities・tasks・todosは`YYYY/YYYYMM/YYYYMMDD/`、schedules・day-plansは
`YYYY/YYYYMM/`まで分割します。attachmentsは月の下に関連記録の識別子を置き、
topics・waypointsは既存のルート配置を維持します。

taskとtodoの日別ディレクトリは作成日で固定し、IDの月単位採番を維持します。
新規activityの接尾辞は引き続き`aaa`から開始します。

移行時に作成日不明の既存taskは、利用者の追加指定により開始日を配置日に代用します。
移行後も既存IDと保存先を維持し、日付の意味と採用根拠は詳細仕様へ記録します。

理由:
ヘビーユースで増える活動記録の粒度を保ちながら、一つのディレクトリに集中する
ファイルを分散させ、記録種別から検索・閲覧する入口を明確にするためです。
利用者との検討により、本日この仕様で確定しました。

詳細と実装対象は[記録ディレクトリ仕様](docs/plans/daybook-record-layout.md)に保持します。
仕様は確定済みで、CLI・運用用SKILL/referencesへの実装と実daybookの移行は未着手です。

## 2026-11-13: Prefer Daybook For Work State When Used Together

決定:
daybookで管理する作業は、daybookを作業状態の正本とする。

- taskに目的・完了条件・最新の状態・次の行動を保持する。
- activityに未具体化の案や作業の経緯・試行・観察・判断理由を保持する。
- 再開点が必要なときにWaypointを使い、関連するtask・activityへ直接進む。
- スキルの通常手順と例はdaybookの記録でほぼ完結させ、daybookルートの
  `GOAL.md`・`TODO.md`・`HANDOFF.md`を記録先や再開入口として案内しない。
- 他の文書やワークフローとの併用は、利用者の意図する責務分担と正本指定に従う。
  同じ作業状態を複数箇所で維持することを既定動作にしない。

リポジトリ全体で共有すべき設計判断・運用規約は、引き続きそのリポジトリの
`DECISIONS.md`や関連文書に保持する。

理由:
2026-11-13、利用者が実際の使用について「責務が重複してよくわからなかった」と報告した。
daybookのtask・activity・Waypointと、ルートのTODO・HANDOFF・GOALなどが持つ
役割の重なりに迷ったことが、この仕様変更の発端である。記録先や再開入口を選ぶたびに
別系統の状態ファイルとの役割分担を考える負担を減らすため、daybookの標準手順を
自身の記録でほぼ完結する構成にした。

daybookを使わない運用では、TODOやHANDOFFは重要な役割を持つ。併用方法についても
利用者の意図に柔軟に従う。そのため、スキル自身がこれらのファイルを通常の記録先・
再開入口として案内する記述を極力減らし、利用者が選んだ責務分担を尊重する仕様とした。

今後の保守でも、この実利用での迷いを判断の根拠にする。標準手順へ別の記録先や入口を
加える際は、既存のdaybook記録と責務が重複しないか、利用者が意図する組み合わせかを
確認する。

反映範囲:
この方針をdaybookスキルの`SKILL.md`・`references/operations.md`・
`references/waypoints.md`へ反映した。既存データの移行は別の依頼として扱う。
daybookを使わない場合の状態ファイルの役割は、この決定の適用範囲に含めない。
作業リポジトリとの参照方向は別の論点とし、今回の標準手順の整理とは分けて扱う。

## 2026-11-13: Bundle miku-scm From Its Upstream Source

理由:
利用者が配布ZIPへの同梱を明示的に依頼した。移行後も正本・個別テスト・CIを
上流の `miku-scm-skills` に置き、利用者が必要とする `igapyon-miku-scm` のみ、
確認済みの v0.8.3 commit `fe551dc33293a53df4e2b929a108f36d1c8b2be1` で取り込む。
`igapyon-github-writer` は引き続き別配布とする。

影響:
`pom.xml` と `config/skill-index-policy.json` に同じ完全SHAを固定し、
version・README・INSTALL・daybook Issue intake案内・release lockを揃える。
同梱は上流での保守責任を移さず、tag・Release公開を意味しない。
以前の「両スキルを同梱しない」という決定は、GitHub Writerの個別配布については維持し、
miku-scmの配布方法についてのみ本決定で更新する。

## 2026-11-13: Move miku-scm and GitHub Writer into Their Own Repository

The canonical source, tests, contracts, and CI for `igapyon-miku-scm` and
`igapyon-github-writer` live in [miku-scm-skills](https://github.com/igapyon/miku-scm-skills).
Its v0.8.1 Release ZIP and checksum were verified; the migration PR's required
gate and platform jobs passed. This repository no longer maintains or bundles
those two Skills. The daybook's GitHub Issue intake remains supported and
requires miku-scm to be installed separately. Existing releases and history in
this repository remain unchanged.

## 2026-10-22: Set Java 8 As The Compatibility Floor And Test The Newest LTS

理由:
Java 8 remains a practical compatibility target, and distributions such as
Eclipse Temurin continue to publish Java 8 updates. Support duration is
distribution-specific, so a Java version number alone does not establish a
universal support commitment.

影響:
Use Java 8 as the default minimum runtime for miku Java CLI products. Verify
packaged behavior on Java 8 and the newest LTS of the declared distribution;
include both in an existing CI matrix and add intermediate maintained LTS
lines when justified. Choose and document the build JDK separately from the
product runtime. As of 2026-10-22, Java 25 is the newest LTS and Oracle lists
Java 29 as the next planned LTS for September 2027. Eclipse Temurin lists Java
8 availability through at least December 2030. Recheck the selected
distribution's roadmap when refreshing the newest-LTS value.

根拠:
[Oracle Java SE Support Roadmap](https://www.oracle.com/java/technologies/java-se-support-roadmap.html)
and [Eclipse Temurin Support](https://adoptium.net/support/).

## 2026-07-31: Separate Practice, Target State, And External Constraint

理由:
A repository pattern can be common without being a good universal rule, and a
sound target architecture can be uncommon because migration is incomplete.
Time-sensitive external facts such as supported Node.js versions or MCP
protocol behavior are a third kind of evidence and should not be inferred from
local repository prevalence.

影響:
The audit records implementation fit, design rationale/testability, and
external primary-source currency separately. Rules describing normal or common
practice need repository evidence. Desired future defaults are labeled
target-state guidance. Time-sensitive claims require dated primary-source
verification. A single implementation, especially the sole local MCP server,
is evidence for feasibility and concrete behavior but not ecosystem prevalence.

## 2026-07-31: Normalize GitHub Actions By Contract Profile

理由:
The initial read-only scan found 57 direct workflow files across 47 sibling
repositories, but 54 exact file contents. Exact-text uniformity would erase
real differences among Node CLI, Web asset, Java runtime, Maven plugin, Agent
Skill, MCP, and library products, while a line-by-line comparison would also
overstate harmless differences in product names and artifact paths. What must
be consistent is the release and verification contract: event, source ref,
version, artifact, permissions, checks, and publication target.

影響:
Do not select or roll out a shared workflow solely from filename or textual
similarity. First inventory and cluster workflows by normalized structure and
contract fingerprint. Classify differences as intended profile, repository
parameter, supported option, drift, conflict, missing control, exception, or
insufficient evidence. Then define a small versioned profile set, shared
invariants, an exception registry, and a prioritized migration backlog. The
choice among copied templates, reusable workflows, local wrappers, or generated
YAML remains open until the clustering evidence is available. Sibling workflow
changes remain a separate authorized SCM phase.

For Node-backed profiles, record the product minimum, CI build/test matrix,
release-build runtime, released-artifact smoke runtime, and each JavaScript
Action's internal runtime separately. Node.js 20 occurrences are migration
inventory rather than evidence for the maintained target. The approved
compatibility rule is to use the oldest upstream-maintained LTS as the product
floor and verify that floor plus the newest LTS; include maintained LTS lines
between them when practical. The 2026-10-22 starter snapshot is Node.js 22 as
the floor and Node.js 24 as the newest LTS / Release build host. Refresh those
values against the official release schedule. A Node 24-aware Action major
does not by itself make the product Node 24-only.

Release files are normalized by artifact role and lifecycle, not merely by file
extension. A CLI module, standalone runtime, curated sources archive, Java
sources jar, npm pack tarball, Skill installation zip, and Web asset set have
different consumer contracts. Candidate shared controls are a clean staging
directory, final versioned names, exact expected-file checks, behavior/content
smoke, checksums calculated from the final staged bytes, and a bounded upload
selector. The choice between per-file `.sha256`, aggregate `SHA256SUMS`, and an
optional release manifest remains a product-policy gate. A digest is an
integrity value and must not be described as proof of publisher authenticity.

Release asset filenames are public API and user-interface text. The audit must
evaluate their appearance as a sorted Release-page set, not only whether each
path exists. The leading candidate for custom miku assets is
`<release-family>[-<role>][-<platform>-<arch>]-<release-version>.<ext>`, using
lowercase kebab-case and a controlled role vocabulary. This is not yet approval
to rename files: existing Web downloaders, Agent Skill resolvers, documentation,
and published links consume role-before-version names. Ecosystem-generated npm
and Maven names may remain explicit profile exceptions when that is clearer to
their users.

## 2026-07-31: Separate Immediate Contract Corrections From Estate Policy Gates

理由:
Wave B established that some workflow defects are independent of the future
normalization policy, while others cannot safely be changed until public
compatibility and Release-interface decisions are made. Treating both groups as
one bulk cleanup would either delay a source-identity correction unnecessarily
or make a public filename/runtime change without a consumer plan.

影響:
Record source/tag/ref identity conflicts such as the manual checkout path in
`miku-indexgen-java` as P0 correction candidates with local acceptance
fixtures. Keep the candidate Node baseline, checksum shape, source-archive
roles, Web manifest visibility, custom filename grammar, and Maven/npm
exceptions as explicit product-owner gates. Evidence collection may proceed in
parallel, but changes to sibling workflows remain serial representative pilots
after those gates are decided.

## 2026-07-31: Migrate Public Release Names Consumer-First

理由:
Wave C found exact file/digest locks, runtime resolver patterns, vendored
imports, Web metadata, archive-content tests, direct URLs, and historic
documentation across sibling repositories. The versioned miku-ms-office-core
bundle/map alone has at least seven fixed local vendor/import consumers, while
the producer-side verifier currently knows only three. A visually nicer
producer filename is not safe evidence of a compatible distribution change.

影響:
Existing Release assets, URLs, checksums, vendor metadata, and published Skill
ZIPs are immutable historical records. Before changing a future public
filename, checksum shape, or role, create a producer/consumer row, classify the
consumer as exact, digest-locked, regex, metadata, documentation, or historic,
and run the affected consumer's acceptance test. Maven classifier names and
native npm pack names remain explicit profile exceptions. Do not bulk rename
Release assets or publish dual aliases without an approved, bounded transition
rule.

## 2026-07-31: Parallelize Evidence Collection, Serialize Integration

理由:
The GitHub Actions audit spans independent concerns—Node runtime roles,
artifact and filename contracts, and event/ref/authority structure—across many
read-only sibling repositories. These can be investigated concurrently. The
same worktree and central planning files are shared, however, so concurrent
edits would make evidence attribution and final decisions harder to review.

影響:
Use one coordinator and, with the current four execution slots, at most three
bounded audit workers per wave. Give every worker a separate read-only scope
and uniquely named ignored report under `workplace/miku-soft-reference-audit/`.
Only the coordinator merges findings into central matrices and state files.
Do not use the parallel audit to authorize sibling changes, GitHub dispatches,
or publication. Once a profile is approved, make workflow mutations in a
serial representative pilot before any family rollout.

## 2026-07-31: Give Product-Layer Numbers One Meaning

理由:
The current top-level reference names mix product layers (`10`, `11`, `40`,
`50`) with a conversion method (`30`) and repository-separation workflows
(`31`, `32`). This makes `30/31/32` look like peer product types and hides the
absence of ordinary `20 Java Runtime` and `21 Java Maven Plugin` workflows.

影響:
Keep `10`, `11`, `20`, `21`, `40`, and `50` as stable product-layer codes.
Treat concept/naming as a pre-layer workflow, straight conversion as a method
from `10` to `20`, and Java/Maven and Node/Web separation as migrations between
named layers. `00` is overview/concept work rather than a layer. Use typed IDs
such as `L10`, `W-L10`, `M-L10-L20`, and `G-L10-L10+L11` when an unambiguous
machine/audit identifier is useful. The preferred future layout separates
`layers/`, `workflows/`, `methods/`, `migrations/`, `review/`, `profiles/`,
`catalog/`, and `baselines/`.

## 2026-07-31: Audit Content Before Renaming References

理由:
Renaming documents while simultaneously changing their normative content would
make review evidence difficult to follow and could break links from installed
skills or sibling project documentation.

影響:
Perform the validity audit against current paths first. Prepare semantic
changes and path migration as separate reviewable proposals. If path migration
is approved, retain small old-path compatibility stubs unless an explicit
later decision allows their removal. A 2026-07-31 read-only scan found 38 files
across 25 sibling repositories that name current paths, so consumer migration
must be treated as a separate authorized SCM phase.

## 2026-07-31: Give Time-Sensitive Values One Dated Owner

理由:
Node support, GitHub Action majors, Java build mechanics, dependency versions,
and MCP protocol revisions change on a different cadence from durable product
layer architecture. Copying those values into layer, workflow, review, and
starter documents creates silent drift.

影響:
Create dated baseline documents for Node/Actions, Java, and MCP. Durable layer
documents explain the invariant and link to the baseline. Workflows and starter
assets consume one approved value. Each baseline records primary sources,
checked date, compatibility range, affected assets, and the next review trigger.
The externally latest version is evidence and does not automatically become the
miku-soft approved value.

## 2026-07-31: Separate Reference Discovery From Starter Asset Verification

理由:
The generated `index.json` intentionally indexes Markdown and JSON, while the
starter system also contains YAML, MJS, XML, and JVM configuration files. An
index useful for selecting reference text is not by itself proof that a starter
set is coherent or copyable.

影響:
Keep `index.json` as the Markdown/JSON discovery artifact. Add an indexed asset
manifest that states applicability, completeness, substitutions, and companion
files. Verify executable starter files through focused temporary rendering,
syntax, build, and smoke checks instead of silently broadening the discovery
index.

## 2026-06-22: Preserve The Existing Root TODO

理由:
The repository already uses root `TODO.md` as a broad project work memo. Replacing it or forcing front matter into it would mix repository planning with agent-state metadata.

影響:
AI agent task tracking is added under `## AI Agent Current Tasks` inside the existing `TODO.md`. Repository-level TODO content remains unchanged.

## 2026-06-22: Stop Instead Of Repeating External-Wait Messages

理由:
When progress depends on user-side work or an external state change, repeated waiting messages do not advance the task and consume context unnecessarily.

影響:
`GOAL.md` now treats external wait states as a stop condition. The agent should state the stop reason, resume condition, and first resume check once, then end the turn.

## 2026-06-23: Avoid Hidden Skill Discovery Controls

理由:
`policy.allow_implicit_invocation: false` may prevent installed skills from
appearing in Codex's available-skills list. For hard-trigger skills, activation
should be controlled by explicit trigger wording in `SKILL.md` instead of
metadata that may affect discovery.

影響:
Do not add `policy.allow_implicit_invocation: false` to hard-trigger skills.
Use clear `SKILL.md` activation and non-activation wording to prevent accidental
use.

## 2026-06-23: Keep Skill Templates Outside Discovery Shapes

理由:
Template files under a path like `*/skills/*/SKILL.md` can be discovered as real
Codex skills, causing placeholder skills such as `__SKILL_NAME__` to appear in
the available-skills list.

影響:
Store starter skill skeletons under template-oriented paths such as
`assets/agent-skills/templates/skill/`, and name the template instruction file
`SKILL.md.template`. Rename it to `SKILL.md` only after copying it into a real
target skill directory.
