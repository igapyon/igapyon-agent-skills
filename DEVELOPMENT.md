# Development and Repository Operations

この文書は、igapyon-agent-skills の開発・保守・配備・公開作業に使う運用ガイドです。利用者向けの機能一覧と導入案内は、英語の [README.md](README.md) を参照してください。

従来のルート README にあった運用規則を、この文書へ移しています。リポジトリの保守作業では、この文書の該当節と既存の `GOAL.md`、`TODO.md`、`DECISIONS.md`、`HANDOFF.md` を確認します。

## 設計の狙い

このリポジトリでは、作者の執筆、開発、日々の記録、音楽活動で使う具体的な仕事の進め方を、ほかの人も読み、利用し、自分向けに調整できる Agent Skill として公開します。書き手の声を残す、判断の理由を記録する、変換元や録音マスターを保持するなど、作業で大切にすることを手順に含めます。

skill は、AI に任せる判断、既存ツールで実行する処理、利用者が確認する点を結びつけます。追加・変更時は、想定する利用者の依頼と成果物を具体例で確認し、次の価値と設計の対応を保ちます。

| 利用者へ届けたい価値 | 設計・保守で守ること |
| --- | --- |
| 意図した仕事で使える | 発火条件、対象範囲、言及・メタ依頼の扱い、開始後の継続を明確にする。呼び出し方の変更を文書と確認対象へ反映する。 |
| 既存の作業や成果を尊重する | 正本、生成物、一時ファイルを区別し、依頼された変更対象を明確にする。文体、保存先、公開情報などの保持条件を具体的に書く。 |
| ツールの能力と制約を把握して使える | 既存製品を扱う skill は、その API・CLI・runtime を使い、製品仕様、対応形式、診断、制約を引き継ぐ。skill は呼び出し方や作業の進め方を案内する。 |
| 導入した場所で使える | 必要な参照資料、テンプレート、asset、実行ファイルを含め、前提となる runtime と外部サービスを明記する。配布後の構成で必要なファイルと実処理を確認する。 |
| 必要な情報へたどり着ける | `SKILL.md` から用途別の資料へ案内し、必要な範囲を読める構成にする。索引は用途と維持価値を確認して採用する。 |

作者固有の文体、character、リポジトリ配置、保存形式を前提にする skill は、その前提と利用者が調整する箇所を説明します。特定の作業で有効な規則を、全 skill の共通要件に広げる際は、適用範囲と根拠を確認します。

## 変更先と文書の役割

このリポジトリで保守する内部 skill の正本は `skills/` です。同梱する外部 skill の正本は、それぞれの上流リポジトリです。外部 skill の機能・手順の修正は上流で行い、ここでは確認したコミットを `pom.xml` と `config/skill-index-policy.json` に固定して取り込みます。配布 staging は生成物として扱います。具体的な取得・更新・ZIP 検査は、この文書の「同梱スキル・ライブラリの更新確認と取り込み」に従います。

Git / GitHub 向けの同梱 skill は `igapyon-miku-scm` です。GitHub Writer が扱う PR・Release・About の文面作成も、同梱の miku-scm で利用できます。正本・個別テスト・CI は上流の [miku-scm-skills](https://github.com/igapyon/miku-scm-skills) で保守します。

この上流からは、`pom.xml` の `external.miku-scm-skills.skillName` で指定した `igapyon-miku-scm` のみを固定 SHA から取り込みます。`igapyon-github-writer` は以前、独立した skill として配布していた経緯があります。その文面作成機能も現在の miku-scm で利用できるため、利用者向けの一覧・導入例・機能説明は `igapyon-miku-scm` に揃えます。

`igapyon-miku-daybook` の正本、CLI の検査、YAML runtime の保守は上流の [miku-daybook-skills](https://github.com/igapyon/miku-daybook-skills) が担当します。このリポジトリでは上流のコミットを固定して、配布 ZIP での参照と実行を確認します。

利用者向けの `README.md` と `src/assembly/README.md` には、仕事からの選び方、必要な入力、期待する成果物、依頼例、実行環境、作者固有の前提を説明します。前者はソースリポジトリ、後者は展開した配布 ZIP から使う案内として、参照先を合わせます。`INSTALL.md` は配布 ZIP からの導入・更新手順を担当します。

各 `SKILL.md` と参照資料には、エージェントが実際に守る利用条件・作業手順を置きます。開発上の背景や保守判断は、この文書や `docs/` に置き、利用者への説明、実行時の指示、検証で確かめる内容を揃えます。

## 方針

- skill は `skills/` 配下に置く
- 1 skill = 1 directory
- skill ごとの詳細仕様は各 `SKILL.md` に書く
- skill の追加・削除や用途の変更時は、この文書の構成図と、`README.md`・`src/assembly/README.md` の一覧・詳細説明を揃える
- skill の具体ルール、例、長めの手順は `references/` 配下に置く
- Note 記事 Markdown は、姉妹リポジトリ `../mikuku-articles/` を正本として管理する
- Qiita 記事 Markdown は、`skills/igapyon-qiita-writer/references/` を正本として管理する
- skill の参照資料の探索方針は [reference discovery policy](docs/policies/reference-discovery.md) に従う。`index.json` は共通必須成果物にしない
- repo 全体の保守・運用ルールはこの `DEVELOPMENT.md` に書き、ルート `README.md` は利用者向けの英語案内とする
- 作業メモは repo 直下の `TODO.md` に集約する
- AI agent 作業を再開する前は、`GOAL.md`、`TODO.md`、`DECISIONS.md`、`HANDOFF.md` を確認する
- ローカル作業用に `workplace/` を置き、`workplace/.gitkeep` だけを Git 管理下に入れる
- Java / Maven 開発では `.mvn/jvm.config` を repo に含める

## バージョン更新

この repo 全体のバージョンは、root の `pom.xml` を正本として管理します。

バージョン形式は `1.YYYYMMDD.N` を基本とし、`YYYYMMDD` はその保守更新日、`N` は同じ日付内の更新番号を表します。  
たとえば 2026-05-21 の最初の保守更新では、repo 全体のバージョンを `1.20260521.1` にします。

repo 全体のバージョンを更新するときは、日付部分に合わせて `skills/igapyon-mikuku-agent/references/VERSION.md` の `Version` も更新します。  
`みくく` のバージョンは `YYYYMMDDx` 形式で、`YYYYMMDD` を repo 全体のバージョンの日付部分と揃えます。  
同じ日付内の更新は、`みくく` 側では `a`, `b`, `c` ... と suffix を進め、repo 全体のバージョンでは対応する `N` を `1`, `2`, `3` ... と進めます。

バージョン更新時は、次の値が揃っていることを確認します。

- root の `pom.xml`
  - 例: `<version>1.20260604.1</version>`
- `skills/igapyon-mikuku-agent/references/VERSION.md`
  - 例: `Version: 20260604a`
- `mvn clean package` で生成される release archive 名
  - 例: `target/igapyon-agent-skills-1.20260604.1.zip`

`みくく` 側だけを更新したい場合でも、repo 全体の保守更新として扱うなら `pom.xml` も同じ日付に更新します。逆に、repo 全体のリリースや保守更新ではない一時的な確認だけなら、バージョンを更新しません。

`mvn validate` と `mvn clean package` では、root版と
`みくく` の日付・suffixが対応していることを確認します。たとえば
`1.20260604.1` には `20260604a`、`1.20260604.2` には `20260604b` を対応させます。

## 保守時の確認

ビルド・検査には Node.js / npm、Java / Maven、Git、`sh`、`rsync`、`unzip` を使います。Release CI の Java 設定は [.github/workflows/release-archive.yml](.github/workflows/release-archive.yml)、skill ごとの実行環境や追加依存は各 `SKILL.md` と参照資料で確認します。

変更内容に対応する検査を選びます。Pull Request と `devel` への push では、
[.github/workflows/test.yml](.github/workflows/test.yml) が `npm run test:*` の4種を実行します。

| コマンド | 確認する内容 |
| --- | --- |
| `npm run test:skill-index-policy` | 索引方針、配布ファイル照合、代表参照経路 |
| `npm run test:release-archive-timestamp` | UTC日付の検証とZIP全エントリの更新日時 |
| `npm run test:version-alignment` | root版と `みくく` VERSION の整合規則 |
| `npm run test:bundled-updates` | 同梱 skill の更新確認 CLI |
| `mvn validate` | バージョン整合 |
| `mvn clean package` | バージョン整合、外部 skill 取得、配布 ZIP 作成 |
| `node scripts/check-release-archive.mjs target/igapyon-agent-skills-<version>.zip` | 生成した配布 ZIP の検査 |

`<version>` は `pom.xml` のプロジェクト版に置き換えます。`mvn clean package` の後に ZIP 検査を実行します。外部 skill の取得にはネットワーク接続を使います。

検証結果を記録・報告するときは、何を確かめたかを次の範囲で区別します。

- **配布物・参照の確認**: 必要なファイル、版、固定 SHA、参照先が揃っているかを確認します。静的な参照到達性は、モデルが適切な資料を選ぶことの実証には含めません。
- **CLI の実処理確認**: 実行条件と入力を示し、出力、更新内容、エラーや診断を確認します。開発用 checkout と、展開した配布物のどちらで実行したかも記録します。
- **モデルとの実対話確認**: 呼び出し、言及・メタ依頼、継続、資料選択、ツール操作など、代表的な会話での振る舞いを確認します。本文の読み合わせや形式検査とは区別します。

## 記事公開の優先順位

技術記事は、まず Note 向けの記事として作成・公開することを優先します。

Note 記事の本文は、`igapyon-mikuku-agent` を使ってみくく担当の技術エッセイとして執筆します。技術的な説明に、背景、観察、判断、試行錯誤を含め、みくくの文章執筆規則に沿って整えます。

Qiita では、Note 記事をもとに、技術詳細、手順、CLI リファレンス、設定例、コマンド例などをより参照しやすい形で後追い整理します。

記事の正本管理は、媒体ごとに分けます。

- Note 向け記事の正本: `../mikuku-articles/`
  - 公開済み記事: `../mikuku-articles/2026/<MM>/<YYYYMMDD>/`
  - 未公開記事: `../mikuku-articles/2026/draft/`
- Qiita 技術記事の正本: `skills/igapyon-qiita-writer/references/`

Qiita 側は投稿頻度や下書き作成数に制限がかかる場合があるため、公開は間隔を空けて行います。  
Note 記事の下書きや移行中の記事は、`../mikuku-articles/2026/draft/` に平置きで保持し、公開日が決まった段階で日付ディレクトリへ移します。

## 記事執筆と掲載補助の分担

| 作業 | 担当 skill |
| --- | --- |
| Note 記事の本文執筆・推敲、みくくの文体、グラレコ工程 | [igapyon-mikuku-agent](skills/igapyon-mikuku-agent/SKILL.md) |
| Note 正本の管理、掲載メタデータ、ハッシュタグ、公開状態の整備 | [igapyon-note-writer](skills/igapyon-note-writer/SKILL.md) |
| Qiita 記事の執筆・整理、技術的な構成や手順の整理 | [igapyon-qiita-writer](skills/igapyon-qiita-writer/SKILL.md) |

Note 記事の執筆は `igapyon-mikuku-agent` を入口とし、掲載情報や正本管理を扱う際に `igapyon-note-writer` の規則を使います。利用者が `igapyon-qiita-writer` の補助利用を明示した場合は、技術的な説明順や CLI・仕様・手順の整理にその資料を参考にします。

記事ファイルの正本配置は掲載媒体に合わせます。Note 正本は `../mikuku-articles/`、Qiita 正本は `skills/igapyon-qiita-writer/references/` です。

## .gitignore の扱い

macOS が生成する `.DS_Store` は Git 管理対象外とするため、repo 側の `.gitignore` に記載します。

`workplace/` は clone した外部リポジトリ、展開した zip、生成物、検証用ファイルなどを置くローカル作業フォルダです。  
`workplace/` 配下の作業物は Git 管理対象外とし、ディレクトリを維持するための `workplace/.gitkeep` だけを Git 管理下に入れます。

Codex から利用するローカル配備先は `$CODEX_HOME/skills/` です。`CODEX_HOME` が
未指定の場合は `$HOME/.codex` を使います。この repo では `skills/` 配下を正本として
管理し、ローカル配備先のコピーは Git 管理対象外とします。Maven の `package`
フェーズではローカル配備先へ自動コピーしません。

repo 内の `.codex/` は任意のローカル出力用として directory 全体を無視します。

## Codex skill のローカル同期

source とローカル配備先の drift を避けるため、skill 名を一つ指定して同期します。

```sh
sh scripts/sync-codex-skill.sh igapyon-mikuku-agent
sh scripts/sync-codex-skill.sh --check igapyon-mikuku-agent
```

このスクリプトは内部スキルを同期します。daybook の導入・更新には配布 ZIP または上流のソースを使います。

同期は `skills/<skill-name>/` を `$CODEX_HOME/skills/<skill-name>/` へ反映し、source に
ない配備先ファイルを削除します。`.DS_Store` は同期対象外です。`--check` は変更せずに
内容差分、追加、削除の有無を確認します。

別の Codex home を使う場合は明示できます。

```sh
CODEX_HOME=/path/to/codex-home sh scripts/sync-codex-skill.sh igapyon-mikuku-agent
```

スクリプトは skill 名と source の `SKILL.md` を検証し、repository 内の正本から
名前の一致する配備先だけを更新します。

## Codex skills 更新後の反映 tips

Codex skills を更新した後、基本は VS Code のウィンドウ再読み込みで有効になります。

コマンドパレットから実行する場合は、次を実行します。

```text
Developer: Reload Window
```

macOS の通常操作では、次のショートカットでコマンドパレットを開きます。

```text
Cmd+Shift+P
```

その後、`Reload Window` を実行します。

ターミナルから VS Code を操作できる環境では、対象ワークスペースで次のコマンドでも近い動きになります。

```sh
code -r .
```

ただし、`code -r .` は同じウィンドウを再利用して開き直す動きです。拡張や Codex 側の状態更新まで確実に反映したい場合は、VS Code 内の `Developer: Reload Window` を使うのが一番確実です。

## Java / Maven の扱い

Java / Maven を使う repo では、実行時の JVM 設定を repo 側で明示するため、`.mvn/jvm.config` を Git 管理下に入れます。

この repo では、ローカル環境での名前解決やネットワーク挙動を安定させるため、IPv4 を優先する JVM オプションを `.mvn/jvm.config` に記載しています。

## references の扱い

各 skill 配下の `references/` は、skill 利用時に参照しやすいように同梱する参考資料です。

skill を利用する際は、`SKILL.md` を入口とし、具体ルール、例、長めの手順、参照記事、テンプレートなどは必要に応じて各 skill 配下の `references/` を読んで適用します。  
`SKILL.md` には発火条件、基本フロー、参照先の案内を中心に置き、詳細は `references/` 側を利用する方針です。

`skill-creator` などで skill を作成した直後は、必要な具体ルールを `SKILL.md` に詰め込みすぎず、`references/` へ分離します。  
既知の資料へは`SKILL.md`から直接案内し、未知の資料は対象範囲を絞ったファイル一覧・名前検索・本文検索で探します。indexを採用する場合は、用途と保守方法を[全体方針](docs/policies/reference-discovery.md)とbuild設定に記録します。

Note / Qiita 記事 Markdown は、媒体ごとの正本置き場で管理します。

- Note 記事の正本: `../mikuku-articles/`
- Qiita 技術記事の正本: `skills/igapyon-qiita-writer/references/`

みくく担当の Note 記事は、正本を `../mikuku-articles/` に置きます。
一方で、みくく文体の参照例として使うため、公開済みまたは参照価値の高い記事コピーを `skills/igapyon-mikuku-agent/examples/articles/` に同期して置きます。

このコピーは文体・構成の参照用です。記事本文、URL、掲載用属性を更新する場合は、まず Note 正本側を更新し、その後で `igapyon-mikuku-agent` 側の writing example にコピーして同期します。

`../mikuku-articles/2026/draft/` は、日付未確定または未公開の Note 記事を階層なしで置く場所です。  
公開済み Note 記事は、`../mikuku-articles/2026/<MM>/<YYYYMMDD>/` 配下の記事パッケージとして管理します。

`workplace/*/docs/articles/` やこの repo の旧配置に記事メモや Markdown が残っている場合でも、Note 記事として更新・公開対象にする正本は `../mikuku-articles/` 側です。

旧 `workplace/*/docs/articles/` からの記事集約については、[2026-05-06 時点の確認記録](docs/maintenance/article-source-migration-2026-05-06.md)を参照してください。

## 構成

```text
.
├─ .github/workflows/       CI・Release workflow
├─ .mvn/jvm.config          Maven 実行時の JVM 設定
├─ skills/
│  ├─ igapyon-agent-state-management/
│  ├─ igapyon-companion-musicpost-writer/
│  ├─ igapyon-companion-techpost-writer/
│  ├─ igapyon-diary-writer/
│  ├─ igapyon-ffmpeg-helper/
│  ├─ igapyon-miku-soft-developer/
│  ├─ igapyon-mikuku-agent/
│  ├─ igapyon-note-writer/
│  ├─ igapyon-qiita-writer/
│  ├─ igapyon-repo-conventions/
│  ├─ igapyon-reviewer/
│  └─ igapyon-agent-skills-installer/
├─ config/                 索引の採用方針
├─ docs/                   方針・計画・保守記録
├─ scripts/                同期・更新確認・配布検査
├─ src/assembly/           配布用 README と ZIP 収録定義
├─ target/                 staging・ZIP などの生成物
├─ workplace/              ローカル作業物
├─ package.json            Node.js の検査コマンド
├─ pom.xml                 全体バージョンと配布ビルド定義
├─ INSTALL.md              配布 ZIP からの導入手順
├─ DEVELOPMENT.md          開発・保守・配備・公開の運用規則
├─ GOAL.md
├─ TODO.md
├─ DECISIONS.md
├─ HANDOFF.md
└─ README.md               利用者向けの英語案内
```

## daybookの設計背景

`igapyon-miku-daybook` の仕様、操作手順、保守方針は、上流の [miku-daybook-skills](https://github.com/igapyon/miku-daybook-skills) を参照してください。この文書には、設計の背景だけを残します。

- task と activity の役割分担は、MIT OpenCourseWare の [Guidelines for Keeping a Laboratory Notebook](https://ocw.mit.edu/courses/7-16-experimental-molecular-biology-biotechnology-ii-spring-2005/b4c64ac11fc0a68466af7e025e29bf3e_lab_notebook.pdf) を参考にしています。これは [7.16 Experimental Molecular Biology: Biotechnology II（Spring 2005）](https://ocw.mit.edu/courses/7-16-experimental-molecular-biology-biotechnology-ii-spring-2005/) の公開教材です。目的、方法、結果、考察、次の行動を、作業の都度残す考え方を取り入れました。
- todo、topic、day-plan は、daybook 側で加えた設計です。教材が定める記録形式ではありません。
- 標準手順を daybook の記録でほぼ完結させたのは、別系統の状態ファイルと責務が重複し、実利用で迷いが生じたためです。理由は [2026-11-13の決定](DECISIONS.md#2026-11-13-prefer-daybook-for-work-state-when-used-together)に記録しています。

## skill root の index.json

現在、内部 skill に `index.json` は置いていません。自動生成もしません。`npm run test:skill-index-policy` と配布 ZIP の検査が、宣言のない `index.json` を拒否します。

新たに置く場合は、先に[全体方針](docs/policies/reference-discovery.md)に照らして用途と利用者を決め、`config/skill-index-policy.json` に記録します。更新方法もあわせて用意してください。

## Release archive

GitHub Release に添付する利用者向け archive は、次のコマンドで作成します。

```sh
mvn clean package
```

生成物は `target/igapyon-agent-skills-<version>.zip` です。

ZIP内の全エントリの更新日時は、Mavenビルド開始時点のUTC日付にある
`00:00:00 UTC` に揃えます。同じ内容を別の日にビルドすると日時が異なるため、ZIPの
ハッシュも変わります。過去のZIPを再現する場合は、日時を明示してビルドします。

```sh
mvn clean package -Dproject.build.outputTimestamp=2026-11-03T00:00:00Z
```

ビルド開始時に採用した日時は `target/release-archive-timestamp.json` に保存し、ZIP検査で
すべての中央ディレクトリとローカルヘッダーの日時を照合します。検査には通常どおり次を
実行します。

```sh
node scripts/check-release-archive.mjs target/igapyon-agent-skills-<version>.zip
```

ZIP標準の日時欄はタイムゾーンを保持しません。ここで保証する値は、ZIP内に記録する
UTC基準の日付と時刻です。

archive には `skills/`、配布用の `README.md` と `INSTALL.md`、`LICENSE`、
`EXTERNAL_SKILLS.lock` を含めます。ビルド用ソースはリポジトリとGitHubの標準ソース
アーカイブから参照し、このRelease assetは選択したスキルをCodex skills directoryへ
導入するための配布物として扱います。

ZIP内の `README.md` は [src/assembly/README.md](src/assembly/README.md) をコピーした導入案内です。ルート `README.md` は利用者向けに機能と導入方法を説明し、保守・運用ルールはこの `DEVELOPMENT.md` にまとめます。

release archive には、この repo の `skills/` に加えて、外部管理の miku-soft 系 skill も同梱します。
外部 skill は `mvn package` の `prepare-package` フェーズで `target/release-staging/skills/` に取得し、archive 化します。
生成した `EXTERNAL_SKILLS.lock` にrepository、ref、skill名を記録します。各skillの採用状態に沿ってsourceから配布し、外部skillのskill root indexも `config/skill-index-policy.json` に従って検査します。現在同梱する外部 Skill は20件です。補助的なファイル一覧indexは配布対象に含めず、製品が出力するindexは各製品の仕様に従って扱います。stagingでは全skillのindexを再生成しません。
取得元は `pom.xml` の `external.*` properties で固定します。

同梱する外部 skill は次の通りです。

版表記は確認済みの上流Release・版情報です。実際に取り込むsourceは、`pom.xml` と生成した `EXTERNAL_SKILLS.lock` のコミットSHAで特定します。

- `miku-indexgen-skills` `v1.7.1`: `skills/igapyon-miku-indexgen/`
- `miku-text-bundle-skills` `v1.6.0`: `skills/igapyon-miku-text-bundle/`
- `miku-repo-bundle-skills` `v0.6.0` (experimental): `skills/igapyon-miku-repo-bundle/`
- `miku-repo-scale-skills` `v0.2.10` (experimental): `skills/igapyon-miku-repo-scale/`
- `miku-text-file-ops-skills` `v0.6.0`: `skills/igapyon-miku-text-file-ops/`
- `miku-prompt-lint-skills` `v0.9.0`: `skills/igapyon-miku-prompt-lint/`
- `miku-ai-assistant-builder-skills` `v0.14.0`: `skills/igapyon-miku-ai-assistant-builder/`
- `miku-ms-office-skills` `v0.7.3`: `skills/igapyon-miku-ms-office/`
- `miku-md2formats-skills` `v0.7.6`: `skills/igapyon-miku-md2formats/`
- `miku-json2xlsx-skills` `v0.5.0`: `skills/igapyon-miku-json2xlsx/`
- `miku-project-skills` `v1.1.2`: `skills/igapyon-miku-project/`
- `miku-score-skills` `v0.6.1`: `skills/igapyon-miku-score/`
- `miku-toolbox-skills` `v0.4.0`: `skills/igapyon-miku-toolbox/`
- `miku-jtd2md-skills` `v0.7.1`: `skills/igapyon-miku-jtd2md/`
- `miku-daybook-skills` `v0.10.6`: `skills/igapyon-miku-daybook/`
- `miku-bpmn-skills` `v0.8.8`: `skills/igapyon-miku-bpmn/`
- `miku-scm-skills` `v1.0.4`: `skills/igapyon-miku-scm/`
- `miku-review-skills` `v0.1.1`: `skills/igapyon-miku-review/`
- `miku-skill-optimizer-skills` `v0.3.0`: `skills/igapyon-miku-skill-optimizer/`
- `miku-rdb-select-skills` `v0.4.6`: `skills/igapyon-miku-rdb-select/`

GitHub では `v*` tag が push されたときに GitHub Actions で `mvn clean package` を実行し、
生成されたzipの内容を検査してからGitHub Release assetとして添付します。archiveのindex要件は採用状態に従い、未採用indexをpackage処理で生成しません。配布zipからMaven packageを再実行する構成ではありません。
archive検査では、内部12 skillの配布ファイル集合と内容をsourceと照合し、展開したZIP内では daybook を含む11 skillの代表参照経路と、同梱CLIでサンプルの day-plan が生成できることを確認します。外部 Skill 20件は現行pinのlock・index検査を行いますが、外部sourceとの全ファイル照合は新ref統合時の別工程です。

## 同梱スキル・ライブラリの更新確認と取り込み

このリポジトリで「同梱スキルの更新を確認して」「同梱ライブラリの更新状況をチェックして」
などと依頼された場合は、上流の更新確認、更新がある取得元の設定反映、配布 ZIP の生成・検査までを
依頼の範囲として扱います。更新がなければ、その確認結果を報告します。
利用者が「調査だけ」「変更不要」などと明示した場合は、その指定に従います。

1. 現在のブランチと作業ツリー、`pom.xml` の `external.*` properties、
   `config/skill-index-policy.json` の対応する pin を確認します。
2. 同梱対象の各上流リポジトリについて、既定ブランチの最新 HEAD と現在の pin を照合し、
   コミットとファイルの差分、確認できる最新 Release・版情報を調べます。
   `npm run check:bundled-updates` を使います。GitHub の認証が必要です。環境変数
   `GH_TOKEN` または `GITHUB_TOKEN`、なければ `gh` のログイン情報を使います。
   認証がない場合は停止するので、利用者に `gh auth login` の実行を依頼します。
   この repo の取得元は既定ブランチの確認時点の最新コミットを使い、40桁の SHA で固定します。
3. HEAD が pin と異なる対象は、`pom.xml` と `config/skill-index-policy.json` を同じ SHA へ更新します。
   バージョン番号だけの更新や、同梱ファイルの内容が変わらない merge による HEAD 更新も取り込み対象です。
   この文書の外部 skill の版表記は、確認できた最新 Release・版情報に合わせます。
   `README.md` と配布用 `src/assembly/README.md` の skill 一覧・用途・成果物の説明も、取得した各 `SKILL.md` に合わせます。
   ルート `README.md` の外部 skill 参照リンクも、更新後の固定SHAを指すように揃えます。
4. 設定を更新したら `mvn package` で staging と配布 ZIP を生成し、
   生成された `EXTERNAL_SKILLS.lock` が更新後の pin を記録していることを確認します。
   続いて `node scripts/check-release-archive.mjs target/igapyon-agent-skills-<version>.zip`
   を実行します。`<version>` は現在の `pom.xml` のプロジェクト版に置き換えます。
5. `git diff --check` と関連差分・作業ツリーを確認し、更新した同梱対象、確認時点、
   生成 ZIP、検証結果を報告します。取り込みと検証が完了してから、同梱対象を最新化したと報告します。

この手順では、依頼時に確認した最新コミットを固定して取り込みます。
親リポジトリのバージョン更新、commit、push、tag、Release 公開、ローカル skill 配備は、
それぞれの利用者指示と対応する運用ルールに従います。

## 同梱 Agent Skills 更新からタグ付けまでの BPMN

更新の取り込みからタグ付け後の sync pull まで進める場合は、
[UpdateBundledSkills](development/bpmn/UpdateBundledSkills.md) を起動します。
通常の同梱更新だけの依頼には、上の取り込み手順を使います。

miku-bpmn CLI と、`VersionIncrement`、`WorkCommit`、`SyncPush`、
`SyncPull` の split-v1 定義を備えた miku-scm skill が必要です。
使用する両 skill の出所と版を確認します。インストール済みの定義が
揃っていない場合は、対応する確認済みの miku-scm-skills checkout 内の
`skills/igapyon-miku-scm` を指定できます。

以下をリポジトリのルートから実行します。`BPMN_CLI` は確認済みの
`miku-bpmn.mjs`、`SCM_SKILL` は確認済みの miku-scm skill の絶対パスです。
`INPUTS` には絶対パスの `repo` と依頼の原文 `request` を渡します。
版数はこのリポジトリの規約に従います。

```sh
stage=$(mktemp -d) || exit 1
cp "$BPMN_CLI" "$stage/miku-bpmn.mjs" || exit 1
cp development/bpmn/UpdateBundledSkills.{bpmn,md} "$stage/" || exit 1
cp -R "$SCM_SKILL" "$stage/scm" || exit 1
node "$stage/miku-bpmn.mjs" split-run start "$stage/UpdateBundledSkills.bpmn" \
  --definition-root "$stage" --work-dir "$PWD" --run-dir "$stage/run" \
  --inputs "$INPUTS"
```

呼び出された SCM の工程では、コピーした skill の runner と手順書を使います。
PR を Ready for review にする操作、マージ、タグ付けは User Task で人の
報告を待ちます。表示する PR URL、マージコミット、タグは同じ run の検証結果から取得します。

中断時は一時ディレクトリと run ID を保持します。同じ CLI の
`split-run next RUN_ID --run-dir "$stage/run"` で現在の工程を取得し、
返された response ID で応答します。操作結果が不明な場合は、記録と
実際の状態を照合してから進めます。

## 厳選 text bundle

AI へ渡す参照素材や、Web UI インタフェースへ内容をコピー＆ペーストして利用するための軽量な確認用 bundle として、厳選した skill だけを text bundle 化できます。

```sh
scripts/build-text-bundle-selection.sh
```

このスクリプトは、release staging 内の `igapyon-miku-text-bundle` runtime を使い、選んだ skill directory だけを `workplace/text-bundle-dist/` に text bundle として出力します。  
あわせて、取り回しやすい zip として `workplace/igapyon-agent-skills-bundle-selection-<version>.zip` も生成します。

現在の厳選対象は次の通りです。

- `skills/igapyon-mikuku-agent/`
- `skills/igapyon-agent-state-management/`

`igapyon-miku-text-bundle` runtime がまだ release staging にない場合は、スクリプト内で `mvn package` を実行して staging を準備します。通常の release archive は利用者向けの skill 配布物であり、この厳選 text bundle はブラウザ上のチャットや Web UI へ貼り付けて使いやすくするための、AI 参照・確認・持ち運び用の小さな補助成果物です。
