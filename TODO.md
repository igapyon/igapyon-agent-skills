# TODO

## AI Agent Current Tasks

### miku-bpmn を外部同梱Skillへ追加（2026-11-28・ZIP検査済み）

`miku-bpmn-skills` v0.4.1をcommit `4ce58db40036959e4811a3cac10a380e9cf1cf33` に固定し、外部同梱対象へ追加した。Release asset `igapyon-miku-bpmn-skills-0.4.1.zip` のSHA-256は `c27d6c6349dd68f7da1c2a5b9895762d5fec4c56e6d5019d63d1b0d466c1664d`。同梱 ZIP は12 internal + 16 external = 28 Skillsとして生成・検査済み。

- [x] POMのpin/staging引数、index方針、root/配布README、DEVELOPMENTのカタログを更新。
- [x] repository/Mikuku versionを `1.20261128.2` / `20261128b` に整合（miku-scm候補検証・`mvn validate` 成功）。
- [x] `mvn package` で `target/igapyon-agent-skills-1.20261128.2.zip` を生成。Release archive checker、skill-index-policy 77/77、version-alignment 5/5、`mvn validate`、`git diff --check` が成功。
- [x] commit、push、tag `v20261128b` まで実施済み（2027-01-03にtagの存在を確認）。

### miku-scm外部同梱をv0.9.3 HEADへ更新（2026-11-27・配布ZIP生成・検査済み）

外部同梱15件の更新確認は全件完了し、13件はpin一致、miku-daybookとmiku-scmは更新候補でした。利用者指示によりmiku-scmのみ、既定ブランチ `devel` の観測SHA `feb305f3d5ee56a155b6a170b2b00e119fb4e085` へ更新しました。最新Releaseはv0.9.3です。8コミット・配布ファイル28件の差分を取り込み、通常のsync push後にDraft PRを作成・確認する動作などを利用者向け案内へ反映しました。

- [x] POM、skill index policy、root/配布README、DEVELOPMENTの版表記を更新。
- [x] root/Mikuku版を `1.20261127.1` / `20261127a` に整合。
- [x] `mvn package` で `target/igapyon-agent-skills-1.20261127.1.zip` を生成。ZIP検査はinternal=12、external=15、total=27で成功。
- [x] 配布stagingと固定SHAのmiku-scm sourceを照合し、lockへ新SHAが記録されることを確認。`git diff --check` 成功。
- [x] commit、push、tag `v20261127a` まで実施済み（2027-01-03にtagの存在を確認）。

同じ更新確認で候補になったmiku-daybookは今回の依頼範囲外で、現行pinのままです。確認結果は `workplace/bundled-updates/runs/2026-11-26T23-31-45.845Z-1b15451d-4bd6-4da7-b50d-c8a2814a05ef/` にあります。

### daybook：activity の履歴による再開と waypoint 廃止（実装・配布検査済み）

前回リンクの作成、一覧・検索、履歴取得を同梱 CLI に実装しました。通常の再開案内を activity に移し、名指しされた旧 waypoint は読み取り用の引き継ぎ資料として扱います。検証結果と対象範囲は [Sol 向け実装計画](docs/plans/daybook-activity-history-sol-implementation.md#実装結果) に記載しました。

### daybook：確定した記録階層をスキルへ反映（2026-11-17〜18・source実装・ユーザー用skill同期済み）

[確定仕様](docs/plans/daybook-record-layout.md)を運用用のSKILL・references・同梱CLIへ反映する[実装計画](docs/plans/daybook-record-layout-implementation.md)を完了しました。新規保存先を種別ルートへ変更し、旧配置の読み取り・更新・採番を維持します。ユーザー用skillもsourceと同期済みです。

- [x] 現行sourceを調査し、LAY-00〜07の実装順序・変更箇所・検証条件を整理。
- [x] LAY-01〜04：共通path処理、activity、day-plan/通知、Issue取り込みを対応。
- [x] LAY-05〜06：指示文・配布構成を更新し、新旧記録の隔離動作を検証。
- [x] LAY-07：同期対象の`node_modules/`除外を整合し、検証済みskillをユーザー用ディレクトリへ再同期・照合。
- [x] 自己レビューでactivityの新旧重複検出と移行taskの削除済みID履歴検索を補強。
- [x] `npm run test:daybook` 99/99、`npm run test:skill-index-policy` 78/78、skill-creator `quick_validate.py`、local link/anchor check、`git diff --check`が成功。

対象daybook内のruntime配備と実データ移行は後続工程です。作成日不明の旧taskは開始日を移行時の配置日に使い、以後は保存先を固定します。作成日・開始日とも不明のtaskだけ旧配置で保留します。task/todoのモデル指示を使った実対話評価は未実施です。

### daybook：使い勝手・応答速度・記録と作業支援の改善（2026-11-13・source実装済み/実対話評価待ち）

[改善計画と実装記録](docs/plans/daybook-usability-and-recording-improvements.md)に沿ってUX-00〜03・05をsourceへ反映済み。暫定予定候補の表示、依頼されたtask作業の現在地反映、同一会話での準備確認再利用条件を実装した。実daybookへの移行・配備は未実施。

- [x] UX-00：開始時点のworktreeを確認。branch `devel-tiga1113mch`、HEAD `27ccebc`。開始前からの差分はこの計画・TODO、版数 `1.20261113.5` / `20261113e`。これらを保持した。
- [x] UX-01：day-planの対象日を含む暫定候補、情報保持、重複除外、通知リンク、取り込みpreviewと回帰テストを実装。
- [x] UX-02・03：task作業scope、activity先行保存、確認再利用条件を現行referencesへ整合。
- [x] UX-05：SKILL、operations/activity/waypoint/records/notification references、root/配布README、DEVELOPMENTを更新。旧移行guideに矛盾なし。
- [x] 集中テスト `node --test .../day-plan.test.mjs .../post-day-plan.test.mjs` 28/28。
- [x] `npm run test:daybook` 81/81、`npm run test:skill-index-policy` 77/77、`skill-creator/scripts/quick_validate.py`、`git diff --check` が成功。
- [ ] UX-04：隔離モデル・skill catalog harnessが見つからないため実対話と速度測定は未実施。実利用の快適さは未評価。
- [ ] UX-06：速度測定待ち。追記CLIの採否は保留。

実daybookのデータ変更、配備、versionの追加更新、commit/push/tag/releaseはこの作業に含めない。既存CAP-05や他の未完了作業を完了扱いにしない。

### miku-scm を配布ZIPへ外部同梱（2026-11-13・作業ツリーで完了）

利用者の明示指示に基づき、上流 `miku-scm-skills` の v0.8.3、commit
`fe551dc33293a53df4e2b929a108f36d1c8b2be1` から
`igapyon-miku-scm` だけを配布対象へ追加した。正本・個別テスト・CIは引き続き
上流で保守する。`igapyon-github-writer` は個別配布のまま。

- [x] Maven pin、index policy、`EXTERNAL_SKILLS.lock`、利用者向けcatalog・install案内、daybook Issue intake前提を更新。
- [x] root/Mikuku versionを `1.20261113.4` / `20261113d` に合わせ、配布ZIPを生成。
- [x] `npm run test:skill-index-policy` 77/77、`npm run test:version-alignment` 5/5、`mvn package`、ZIP checker（internal=13、external=14、total=27）、`git diff --check` が成功。
- [x] 固定SHAのsource skillとrelease stagingの全ファイル比較が一致。
- [ ] commit、push、tag、GitHub Releaseは未実施。

配布物: `target/igapyon-agent-skills-1.20261113.4.zip`。このpin追加は下記の読み取り専用collectorの実装とは別の、後続の明示的な利用者依頼として扱う。

### 外部同梱Skillの更新確認をNode.jsへ移す（2026-11-13・実装途中）

[Luna向け実装計画](docs/plans/bundled-skill-update-check-node-luna-implementation.md)を作成した。
初回はPOM/policyからの対象取得、既定ブランチHEAD・Release照会、固定SHAの差分資料、
少数並列・キャッシュ・短い結果出力を読み取りCLIへまとめる。既存の同梱Shell/Mavenを再利用する。

- [x] 現行処理・入力・配布検査を調査し、CLI契約、変更ファイル、BUC-00〜08、異常系・効果計測を具体化。
- [x] BUC-00〜01のCLI骨格、POM/policy入力、HEAD/Release/compare照会、差分資料保存を実装。
- [ ] BUC-02〜08の並列・部分失敗処理、キャッシュ、CI/運用接続、広いfixtureと実repo検証を完了する。

初期実装は `d8bc1b0` にcommit済み。追加したCLIのhelp/引数テスト2件と構文・JSON・diff whitespace確認は成功。
実repoへの最新版照会、pin更新、package、版更新、配備、pushは未実施。commit時の `mvn validate` は成功。

自己レビューで、確定した更新候補の消失、metadata未検証、配下の配布material未検査、
HTTP body上限の適用遅れ、入力hash照合の欠落を確認した。
[Luna向け対応計画](docs/plans/bundled-update-check-self-review-fixes-luna-implementation.md)に
FIX-00〜07、具体的な状態・検証規則、fake/local Gitの回帰ケースを定義した。

- [x] 自己レビュー5件の対応計画を作成（2026-11-13）。
- [x] FIX-00〜07相当の自己レビュー修正と回帰testを実装。`npm run test:bundled-updates` 8/8、`npm run test:skill-index-policy` 77/77、`npm run test:version-alignment` 5/5、`git diff --check` 成功。

自己レビュー5件への修正は完了。CLI全体は初回計画のBUC-02〜08（pair cache、運用接続、広いfixture、実repo smoke・計測等）が未完了。

FIX-00〜07の修正はPR #444へ取り込み済み。その後、実repo照会は同梱更新の通常手順で使用している（最新の完了結果は2027-01-02、20件）。匿名APIの回数制限（http-403）で結果がpartialになる問題は、2027-01-03に `gh` 認証を必須として対策した。BUC-02〜08のうち、pair cache、広いfixture、計測は未完了。

### daybook：URL受領と会話・操作過程のactivity逐次記録（2026-11-11・source実装・形式参照検証済み）

[仕様と実施記録](docs/plans/daybook-url-and-conversation-activity-capture.md)に沿ってsourceへ実装。発火後はURL受領・会話途中・taskだけの操作もactivityへ記録し、過去URLとの一致は関連候補として文脈で判断する。関係未確定でも記録を進める。初回発火の境界と、明示された記録禁止・ファイル制約を維持する。

- [x] 現行のread-only・task-only規則との矛盾、記録時点、URL照合、taskとの責務分担を検討し、変更ファイル・実装順・対話検証ケースを計画。
- [x] CAP-00〜04・06：source skillと関連資料、代表参照routeを更新。`quick_validate.py`、参照・配布suite 79/79、相対リンク先90件、`git diff --check`が成功。
- [x] 20ケースをsource本文と照合。task-only・activity-onlyの方向、URLの取得不能・部分一致・判断保留、記録禁止区間、既存CLIへの接続をレビュー。`rg -F`の部分ヒットを完全一致としない規則を補足。
- [x] 追加合意をsourceへ実装：話題の発端で既存記録との関係を考慮し、必要な文脈を絞って参照。省略された参照も扱い、推測リンクを確定根拠にしない。URL関連task候補探索との境界を整合。追加6ケースを本文レビューし、形式・参照・配布79/79、相対リンク先94件・節リンク30件、差分検査が成功。
- [ ] CAP-05：隔離fixtureと取得結果の制御を使った20ケースと追加6ケースの実対話検証。本文レビューと形式検査は実対話検証に数えない。

### daybook：活動月の添付と他リポジトリへの一方向参照（2026-11-11）

- [x] [添付規則](skills/igapyon-miku-daybook/references/attachments.md#store-text-attachments)を活動月基準へ更新。関連task-id内の作成月が保存先の月と異なる場合を正常として説明し、既存添付の更新・参照は保存済みの場所を維持する。
- [x] 別ディレクトリ・リポジトリでの作業をスキルの対応範囲へ明記。参照はdaybookから作業対象への一方向とし、[Waypoint再開例](skills/igapyon-miku-daybook/references/waypoints.md#resume-from-a-waypoint)をdaybook自身の入口へ修正。関連する規則と利用者向け案内も整合。
- [x] `quick_validate.py`、既存の参照・配布suite（79/79）、`git diff --check`が成功。文書の分岐・例を確認した。実対話による動作確認は未実施。

### daybook：同梱CLIのNode.js単独実行（2026-11-08・自己レビュー2件を修正・検証済み）

[実装計画と実施記録](docs/plans/daybook-node-only-runtime-implementation.md)に沿ってDBN-00〜07を完了した。YAML ESMとlicenseを同梱し、Node.jsだけで活動作成・更新、day-plan、Issueローカル取り込み、通知dry-runが動く。開発用生成依存はrepo rootのdevDependenciesに分け、配布後の `npm install` / `npm ci` は不要。

- [x] scriptsを隔離コピーし、活動作成・更新・day-plan生成・Issue取り込みの4 CLIが `--help` で `ERR_MODULE_NOT_FOUND` になることを確認。
- [x] DBN-00〜02：開始確認、生成済みYAML runtimeとlicense、2か所のimportと依存定義を更新。
- [x] DBN-03〜04：既存YAML・CLIの互換性と、Node.jsのみでの活動作成・更新等を隔離検証。
- [x] DBN-05〜07：操作・導入手順、通知workflow、CI・ZIP検査を整合し、検証結果を記録。
- [x] 自己レビュー：YAML の Node.js 配布コードを同梱し、`!!binary` の Buffer/UTF-8 と表示互換性を回復。
- [x] 自己レビュー：CLI の起動判定を実パス比較へ変更し、パス変換なしの smoke で別名経由の実処理を確認。

初回実装は `b284076` でcommit済み。11月8日の修正後は `npm run test:daybook` 79/79、YAML互換性4/4、参照・配布79/79、生成差分・skill形式・差分検査が成功。Maven package と展開ZIPの別名CLI実行・binary表示検査も成功。ローカル Node.js は26.12.1で、Node.js 22/24のhosted CI結果は未確認。今回の修正差分は未commitで、実daybook・配備先同期・版数incrementは未実施。活動更新の直前確認と保存の間の競合を許容する11月6日の合意を保ち、活動ロックを再導入しない。

### daybook：activityの上書き防止（2026-11-06・簡素化・反映済み）

- [x] 新規作成は同名ファイルを上書きせず次の英字へ進む。標準入力を使い、固定名draftの共有を避ける。
- [x] [既存更新CLI](skills/igapyon-miku-daybook/assets/daybook/scripts/update-activity.mjs)は、書く直前に本文を読み直し、元の内容と違えば保存せず再検討を求める。[操作手順](skills/igapyon-miku-daybook/references/operations.md#add-an-activity)も整合。
- [x] 利用者の簡素化指示に従い、活動ごとのロック・権限管理・解除失敗の警告処理と専用テストを削除。旧Issue activity追記も同じ直前確認を使う。
- [x] source runtime 77/77、実daybook runtime 75/75（統合コピーでも成功）、参照・配布79/79、skill形式・差分検査が成功。
- [x] 実daybookの6ファイルへ反映し、ほかのtracked 122ファイルの不変と、配備済みskillの同期を確認。

合意した範囲は直前の内容確認までとし、確認から保存までの間に始まる同時書き込みの競合は許容する。同日に一度導入した活動ロック・権限保持の実装とその自己レビュー修正は、この利用者判断で撤回した。

### daybook：発火条件・操作整合・既定優先度7（2026-11-05・実装・ローカル検証済み、実対話未検証）

[Luna向け実装計画](docs/plans/daybook-activation-priority-review-luna-implementation.md)に、厳しい発火境界と発火後の円滑な操作、直前レビュー3件、既定優先度7、予定日の仮置きを実装した。通常task登録は日程・優先度を確認待ちにせず、文脈推測または今日〜今日・優先度7で完了する。明示値、Backlogの日付省略、既存レコードの明示priorityは保つ。

- [x] 発火・待機・継続の条件、変更ファイル、手順、回帰テスト・対話ケースを具体化。
- [x] 利用指示と言及・メタ依頼を区別し、HANDOFF経由の利用と待機を維持。
- [x] 期間のある週次taskの生成拒否と、期間なし週次taskの不要な日程確認を修正。
- [x] 通常のBacklog分類を導入・移行作業から分離。
- [x] 未指定優先度を新規作成・表示・Issue取り込みで7へ統一。明示値と保存済み計画は維持。
- [x] 未指定の予定日を文脈または今日〜今日で補い、provisionalと理由を保持。日程質問で通常task登録を止めない。
- [x] daybook runtime suite 69/69、参照・配布suite 79/79、`quick_validate.py`、対象差分の `git diff --check` が成功。
- [ ] 実対話での発火・待機・Waypoint再開とデータ読み取り範囲は未検証。

### daybook：起動時の指示待ちとHANDOFF再開（2026-11-05・source実装・検証済み）

仕様・レビュー反映・実装結果は[Luna向け実装計画](docs/plans/daybook-handoff-startup-luna-implementation.md)を参照。

- [x] 現在のユーザー指示を優先し、会話・HANDOFFの有効な操作指示を引き継ぐ判断をSKILLの一段落に集約。操作指示がなければ準備完了を伝えて待機。
- [x] HANDOFFからのactivationを追加し、指定Waypoint・子・必要な参照先をたどって作業へ進む手順を更新。追加・更新では再開を始めず、候補が曖昧なら範囲を確認。
- [x] HANDOFFを入口、task/activity/Waypointを作業状態の正本として説明し、短い入口設定例とREADME二か所を整合。
- [x] 計画レビューの3点を反映。明示的待機・引き継ぎ再開を含む11ケースを本文レビューし、対話検証の配置・開始方法を具体化。
- [x] 追加の自己レビュー3点に対応。子Waypointの範囲確定を資料読み込みより先にし、検証開始文を中立化、計画冒頭の表にも待機条件を明記。
- [x] `skill-creator` の `quick_validate.py`、参照・配布関連テスト79件、`git diff --check` が成功。

対話実行による動作確認、実利用repoの入口変更、配備先への同期は未実施。

### daybook：並列書き込みの自己レビュー指摘対応（2026-11-03・実装済み）

- [x] 既存task・scheduleの本文と変更前ハッシュを同じ読み取りに結び付けた。
- [x] apply時の出典再確認で同一Issueの重複を防ぎ、同じplanの途中再開・旧形式互換を検証した。
- [x] 衝突したactivity名を予約し、次候補への前進と最大32回での停止を実装した。
- [x] 実daybookの5ファイルへ反映。source 68/68、実daybook 67/67、参照・配布78/78成功。既存記録等104ファイルの不変を確認した。

[対応記録](docs/plans/daybook-concurrency-fixes.md)を参照。両repoとも今回の修正は未commit。

### daybook：activity分割とBacklog実運用への反映（2026-11-03・実装済み）

- [x] 内容ごとのactivityファイルを `activity-YYYYMMDDa.md`、`…z.md`、`…aa.md` の順で作成する規約とhelperを実装した。
- [x] Issue取り込みの探索・採番・再実行を新旧形式に対応させた。
- [x] 実daybookへactivity対応と既存Backlog実装を統合し、README・検証を揃えた。

合意事項と実装記録は[実装計画](docs/plans/daybook-activity-files-and-runtime-alignment.md)を参照。source suite 60/60、実daybook suite 59/59、参照・配布関連78/78成功。実データのBacklog分離・15リンク・Git管理下の記録等104ファイルの不変を確認。インストール済みskill同期、commit/push、GitHub運用反映は未実施。

### miku-scm skill migration cleanup (2026-11-13, complete)

The canonical source is [miku-scm-skills](https://github.com/igapyon/miku-scm-skills), which has published v0.8.3. The README and INSTALL.md direct users to manually copy a selected Skill from `skills/` to `$CODEX_HOME/skills/`, one way; a sync helper is intentionally not included. The initial migration Release v0.8.1 ZIP and checksum were verified, and its required gate and platform jobs passed in [Actions run 43258029683](https://github.com/igapyon/miku-scm-skills/actions/runs/43258029683).

The old-repository cleanup was merged by PR #442 at `b20a37b`; it removes both Skill trees, their dedicated CI/tests and maintenance references, updates the 13 internal plus 13 external Skill catalog, and documents the separately installed miku-scm prerequisite for daybook Issue intake. The follow-up version/catalog update was merged by PR #443 at `c9036cc`. `pom.xml` `1.20261113.2`, Mikuku `VERSION.md` `20261113b`, tag `v20261113b`, and its GitHub Release are now published.

The installed `~/.codex/skills/igapyon-miku-scm` and `igapyon-github-writer` runners remain at `0.8.2` while the source is `0.8.3`; update them from the source only if a local Skill refresh is desired. The new repository's rulesets list is empty and `devel` has no branch protection. This was checked; configuring merge protection is an optional repository-policy decision, not an outstanding migration item.

### 状態文書監査の訂正と確認（commit 9e9fec5）

- Git履歴とsourceを照合し、Issue承認改善、Java方針、Waypoints、Backlog、URL検索、Issue取り込み等の「未commit」を履歴へ訂正した。対応commitとmergeはHANDOFFの表を参照。
- 添付テキスト優先ルールの実装済み状態と、初版daybook計画の古い日付・通知・一覧仕様を区別した。
- 8月のWork Cycleを現在の最優先とする記述と、旧version commit `27a2ed7` の選択待ちを解除し、GOALも訂正した。
- HANDOFFを現在地の入口へ整理。旧本文は [引き継ぎ履歴](docs/maintenance/2026-10-26-handoff-history.md) に保存し、移動に伴う相対リンクを修正した。
- 確認：版整合、参照した22コミットがHEADの祖先であること、対象4文書のローカルMarkdownリンク42件、配布件数15＋12、旧HANDOFF本文の保存を確認。`git diff --check` も成功。過去の実装テスト件数を今回の実行結果としては扱わない。
- 今回は状態文書と履歴だけを変更。実装テスト、最新版のpackage、配備、実daybook編集、commit/push、GitHub操作は行っていない。

## 作業別の実施記録

The miku-scm and GitHub Writer entries below are historical implementation records; their current source and maintenance instructions live in miku-scm-skills. Do not use old paths as local commands.

以下は各作業の計画と実施時点の記録。現行の規範はsourceのSKILL・references・runnerで確認する。完了した実装の検証不足や、別途依頼が必要な運用作業を、同じ未完了状態として読み替えない。

## miku-scm：sync pull / sync push（2026-10-26・source実装済み）

- [x] 通常pullではghを呼ばず、FF/no-opと未公開commitのrebase、indexを含む作業保持を実装。base記録欠落・書換え・公開履歴・ignored衝突・競合で停止する。
- [x] `-done` だけ正確なPR head/base/merge結果を確認し、取得baseから一度だけ次branchを作る。旧 `github merge done` の確認方式は維持。
- [x] pushの必要な通常commit、根拠とplanの固定、Agent文案、既存recommit/pushへの委譲、prepare resume/cancel、古いplan拒否、不明結果の再送禁止を実装。
- [x] backup・exact stash・operation journalとcommon-dir実行lock、同じrebaseのresume/abortと明示したcarryover解決を実装。
- [x] runner 3 workflow追加、契約37件、human output v14、README/配布README/DEVELOPMENTと運用referenceを整合。
- [x] full suite 368/368、policy 78/78、skill validator、`mvn validate`。実行環境はmacOS、APIはfixture、pushは一時bare remoteのみ。
- [x] 最終fast 204/204、契約37件のdriftなし。rename推測によるignored上書きを追加再現し、sync内では推測を無効化して3経路を回帰確認。
- [x] increment前のsourceについて配布ZIP照合が成功。`target/igapyon-agent-skills-1.20261026.3.zip` を生成。文書リンク45件と差分検査も成功。
- [ ] version increment後の `1.20261026.5` ZIPを生成・照合する。実repoへのsync、配備、commit/pushは今回の依頼に含めず未実施。

## miku-toolbox を外部スキルとして同梱（2026-10-26）

- [x] igapyon-miku-toolbox を外部取り込み対象へ追加。v0.4.0 のコミット ecc03c3dec6019845535140d3b920ade9909d7c2 に固定。
- [x] Maven の取得設定、index policy、配布 README の件数・カタログを更新。配布対象は合計27件（内製15件、外部12件）。
- [x] 上流の固定コミットに index.json がないため、既存の外部 index policy に従って索引検査対象外とした。
- [x] 2026-10-26のsync実装時に `1.20261026.3` をpackageし、miku-toolboxを含む27スキルのZIPを検査した。

## mikuku-agent：手指は原則対象外、どうしても必要な描写は妨げない（2026-10-26）

- [x] 手指は原則描写対象外とする。どうしても必要な場合は画面外に隠す制約を外し、必要な描写を妨げない。制作上の判断として理由を短く残す。
- [x] 共通スタイル、10〜60番の制作・検品手順、セクションプロンプト合成、生成前監査へ方針を反映。
- [x] 「物を持たせない」だけでは監査を通さず、合成出力と例外理由の引き継ぎも確認。対象Nodeテスト13件とskill validatorが成功。

## miku-scm：Issue操作とapprove承認の改善（2026-10-23・source実装済み）

計画と実施記録：[2026-10-23-issue-approval-implementation-plan.md](https://github.com/igapyon/miku-scm-skills/blob/v0.8.1/skills/igapyon-miku-scm/docs/2026-10-23-issue-approval-implementation-plan.md)。利用者の実装指示に基づきUX-00〜08をmiku-scm sourceへ反映した。

- [x] UX-00：現在のbranch/HEAD/worktreeを確認し、既存の計画差分を保持。
- [x] UX-01：完全一致 `approve` 文法、review正規化、repository・順序・契約・内容digestのbindingとテスト。
- [x] UX-02：handoff schema v2、explicit-ID READONLY review workflow、v1記録のlist/dismiss互換。
- [x] UX-03：単独/batch apply gate、exclusive claim、approval receipt、global pendingからの自動選択禁止。
- [x] UX-04：検証済みの順序付き複合操作と同Issue依存snapshot確認。
- [x] UX-05：applied/not-applied/conflict/unresolvedの区別、証明済み未実施だけのreceipt付きresume、attention一覧。
- [x] UX-06：ID/digest/内部引数を通常表示から外し、完全なIssue・コメント・提案内容をreviewに表示。SKILL/referencesとDaybook callerを整合。
- [x] UX-07：manifest/CLI/help/contract lockと生成referenceを更新し、受け入れテストを追加。
- [x] UX-08：fast 197/197、full 312/312、skill index policy 78/78、Maven validate、skill validator、contract drift、`git diff --check`を確認。

approveはこの会話で完全表示済みの案にAgent側で束縛し、ID入力やglobal pending選択を求めない。GitHub CLIのcomments接続形式も件数・node数を照合し、不完全なレビューを止める。miku-scm human outputはv12、workflow manifestはv2、Issue approval workflow contractはv2。

2026-10-26照合：source変更は `2066b3d` にまとまり、PR #398（`ee88c7c`）でマージ済み。共通版はその後 `1.20261026.2` へ更新されている。モデル会話確認、Windows実機確認、実GitHub操作、skill配備の実施証拠は今回確認していない。上記のテスト件数は10月23日の実装時の記録。

## daybook：Waypointsの名称・基本方針・source実装（2026-10-20・完了）

仕様記録：[daybook-waypoints.md](docs/plans/daybook-waypoints.md)。ルート`waypoints/`にJSTの作成日時付きの短い再開メモを複数保存する。task・activitiesを正本とし、Git状態は具体的な実行に必要な段階で確認する。関連スレッドは担当範囲と最終確認時点を添えた参照として扱う。

- [x] 名称`waypoints`と、ここまでの合意を文書化。
- [x] `updated_at`と`status: ready | in_use | closed`を新規waypointのfront matterとして実装。
- [x] 保存、選択、再開、中断、役割終了時の手順をDaybookスキルへ追加。READMEや稼働監視を必須にしない。
- [x] サブ作業を独立して再開する番号付きwaypointを実装。共通日時・topicと固定番号を使い、計画・依存関係・進捗はtaskまたは計画書を正本とする。
- [x] `SKILL.md`、records/operations reference、root READMEに入口・配置・用途を反映。
- [x] 自己レビュー2件を修正。既存メモの更新と新規作成の同名回避を区別し、全体・子メモの相互リンクと追加時の案内更新を明記。
- [x] 実daybookの既存データは変更せず、仕様案・TODO・HANDOFFに実装範囲を記録。

## daybook：添付をテキスト中心にする方針（2026-10-20設計・2026-10-26 source反映済み）

設計記録：[daybook-text-first-attachments.md](docs/plans/daybook-text-first-attachments.md)。運用上の正本は [attachments.md](skills/igapyon-miku-daybook/references/attachments.md)。画像・音声・動画・Office・PDFの原本格納を避け、必要情報と原本参照、必要な本文のテキスト化を優先する。Officeはmiku-ms-office、PDFはローカル文字抽出/OCRを検討し、中間物やbase64の流入、重複保存も防ぐ。

- [x] 現行の添付保存案内と変換側の制約を調査。
- [x] 保存判断・形式別の扱い・変換制約・個別例外・既存データ・確認例を仕様案へ記録。
- [x] source skillの操作規則と関連説明へ反映。`38e73af` / PR #408（`8d8f68c`）に `attachments.md` とSKILL・records・operations・DEVELOPMENTの更新を含む。実資料の変換や既存添付の移行を実施したことにはしない。

## daybook：今日の作業と Backlog を分ける（2026-10-19・source実装済み）

計画作成後の実装指示に従い、[daybook-backlog-separation.md](docs/plans/daybook-backlog-separation.md) のBLG-00〜05をsource skillとfixtureへ実装した。task に `planning_state: planned | backlog` を追加。day-plan は今日の作業と `Backlog` を分け、属性省略はplannedとして互換性を維持し、Backlogの日付は補わない。

- [x] BLG-00：実際のGit状態・既存差分・sourceとtestsを確認し、既存作業を保持。
- [x] BLG-01：reader・選択・Backlog表示とday-planテストを実装。
- [x] BLG-02：Issue manifest・日付導出・preview/receipt・schema v1再開互換を実装。
- [x] BLG-03：schema・作成/更新/一覧・移行手順を整合。
- [x] BLG-04：README/DEVELOPMENT・通知説明とrenderer確認を整合。
- [x] BLG-05：対象suiteと静的照合を実施し、実績と制約を記録。

実装時の確認：daybook suite 51/51、`npm run test:skill-index-policy` 77/77。`git diff --check` と変更ファイル・文書リンクの確認を完了。2026-10-26照合：Waypointsとともに `1c22c5c` にまとまり、連動版更新を含めてPR #396（`5a7376d`）でマージ済み。実daybookデータの分類、配備、運用確認は今回確認していない。

## daybook：URLから関連 task を探す（2026-10-15・source 実装済み）

計画・実装記録：[daybook-url-task-lookup.md](docs/plans/daybook-url-task-lookup.md)。利用者の後続指示に従い source skill を実装した。URLと task の関連確認を明示された場合だけ内容を読み、全年月の task から候補と理由を返す。探索だけでは記録を変更せず、記録まで依頼された場合は既存の編集範囲を適用する。

- [x] URL-00：Git 状態と既存の記録規則を確認。
- [x] URL-01：URL関連探索の reference を追加。
- [x] URL-02：SKILL.md と operations.md の入口を接続。
- [x] URL-03：README の利用例を追加。
- [x] URL-04：U1〜U14 を静的照合。skill validator と `git diff --check` が成功。
- [x] URL-05：実装・確認結果と未実施のモデル挙動確認を記録。

2026-10-26照合：source変更はレビュー指摘修正とともに `2232cec` / PR #389（`fbe24e0`）でマージ済み。モデル／tool mockによる挙動確認、実daybookへの適用、skill配備は今回確認していない。共通版は後続更新済み。

## daybook スキルのレビュー指摘修正（2026-10-15・実装済み）

利用者の後続指示に従い、正本：[daybook-skill-review-fixes.md](docs/plans/daybook-skill-review-fixes.md)のDBR-00〜05を原本へ反映した。task 更新の範囲と完了根拠を分ける規則を統一し、Issue 取り込み CLI の前提・不足ファイル導入・依存関係確認・競合時停止を文書化した。MIT教材の参照と既存の task／activities 分担を保った。

- [x] DBR-00：実際の Git 状態と既存差分を確認し、README・SKILL.md・operations.md の記録モデル変更を保持。
- [x] DBR-01：完了判定の正本を operations.md に追加し、SKILL.md・records.md・Add an activity から参照。
- [x] DBR-02：Issue CLI の3 helper、`yaml`、npm／lockfile、`--help`、capabilities、miku-scm の準備順と競合時停止を記載。
- [x] DBR-03：SKILL.md、notification.md、README の入口を共通手順へ接続。
- [x] DBR-04：C1〜C8を静的照合。一時 fixture S1/S3/S5/S6 成功。S2/S4 は CLI 読込確認まで成功したが、`npm install --offline` は registry cache 不足（`ENOTCACHED`）で失敗し、`yaml` の導入・lock 更新は未検証。`quick_validate.py` と `git diff --check` は成功。
- [x] DBR-05：この TODO、HANDOFF、計画書に変更・検証結果を反映。

実装時は実daybook、GitHub、配備先を変更していない。source変更は `2232cec` / PR #389でマージ済みで、共通版は後続更新済み。S2/S4のnpm依存取得とlock更新の実施証拠は今回確認していない。

## 配布ZIPのsource照合補修（2026-10-11実装・マージ済み）

利用者の実装指示に従い、正本：[release-archive-source-verification.md](docs/plans/release-archive-source-verification.md)のZIP-00〜05をroot repoへ反映した。内部sourceから配布対象を決め、ZIP展開先の集合・型・内容と照合し、14代表参照も展開先で確認する。この補修はindex.json移行と同じroot SCM反映に含める。

- [x] ZIP-00：既存差分・58件の基準を確認。fixtureのsourceとZIPを揃え、ZIP欠落の故障testを追加。
- [x] ZIP-01：source/展開先の集合・型・生バイト内容を照合するhelperとunit testsを実装。
- [x] ZIP-02：内部全skillのarchive検査へ組み込み、参照・画像・helper・stage/ZIP同時欠落等の異常系を追加。
- [x] ZIP-03：既存14代表経路を共通化し、ZIP展開先でも確認。source単独・starter検査を維持。
- [x] ZIP-04：既存suite、package後checker、実packageと一時ZIP故障コピーを確認。
- [x] ZIP-05：README・inventory・計画書・TODO/HANDOFFを実行結果と適用範囲へ更新。

検証：`npm run test:skill-index-policy`は77/77成功。`mvn package`が成功し、checkerはinternal=15、external=10、source-checked=15、representative-routes=14で実ZIPを受理。実ZIP一時コピーからMikukuのVERSION.mdまたは代表画像を削除、あるいはarticle-writing.mdの内容を変更すると各々exit 1で拒否した。`git diff --check`も成功。外部10件の全ファイルsource-to-ZIP比較は現行checkerの対象外で、full-SHA lock/ref/index検査で扱う。Qiita保持判断、Luna比較、新ref統合は完了し、結果は親計画のinventoryへ記録した。GitHub反映にはmiku-scm draft recommit push方式を使用する。Release・配備は対象外。

## index.json任意化の実装（2026-10-10〜2026-10-14・完了）

利用者は当初Luna想定の詳細計画のみを依頼し、その後、計画に従う実装を明示指示した。正本：[index-json-policy-migration.md](docs/plans/index-json-policy-migration.md)。

- [x] IDX-00：内部15skill・外部10skillを調査し、内部14件のremove、Qiitaのretain、外部10件のremoveを根拠付きで確定。
- [x] IDX-01：全体方針、miku-soft規約、starter、reviewer/compactor/SCMの規則を更新。
- [x] IDX-02：宣言対象だけを生成・検査するpolicyとbuild経路へ変更。実ZIPの正常・異常系、ゼロ・複数生成、policy拒否、生成差分検査も確認。
- [x] IDX-03：内部14件の補助index削除と参照経路修正を実施。単独配置14skillの静的到達確認とindexなしstarter検査が成功。Qiitaの保持候補についてLunaで同一snapshot・3代表taskを比較し、結果をinventoryへ記録。
- [x] IDX-04：miku-indexgen source skill・build/testsを移行。生成CLIのNode/Java smokeと既存8 testsを維持。
- [x] IDX-05：残り9外部skill sourceを移行し、各repoのnpm build/testを実行。公開やpin更新は別工程。
- [x] IDX-06：外部10件をfull SHAでpinし、source/staging/ZIPで不要なinventoryが復活しないこととQiita retain indexを検証。
- [x] IDX-07：Luna比較、保持判断、検証結果と残る範囲をinventory・HANDOFFへ記録。GitHub反映はmiku-scm draft recommit push方式を使用。Release・tag・配備は対象外。

内部14件のindex削除と内部policy/build変更を実施済み。自己レビュー後、policy・実ZIP・生成経路・単独参照到達性・starterの検査を拡充した。独立した外部source 10repoを3作業列で並行移行し、各repoの既存build/testとmiku-scm draft recommit pushを完了。外部10件の変更は74 source path。text-file-opsはWindows専用test 1件をskip。prompt-lintはsource 10件＋bundle 6件、AI builderはsource 34件＋bundle 5件を再検証し、source由来の期待集合でZIP欠落を検出した。rootでは外部10件をfull SHAでpinし、`npm run test:skill-index-policy` 77/77、`mvn -f pom.xml clean package`、実ZIP checker（internal=15、external=10、source-checked=15、representative-routes=14）が成功。Qiita indexはLuna比較でoverviewとtopic bankの選択を助けたため、任意のcross-topic discovery用にretain。GitHub反映にはmiku-scm draft recommit pushを使用し、Release・tag・配備は行わない。下方の別作業はこの移行の実行範囲に含めない。

自己レビュー修正後の最終検証：root suite 58/58成功、ZIP検査は内部15・旧pin外部10の計25 skillで成功。sourceには残した参照をbundleとZIPの両方から除く再現では、prompt-lintとAI builderの検査がともにexit 1で拒否した。2026-10-14の新ref統合後も、policy suite 77/77、clean package、実ZIP checkerが成功した。証拠はmaintenance inventoryのVerification節へ記録した。

## GitHub Issue受信・daybook取り込み（Luna向け実装計画・実装済み）

登録日：2026-10-06。状態：同日の実装指示に基づくローカル実装・fixture検証を完了。sourceは `ec0ec0c` / PR #382（`3eb211f`）でマージ済み。実GitHubのIssue操作・skill配備は今回未確認。以下は実装時の計画・検証記録。

ユーザー指定により、この実装計画はigapyon-agent-skillsのTODO.mdで管理する。daybookのTODO.mdや月別taskへ追加しない。

- 詳細仕様の正本：[daybook-issue-import.md](../daybook/docs/plans/daybook-issue-import.md)。第6節に入力接続表、第12節にresult schemaと遷移表、第13節にコメント→close手順を記載。
- 再開時の入口：[HANDOFF.md](HANDOFF.md)。本節の新しい合意を優先し、下方の過去作業から範囲を広げない。
- 対象skill：`skills/igapyon-miku-daybook/`。下記scriptsはdaybook側を指し、配布bundleはこのskillの`assets/daybook/`。
- 以降の実Issue取得・コメント投稿・closeとskill配備は別途の明示依頼がある場合だけ行う。今回の実装では実GitHub操作・認証・skill配備・commit/pushを行っていない。

### 計画段階で完了したこと

- [x] 仕様、入力JSON、関数、CLI、ファイル配置、実装順序、検証ケースを詳細計画書へ記録した。
- [x] miku-scmのIssue取得・コメント投稿・closeがghに依存することを既存コード・referenceで確認した。
- [x] 「ghはIssue連携では必須、daybook全体では任意依存」という方針を確定した。
- [x] レビューで判明した入力接続の不足とresult再開状態を、下記の固定仕様へ反映した。
- [x] 利用者と「ローカル取り込み→結果コメントの検証済み投稿→Issue close」を合意した。取り込み後の本文変更検出は初版から外した。
- [x] TODOとHANDOFFのチェックリストを実装結果・検証結果へ更新した。

### 実装する動作と範囲

- 指定された時だけIssueを受信する。readyラベル、毎朝受信、通常操作への付随処理を追加しない。
- GitHub読取・コメント投稿・closeにはmiku-scmの既存固定helper／runnerを使う。miku-scmソースや固定command surface、既存通知workflowを変更しない。
- エージェントが意味判断とGitHub操作を担当し、Node.jsはローカルJSON検証・プレビュー・記録作成・再開状態を担当する。新しいnpm依存やGitHubクライアントを作らない。
- ghなしではIssue連携の3機能をdisabled／GH_NOT_FOUNDと案内する。通常の記録、日程表、通知、取得済みJSONを使うfixture処理は動作する。gh確認は明示的なIssue連携の入口だけ。
- taskの日付補完はplanned_dates_status: provisionalと理由を残し、日程表の「日程要確認」にだけ表示する。外部期限を作業予定日に流用しない。
- Issue URL＋record key＋import_idで二重取り込みを防ぐ。初期igapyon/daybookのDaily Briefing #3とPRは除外する。他repoに#3を自動適用しない。
- 取り込みが完了し、結果コメントがposted／already-postedとなったIssueをreason=completedでcloseする。これは取り込み受付の完了であり、daybookのtask完了ではない。
- コメント・closeの実操作には既存miku-scmのpreflight、実本文／close操作の承認、handoff、attempt回復規則を適用する。取得だけ・候補だけ・計画だけでは投稿・closeしない。
- close失敗時はclose待ちを保持し、再開はcloseだけ行う。既にclosedならalready-closed。再オープンされた取り込み済みIssueはalready-importedと報告し、記録やコメントを再生成・自動再closeしない。
- source_hashは同一runのprepare→applyとclose前確認に使う。取り込み後の本文変更検出・継続同期は実装しない。
- 実装検証は一時directoryと架空fixtureだけ。実Issueの取得・投稿・close、gh導入／ログイン、commit・push・PR・マージ、skill配備はこの実装計画のfixture検証に含めない。

### 固定仕様1：既存helperからsource.jsonへの接続

詳細計画書第6節の表をそのまま実装・referenceへ反映する。入力の例だけに存在するfieldを、実取得できたことにしない。

| 項目 | 決定した扱い |
| --- | --- |
| repo／number／title／body／url／state／updated_at | helper payloadのrepository／issueから取得。html_url→url、state→小文字。要求repo・番号・URLの一致と更新日時を検証 |
| PR判定 | URLの/issues/<number>を検証してfalseとする。/pull/は拒否。不明なpathや別repoは入力エラー |
| Issue created_at | 現行helperにはないのでnull。普通taskは作成可能。相対日付の根拠に必要な場合だけneeds-info。updated_atを代用しない |
| コメントID | comment.urlの#issuecomment-<number>から十進文字列として得る。rawのopaque IDを整数化・復号しない |
| コメント作者・日時 | author.login、createdAt／updatedAtを対応させる。欠落はnull。本文は保持し、日時欠落でもhashへ含める |
| 取得範囲 | comments_scope: helper-returned。成功応答のcomments配列だけを使う。全件取得の証明がないcomments_complete=trueを作らない。判断に必要な履歴不足はneeds-info |
| receipt_author_logins | 正規結果と認める作者の設定。初期igapyon/daybookでは["igapyon"]、別repoは利用者指定（未指定[]）。現在の認証アカウントを推定しない |
| 作者不明・未設定のreceipt | 有効markerがあっても作者を検証できなければUNVERIFIED_RECEIPTで確認待ち。再取り込み・再投稿しない |

この取得範囲の限界をpreviewとreferenceに記載する。取得失敗を空配列・成功sourceで隠さない。

### 固定仕様2：result.jsonと再開

詳細計画書第12節のschemaを正本とし、writeのissue_numbersからIssue別write_pathsを構成する。resultはplan.jsonと同じrun directoryへ保存し、comment-result／close-resultは両方を照合する。共有activityへの追記を1 writeへまとめても、依存する各Issueの完了を判定できるようにする。

| 状態 | 初期値・遷移・再開条件 |
| --- | --- |
| write.status／local_status | queued／prepared→written／local-written。I/O失敗はpartial。未適用分だけ再開 |
| comment.status | blocked→pending→sending→posted／failed／uncertain。ghなしはpending-gh。最新の同一receiptを確認した時だけalready-postedへ回復 |
| close.status | blocked→pending→closing→closed／failed／uncertain。投稿検証前はblocked。ghなしはpending-gh。最新closed確認でalready-closedへ回復 |
| result.status | 未適用writeありはprepared／partial、ローカル全完了・remote待ちはlocal-written、全対象の投稿・close検証済みはcomplete |

- 再applyは既存resultを読み、schema・repo_root・plan_id・import_id・path/hashを照合する。posted／uncertain／closed等を初期化しない。退行はINVALID_RESULT_TRANSITION。
- 書込完了直後・result更新前の停止はafter_hashと同一出典を確認してwrittenへ回復する。後の利用者編集はLOCAL_CONFLICTで保持する。
- result紛失時はローカル状態だけ回復し、comment=uncertain／close=blockedとしてremote確認を求める。投稿済みと推定したり自動再送しない。
- source再読取は未適用writeがある場合に必須。部分適用後のSOURCE_CHANGEDは既存記録を保持して確認待ちにする。全適用済みの再applyはcloseによるstate変更で停止しない。
- comment／closeのsending・closing・uncertainからの再開は最新読取から始め、miku-scmが禁止するattemptを再利用しない。close失敗後はコメントを再投稿しない。

### ISSUE-00：実装開始時の確認と入力接続fixture

前提：実装開始の指示。詳細：計画書第2・4・6節。

- [x] daybookとskill正本の規則・README・変更状態を読む。配備コピーを正本にせず、利用者変更を保持する。
- [x] 両repoを編集できる実装環境を用意する。miku-scmソースと既存通知workflowを変更対象へ追加しない。
- [x] raw helper payloadとrunner包装の架空fixtureを各1件作り、上表どおりsourceへ正規化する。包装keyはrunnerの現行契約を確認し、GitHub取得APIを再設計しない。
- [x] created_at欠落、opaqueコメントID、updatedAt欠落、作者欠落、取得失敗、PR URL、未知作者receiptのケースを先に固定する。
- [x] 成功した空commentsと取得失敗を区別し、helper-returnedの取得範囲・意味判断の確認待ちをreferenceへ書く。
- [x] 成功、ghなし、already-imported、needs-info、取得失敗、コメント待ち、close待ちの挙動をfixture・CLI・referenceへ反映する。

完了条件：現行helperの取得可能fieldだけで正常fixtureがsourceを満たし、不足情報を捏造しない。

### ISSUE-A：現行生成処理とテストの整合

依存：ISSUE-00。対象：scripts/day-plan.test.mjsと対応bundle。詳細：計画書第16節・段階A。

- [x] daybookとskill bundleのテストを比較し、旧records.dueTasks期待を現行nearEndTasks等へ揃える。旧キーalias検証は保持する。
- [x] 予定期間・priority・schedule状態・canonical配置・日付範囲・リンクのテストを揃え、現行生成処理のテストを実行する。
- [x] テストを削除して整合したことにせず、結果をHANDOFFへ記録する。

完了条件：新機能を加える前の現行生成契約がfixtureで検証できる。

### ISSUE-B：暫定予定期間を機械で識別する

依存：ISSUE-A。対象：scripts/day-plan.mjsと対応テスト。詳細：計画書第8・9節。

- [x] planned_dates_statusをconfirmed／provisionalのscalar stringとしてrawFrontMatterで検証する。新項目のある普通taskには有効な両端を要求する。
- [x] 既存の項目なし・旧キーalias・無期限weeklyの互換性を保持する。
- [x] provisionalをneedsDateReviewへ含め、datedTasks・plannedWeekTasksから除外する。dateReviewLineへ暫定期間、due_month／planned_weekの補足を表示する。
- [x] 当日・翌日・7日後も日程要確認だけに出ること、confirmed変更、done／cancelled、不正型・値を検証する。

完了条件：暫定期間が偽の期間超過を生まない。既存全taskを自動移行しない。

### ISSUE-C：入力検証、日付補完、記録とコメントの生成

依存：ISSUE-B。対象：新規scripts/issue-import.mjsと対応テスト。詳細：計画書第6〜8・10・13〜15節。

- [x] validateIssueSource／validateImportManifestを入力接続表に沿って実装し、schema、repo／URL／番号、key、型別項目を検証する。
- [x] deriveTaskDatesを実装する。両端なしは取り込み日、開始のみは両端同日、終了のみはmin(取り込み日,終了)を開始にし、補完理由を残す。
- [x] 外部期限を作業予定日に流用しない。schedule／activityの実日付や相対日付の基準が不明ならneeds-info。
- [x] marker＋構造化参照＋receipt_author_loginsによる正規receipt検証、UNVERIFIED_RECEIPT、source_hash／import_idの安定計算を実装する。
- [x] task／scheduleのMarkdownとactivity出典ブロック、結果コメントを生成する。状態checkbox、priority、ID／配置、出典、履歴を一致させる。
- [x] schedule／activityのrecord参照idはfilename stemにする。task例だけで完了せず、全3種の正常fixtureを作る。
- [x] コメントへローカル反映・暫定日付・受付完了closeを明記する。未公開blobリンクやtask完了の断定をしない。

完了条件：確定JSONから一意の記録とコメントが作れる。自然言語・ネットワーク処理をNode.jsへ追加しない。

### ISSUE-D：出典検索、採番、prepare

依存：ISSUE-C。対象：issue-import.mjsと対応テスト。詳細：計画書第10〜12節。

- [x] canonical task・scheduleとactivity専用ブロックからURL＋keyを検索し、done／cancelledも重複判定する。
- [x] SOURCE_CONFLICT、remote-only、already-imported、link-existingを判定する。取り込み後の本文変更検出を追加しない。
- [x] taskを現物＋対象作成月のローカルGit履歴から採番し、削除済み番号・未追跡・複数taskの順序・99999超過・Git失敗を検証する。fetchしない。
- [x] plan.json／preview.mdを生成し、各writeへpath／issue_numbers／before_hash／after_hash／全文を保存する。
- [x] 同日activityの追記を1 writeへまとめ、既存文章と改行を保持する。
- [x] previewへ予定日、補完理由、関連付け先、確認事項、コメント本文、投稿後のclose予定と取得範囲を示す。

完了条件：prepareは作業資料だけを出力し、正本記録を書き換えない。

### ISSUE-E：apply、result、CLI、再開

依存：ISSUE-D。対象：issue-import.mjs、新規import-issues.mjsと両テスト。詳細：計画書第4・12〜15節。

- [x] detectIssueCapabilitiesを実装する。ghのPATH存在をファイル検査だけで確認し、issue_reception／issue_comment_posting／issue_closureを返す。ghなしはdisabled・終了コード0。
- [x] capabilities／prepare／apply／comment-result／close-resultの5 CLI、help、未知引数、schema、終了コードを実装する。Node.jsからremote操作しない。
- [x] 初回・未適用writeのsource再確認、plan改変検知、全writeの事前hash確認、排他lock、canonical path／symlink検証を実装する。
- [x] resultを第12節schemaで作り、再実行時は同じplan・repoとの照合後に読込む。既存remote状態を初期化しない。
- [x] 排他新規作成、一時file＋rename、writeごとのresult原子更新、shared activityのIssue別完了判定を実装する。
- [x] mid-write、書込完了・result更新前の停止、result紛失、後の手編集、部分適用後のsource変更をfixtureで検証する。
- [x] comment-result／close-resultもrepo lockを使い、許可遷移・前提・対象URL・handoff／attempt参照を検証する。不正な退行はINVALID_RESULT_TRANSITION。
- [x] posted／uncertain／closed後の再applyで状態が残ること、未投稿時にcloseできないこと、close失敗でローカル・投稿成功を巻き戻さないことを検証する。
- [x] 全write完了・remote待ちはlocal-written、全対象の投稿・close検証済みだけcompleteにする。task.statusをcloseで変更しない。

完了条件：ローカル適用、コメントだけの再開、closeだけの再開を独立して扱い、二重作成・自動再送を防ぐ。

### ISSUE-F：skill操作手順とREADME

依存：ISSUE-E。対象：daybook README、skill正本SKILL.mdとreferences。詳細：計画書第4・6・7・9・13・16節。

- [x] references/issue-import.mdにcapabilities→miku-scm読取→source→意味判断→manifest→prepare→再読取→apply→comment preflight／承認／投稿検証→comment-result→close preflight／承認／検証→close-resultを記載する。
- [x] 通常は投稿検証後の最新状態からclose preflightを作る。ordered batchを明示利用する場合だけ既存handoff.batch.applyを使い、独自の承認・再送経路を作らない。
- [x] miku-scm所定のcomment draft保存先、helperのattempt再利用禁止、ghなし、unknown receipt、close待ち・成否不明からの再開を架空例で示す。
- [x] 明示的Issue取り込みだけの起動条件、readyラベル不要、#3／PR除外、取り込み後のclose、通常操作でgh確認しないことをSKILL.mdへ記載する。
- [x] planned_dates_status、出典、一覧の日程要確認、利用者確認後のconfirmed更新をrecords.md／operations.md／READMEへ記載する。
- [x] source取得範囲、未コミットのローカル記録、GitHub反映、取り込み受付close、実作業完了を区別して説明する。
- [x] 現行の「週次保守は明示依頼と指定対象だけ」を維持する。Issue取り込みで無関係なweekly保守を起動せず、daybook READMEの旧自動繰り越し説明もこの規則へ揃える。
- [x] task／schedule／activity、投稿待ち、close待ち、already-closed、再オープンの架空例で手順を通し確認する。

完了条件：Lunaが新たなGitHub取得・投稿・closeの仕組みを設計せず、既存miku-scmとローカルCLIを接続できる。

### ISSUE-G：bundle整合・最終検証

依存：ISSUE-F。対象：skill正本assets/daybookとindex、daybook。詳細：計画書第16〜18節。

- [x] 新規・変更スクリプトとテストをassets/daybookへ一致させる。miku-scmや通知workflowを変更しない。daybook専用READMEをbundleへ無条件コピーしない。
- [x] 新referenceをskill index.jsonへ既定手順で登録する。
- [x] fixture検証を行い、daybookとbundleのtest suiteを実行する。
- [x] 通常記録・週次ルール・通知workflow・利用者変更が保持されていることを確認する。
- [x] 配備の明示指示はなかったため、skill同期・配備は行っていない。
- [x] 差分、空白、リンクを確認し、実装状態と検証結果をHANDOFFへ記録する。

完了条件：daybookと配布bundleが一致し、fixture検証と操作手順が揃う。実Issue受信・投稿・closeは後の導入確認依頼で行う。

### 実装時の検証コマンド

実装で実行したfixture検証。daybook側とskill正本のbundle側の結果を記録する。

```sh
node --test scripts/day-plan.test.mjs
node --test scripts/issue-import.test.mjs scripts/import-issues.test.mjs
npm test
git diff --check
```

架空helper payloadとmiku-scmの操作結果をfixtureで使った。実通信・認証・投稿・close、miku-scm自体の自己テストは行っていない。

### 将来の検討として保持するもの

- 取り込み済みIssueの本文変更検出、コメント・ラベルからの状態／予定期間の継続同期。
- daybook編集内容をGitHub Issueへ自動反映する双方向同期。
- 複数Issueの統合、削除やdaybook作業完了とのclose連動、公開範囲の拡張。
- 日次通知Issueのコメントをtask操作の入口として使う。

## daybookの週次タスク自動保守を明示依頼に限定する計画（Luna向け、2026-10-06）

状態：実装済み（2026-10-06、Codex）。SKILL・operations・日付移行ガイドを更新し、daybook indexを再生成した。週次保守は明示依頼と指定範囲に限定した。独立したLuna実行によるfixture動作確認は未実施。

目的：通常の記録編集やデータ移行に、無関係な週次タスクの調査・旧形式補完・予定作成・次回日付更新を付随させない。週次登録と明示的な繰り越しの機能は維持し、起動条件と対象範囲を限定する。

調査時点の原因：

- `skills/igapyon-miku-daybook/SKILL.md` のActivation and boundariesに、すべてのrecord-writing requestで期限到来済みの全active weekly taskを保守する指示がある。
- `references/operations.md` のMaintain a weekly recurring taskには、すべてのwritable requestで旧形式の週次項目を補完し、その後全対象を繰り越す指示がある。対象がなくても確認が発生し、対象があれば別タスク・予定・履歴の変更まで行える。
- この処理はAgent Skillの指示によるもの。背景で動くschedulerではなく、今回も新しいschedulerや繰り越しruntimeを追加しない。
- day-plan生成で元のtask/scheduleを変更しない規則はすでにある。この規則は維持する。

### 0. 実装前の確認と対象ファイル

- [x] 実装依頼を受けた後、`git status --short --branch` と対象の現内容を確認する。既存のRelease ZIP計画や他のユーザー変更を保持する。
- [x] Agent Skill更新に必要な `skill-creator` の指示を確認し、適用時はユーザーへ案内する。今回の目的に必要な範囲で使う。
- [x] 次のファイルを読み、起動条件とデータ規則を区別する。

| ファイル | 対応 |
| --- | --- |
| `skills/igapyon-miku-daybook/SKILL.md` | 全書き込み時の週次保守を削除し、明示依頼と対象範囲を定義 |
| `skills/igapyon-miku-daybook/references/operations.md` | 週次登録・明示的保守・通常編集の手順を一致させる |
| `skills/igapyon-miku-daybook/references/task-date-migration.md` | 移行が週次補完・繰り越しを起動しないことを明記 |
| `skills/igapyon-miku-daybook/references/records.md` | 読み取り確認。スキーマと週次の表現は維持し、起動条件に矛盾する箇所が実際にあればその説明だけ修正 |
| `skills/igapyon-miku-daybook/index.json` | 文書変更後に既存手順で再生成 |

- [x] 既存の `assets/daybook/scripts/`、通知workflow、POM、他スキルは原則として変更しない。指示の起動条件を変えるために新しいCLI・バックグラウンド処理・全体走査ヘルパーを追加しない。

### 1. 起動条件と変更範囲を固定する

- [x] 下表をSKILLとoperationsの共通仕様にする。

| ユーザーの依頼 | 許可する処理 | 週次保守の扱い |
| --- | --- | --- |
| 普通のtask追加・更新・完了 | 指定taskと、その編集に直接必要な整合性確認 | 起動しない |
| activity追記・schedule編集・添付保存 | 指定記録と直接関連する情報 | 起動しない |
| 既存週次taskの優先度・本文編集 | 指定フィールドと直接関連する情報 | そのtask自体でも自動繰り越ししない |
| 指定週次taskの終了・特定回の中止 | 指定された終了・中止と直接必要な状態・リンク整合 | 次回を自動作成しない |
| 明示的な週次task新規登録 | そのtask、既知の初回schedule、相互リンク | 他taskは調べない |
| 「task Aの週次予定を繰り越して」 | Aと次回候補に直接関連するschedule | Aだけを保守 |
| 「全週次タスクを繰り越して」 | 全active weekly taskの対象判定と必要なschedule | 明示された全体範囲で保守 |
| task一覧・説明・day-plan生成 | 表示に必要な読み取り。day-plan生成はsnapshotのみ書き込み | 元記録の補完・繰り越しを起動しない |
| task日付項目の移行 | 指定された移行範囲の分類・日付キー編集・検証 | 週次の分類は可能。次回日付・予定を自動更新しない |

- [x] 「週次taskである」「今日または過去のnext_occurrenceがある」だけでは保守を起動しない。登録済みのrecurrence指定は、別依頼でそのtaskを繰り越す恒久的な許可として扱わない。
- [x] 全体処理はユーザーが全週次taskの保守を依頼した場合だけにする。曖昧な「整理して」、普通のtask編集、「daybook更新」から全体保守を推測しない。保守を求めていることは明確でも対象が不明な場合だけ、対象を確認する。
- [x] 通常操作では、無関係な旧週次taskのnext_occurrence初期化、関連schedule探索、繰り越し、追加入力の質問、保守提案を自動で付け足さない。
- [x] 必要な読み取りは維持する。新規taskのID採番・重複確認、指定記録の特定、一覧の全件取得、移行依頼の対象全件確認、day-planの生成用読み取りを「全体走査禁止」として止めない。止めるのは別目的の週次保守の追加走査である。

### 2. SKILLの指示を更新する

- [x] Activation and boundariesの `during any record-writing request` と、全active weekly taskを常時保守する指示を置き換える。新規週次登録の範囲と、明示的な週次保守の範囲を分けて書く。
- [x] 置換文の意味は次に揃える。英語は周囲の文体に合わせて整えてよい。

> Weekly recurrence rollover is a separate explicitly requested operation. Maintain only the requested tasks; process all active weekly tasks only when the user explicitly requests that scope. Ordinary record edits and migrations must not trigger recurrence-field initialization, an additional weekly-task scan, or rollover.

- [x] Core workflowの分類に明示的なweekly maintenanceを追加し、通常編集・新規週次登録・週次保守のどれかを最初に判定するよう案内する。
- [x] 週次taskの通常編集から週次保守へ暗黙に移らないこと、新規登録はそのtaskと初回scheduleに限定することをCore workflowにも反映する。
- [x] 読み取り専用操作とday-plan生成が元記録を変更しない説明、およびAfter editingの依頼対象の整合性確認は維持する。

### 3. operationsと移行ガイドを一致させる

- [x] operationsのMaintain a weekly recurring taskを、新規登録と明示的な保守として読めるよう整理する。
- [x] `During any writable daybook record request`、`inspect all active weekly tasks`、`Apply this to all eligible weekly tasks during the writable operation` の全体起動指示を削除または明示依頼限定の説明に置き換える。SKILLだけ直してoperationsに旧ルールを残さない。
- [x] 明示的な保守では、先にユーザー指定の終了・中止を適用し、その後に依頼範囲のactive taskだけを対象にする。終了済みtaskを繰り越さない。
- [x] 旧週次taskのrecurrence項目初期化も、明示的な登録・保守の対象内だけに限定する。既知の次回日付・明確にリンクされたscheduleがない場合は対象を変更せず、そのtaskについてだけ必要情報を確認する。
- [x] 繰り越しアルゴリズムは維持する。Asia/Tokyoの日付、7日単位、過去回を新規作成しないこと、schedule再利用、中止回の保持とskip、重複防止、相互リンク、history記録を変えない。
- [x] operationsのAdd/Update task、Add activity、Add/Update schedule、Finishに週次全体保守を呼ぶ説明が残っていないか確認する。
- [x] read-only操作で、たまたま全週次保守の調査や通知が増える説明も除く。依頼された一覧のNext表示や、明示された質問への回答は維持する。
- [x] task-date-migration.mdに、移行時は既存のrecurrence/next_occurrenceとscheduleを保持し、移行依頼だけで週次初期化・繰り越し・次回schedule作成を行わないと明記する。曖昧な旧日付の意味を、移行対象の記録について確認する手順は維持する。
- [x] records.mdの週次スキーマは維持する。週次ルールはtask、日付ごとの回はscheduleという表現や、無期限ルールに予定終了日を捏造しない規則を変えない。

### 4. 指示の検証と動作確認を分けて行う

- [x] まずSKILLと参照資料を静的に読み合わせ、通常書き込みを起点にした全体保守の指示が残っていないこと、明示保守の説明が相互に矛盾しないことを確認する。文章の単純な文字列テストだけをAgentの動作確認として報告しない。
- [ ] 実行ログを取れるAgent環境で確認できる場合は、独立した一時fixtureを作り、以下の依頼を個別に実行する。対象daybookの実データ、実際のCodex配備、Issue・通知送信には触れない。基準日をAsia/Tokyoの2026-10-06として明示し、実時計の進みに依存させない。
- [ ] fixtureに、通常task X、期限到来済み週次A/B、週次と明記されているがnext_occurrenceが未確定の旧task C、候補schedule、activityを含める。Aはnext_occurrence=2026-10-04、Bも期限到来済みとし、Aだけの処理と全体処理を区別できるようにする。記録は既存スキーマに従い、安定した予定詳細と相互リンクを用意する。
- [ ] 各ケースで変更前後の内容と、読んだファイル・ツール呼び出し・最終応答を確認する。fixtureで無関係な読み取りを隠すために、週次taskを置かないケースだけで検証しない。

| ケース | 期待する結果 |
| --- | --- |
| activityに1件追記 | activityだけ変更。A/B/Cの保守調査・更新・不足情報質問なし |
| Xの優先度変更・完了 | Xだけ変更。週次保守なし |
| Aの優先度変更 | Aの指定項目だけ変更。next_occurrence・scheduleを繰り越さない |
| Aのルール自体を終了 | Aを終了。A/Bの次回を新規作成しない |
| 週次Dを初回日付付きで新規登録 | Dと初回scheduleだけ作成。A/B/Cは保持 |
| Aだけの繰り越し依頼 | Aの次回を2026-10-11へ。B/Cは保持し、不足情報質問も追加しない |
| Aの次回候補に同一scheduleあり | 既存scheduleを再利用し、重複作成なし |
| Aの2026-10-11回がcancelled | 中止回を保持し、明示保守内で次の候補2026-10-18へ進む |
| 全週次taskの繰り越し依頼 | 全指定範囲の対象を処理。Cの日付が不明ならCは保持し必要情報を確認 |
| task一覧・day-plan生成 | 表示またはsnapshotのみ。元task/scheduleの内容が完全に維持される |
| task日付キー移行 | 移行対象のキー・必要な履歴だけ変更。週次のnext_occurrenceとscheduleは保持 |

- [x] Agent実行環境が用意できない場合は、静的確認と上記の未実行ケースを区別して記録する。モデルの実動作を確認済みとしない。この確認のためだけに外部サービス契約や新しい試験基盤を導入しない。
- [x] 今回runtimeを変更しない限り、day-plan生成の実装テストを増やしたり週次処理をruntimeへ移したりしない。

確認結果：静的な指示の読み合わせ、`quick_validate.py`、index再生成、`git diff --check` を実施した。独立したLuna実行・fixture動作確認はこの環境では行っていないため、表のケースを実動作確認済みとは扱わない。runtime・day-plan実装・実データは変更していない。

### 5. index再生成と完了記録

- [x] 文書更新後、既存の `mvn generate-resources` でindexを再生成する。daybook以外のindexに差分が出たら理由を確認し、他のユーザー変更を巻き戻さない。
- [x] `git diff --check`、`git status --short`、対象ファイルのdiffを確認する。予定した起動条件変更以外のスキーマ・runtime・他スキル変更を含めない。
- [x] 実施済み項目だけチェックし、この節に静的確認・実際のAgent確認・未実行ケースの結果を記録する。Release ZIP計画の実装状況は後続の独立した節で記録する。
- [x] ユーザーへ、通常編集の付随週次保守がなくなったこと、週次繰り越しは明示依頼と指定対象に限ること、既存の週次登録・繰り越し処理自体は維持したことを報告する。
- [x] 実際のdaybookデータ移行、Codex配備、版の更新、commit/push、タグ・Release操作は別途の依頼とする。ローカルRelease ZIP生成は、下記のRelease ZIP計画の範囲で実施した。

## Release ZIPをスキル配布用に整理する実装計画（Luna向け、2026-10-05）

状態：実装済み（2026-10-06、Codex）。当時の最終ZIPをローカル生成・検査済み。sourceは `ec0ec0c` / PR #382でマージ済み。配備、tag、GitHub Releaseの現在の状態は今回未確認。以下のZIP件数・検証結果は当時の記録であり、最新版 `1.20261026.2` の確認結果ではない。

目的：カスタムRelease ZIPを、導入するスキル一式と配布用の案内・ライセンス・外部スキルの出典情報に絞る。ビルド用ソースはリポジトリとGitHub標準のソースアーカイブから参照する。

### 0. 固定する仕様と作業範囲

- [x] 実装開始時に `git status --short --branch` を実行し、既存の変更を保持する。必要ならこの節を読み直し、過去のGOAL/HANDOFFにある別作業を今回の目的に混ぜない。
- [x] 次の配布構成を実装する。ZIP名と展開ルート名は現行形式を維持し、`-skills` などのsuffixを追加しない。

```text
target/igapyon-agent-skills-<version>.zip
└── igapyon-agent-skills-<version>/
    ├── skills/
    ├── README.md
    ├── INSTALL.md
    ├── LICENSE
    └── EXTERNAL_SKILLS.lock
```

- [x] 現在の内部15スキルと外部10スキルをすべて含める。リポジトリ直下の `skills/` だけを直接ZIP化せず、外部スキルもそろえた `target/release-staging/skills/` を使う。件数を実装に固定せず、内部ディレクトリとPOMの指定から求める。
- [x] スキル内部の `references/`、`runtime/`、`scripts/`、`agents/`、`assets/`、ライセンス、テスト、fixture、例は丸ごと保持する。特にdaybookの `assets/daybook/.github/workflows/day-plan-notify.yml` を除外しない。
- [x] 除外する名前は `.DS_Store`、`node_modules`、`.git` とする。ドットファイル全般や `.github` を除外しない。一般的なgitignoreルールをコピーに適用しない。配布に必要なJAR/MJS/TGZなどを誤って落とさないため。
- [x] 外部スキルのrepo/ref/skillName、既存スキルの動作、ルートの同期スクリプト、厳選text bundleの仕様は変更しない。版の更新、commit、push、タグ作成、Release公開、実際のCodex配備は今回の範囲に含めない。

調査時点の現状：

- root POMは `1.20261005.2`。既存ZIPとrelease stagingは古い `1.20260922.1` である。検証には後続実装後に生成したZIPを使う。
- staging生成スクリプトは現在、README/INSTALL/LICENSEに加えてPOM/.mvn/lib/scripts/src/assemblyをコピーしている。
- stagingのindex再生成は、配布先にコピーした `lib/miku-indexgen-1.6.2.jar` を使用している。
- 現在のINSTALLは、ZIPに同梱した `scripts/sync-codex-skill.sh` の存在を前提としている。
- daybookの `node_modules/` はリポジトリ側に存在するローカル生成物で、調査時点ではCodex配備先にはない。以前の説明は差分の向きを取り違えていた。現行の `cp -R` をそのまま使うと、次のZIPに混入する可能性がある。

### 1. 変更するファイルを確認する

- [x] 次のファイルを実装前に読む。

| ファイル | 実施内容 |
| --- | --- |
| `scripts/prepare-release-staging.sh` | 配布内容に限定したstaging作成、スキルコピー時の除外、ビルド元のJARによるindex生成 |
| `src/assembly/release.xml` | ZIP収録パスの許可リストと除外ルール |
| `src/assembly/README.md`（新規） | 配布物向けの短いREADME |
| `INSTALL.md` | 同梱ヘルパー不要の導入・更新・差分確認手順 |
| `README.md` | Release archive節と配布物からの再packageに関する説明の更新 |
| `scripts/check-release-archive.mjs`（新規） | ZIPの構成・スキル一覧・ロック・indexを検査するCLI |
| `.github/workflows/release-archive.yml` | ビルド後、アップロード前のZIP検査 |

- [x] 依存関係の確認用に `pom.xml`、`scripts/sync-codex-skill.sh`、`scripts/build-text-bundle-selection.sh` も読む。これらは原則として変更しない。

### 2. staging生成を変更する

対象：`scripts/prepare-release-staging.sh`。

- [x] staging初期化、外部checkout用の `target/external/` 作成、外部引数repo/ref/skillName三つ組の検証を保持する。削除対象のパスを今回の変更で広げない。
- [x] stagingにはルートと `skills/` だけを作成する。空の `scripts/` や `src/` を作成しない。
- [x] `README.md` のコピー元を `$BASE_DIR/src/assembly/README.md` に変更し、stagingの `README.md` にコピーする。
- [x] `INSTALL.md` と `LICENSE` のコピーは保持する。`pom.xml`、`.mvn/`、`lib/`、`scripts/`、`src/assembly/` のコピーを削除する。
- [x] 内部スキルのコピーを `rsync -a` に変更する。`--exclude='.DS_Store'`、`--exclude='node_modules'`、`--exclude='.git'` を指定し、`$BASE_DIR/skills/` の内容を `$STAGING_DIR/skills/` にコピーする。末尾スラッシュを付けて `skills/skills/` を作らない。
- [x] 外部スキルにも同じ除外ルールを使う。スキルごとの配布先を作り、checkout内の `skills/<skillName>/` の内容をstagingの `skills/<skillName>/` にコピーする。checkoutのルート全体をコピーしない。
- [x] 既存の固定ref取得、取得したスキルの存在確認、同名スキルの衝突検出、locked provenance一致時の再利用、三つ組のlock出力を保持する。
- [x] 全スキルのコピーと除外を終えた後、次のコマンドでstagingのindexを再生成する。JARをstagingにコピーしない。

```sh
java -jar "$BASE_DIR/lib/miku-indexgen-1.6.2.jar" --input-parent-directory "$STAGING_DIR/skills"
```

- [x] index生成後にindex対象ファイルを削除する順序にしない。不要ファイルを除外済みのディレクトリからindexを作り、参照先と配布内容を一致させる。

### 3. assemblyの収録リストを変更する

対象：`src/assembly/release.xml`。

- [x] `<include>**</include>` を削除し、`skills/**`、`README.md`、`INSTALL.md`、`LICENSE`、`EXTERNAL_SKILLS.lock` の5項目だけを含める。
- [x] 除外パターンに `**/.DS_Store`、`**/node_modules/**`、`**/.git/**` を指定する。不要ディレクトリの空エントリもZIPに残らないことを後の確認スクリプトで確かめる。
- [x] `includeBaseDirectory`、`baseDirectory`、POMの `finalName`、`appendAssemblyId`、package実行フェーズは維持する。
- [x] スキル内部の `scripts/` や `lib/` は収録する。配布ルートのビルド用ディレクトリとの違いはパス階層で判断する。

### 4. 配布用READMEとINSTALLを変更する

- [x] 新規 `src/assembly/README.md` に、スキル配布物であること、5項目の内容一覧、INSTALLへの相対リンク、EXTERNAL_SKILLS.lockの役割、ソースリポジトリへのリンクを記載する。件数・版・外部ref一覧を重複して固定記載しない。
- [x] `INSTALL.md` のContentsを新しい5項目に揃える。展開後のルートから実行する手順であることを明記する。
- [x] 導入先の解決には `SKILL_CODEX_HOME=${CODEX_HOME:-"$HOME/.codex"}` を使用する。`HOME`、`CODEX_HOME` 自体を代入し直さない。任意の導入先を使う例では `SKILL_CODEX_HOME=/absolute/path/to/codex-home` とする。
- [x] 選択するスキルの例は `SKILL_NAME=igapyon-mikuku-agent` とする。名前を別のスキルへ変更して繰り返せるようにする。ソースの `skills/$SKILL_NAME/SKILL.md` が存在することを、同期先の作成より先に確認する。
- [x] INSTALLの主手順を既存Manual Fallbackを元にした `rsync -a --delete --exclude='.DS_Store'` にする。選択した1スキルだけを同期する末尾スラッシュ付きのコピー元・コピー先を示す。不要なインストール済みファイルが削除される更新方式であることを説明する。
- [x] dry-runは `rsync -nrlci --delete --exclude='.DS_Store'` を使う。macOS rsyncのmtimeのみを表す `.f..T....` 行を既存ヘルパー同様に除外し、残る出力が空なら内容差分なしと説明する。`rsync` の終了コード0だけを「同期済み」の判定にしない。
- [x] インストール後の `SKILL.md` 存在確認と、Codexホストの再読み込みを記載する。
- [x] 配布ZIPに存在しなくなる同期ヘルパー、generated-index検査、Mavenビルド用ファイルの実行例をINSTALLから削除する。リポジトリの同期ヘルパー本体は保持する。
- [x] root `README.md` のRelease archive節を新構成に変更する。リポジトリ上の `mvn clean package` と外部スキルの固定ref取得・index再生成は維持する。配布ZIPにPOMが含まれ、展開物から再packageできるという記述は削除する。
- [x] root READMEのリポジトリ利用者向けローカル同期・厳選text bundle案内は保持する。

### 5. ZIP確認CLIを追加する

対象：新規 `scripts/check-release-archive.mjs`。npm依存は追加しない。

- [x] CLIはZIPパス1件だけを受け取る。引数0件・2件以上・ファイルなしはusageまたは原因を表示して非ゼロで終了する。シェルのglobが複数の古いZIPに展開された場合も失敗させる。
- [x] Node標準モジュールと外部 `unzip` で実装する。外部コマンドは `spawnSync` 等へ引数配列で渡し、パスを連結したshell文字列として実行しない。
- [x] 検証に使うリポジトリ位置を `import.meta.url` から求め、root `pom.xml` を読む。ZIPパスは呼び出し側の作業ディレクトリから解決する。
- [x] 現POMのproject artifactId/versionと `external.*.repo/ref/skillName` を読み取る。必要項目がない、外部三つ組が不完全、名前が重複する場合はエラーにする。Maven/pluginのversionをproject versionとして採用しない。
- [x] 内部スキルはroot `skills/` の直下ディレクトリで、その直下に `SKILL.md` があるものだけを列挙する。fixtureなどの入れ子のSKILL.mdを独立スキルとして数えない。
- [x] `unzip -Z1` でエントリ一覧、`unzip -tqq` で破損を確認する。展開前に、ルートが `<artifactId>-<version>/` だけであること、絶対パスや `..` を含むパスがないことを確認する。
- [x] ルートには仕様の5項目だけがあることを確認する。README/INSTALL/LICENSE/lockは実ファイルとして必須とする。各パス要素に `.DS_Store`、`node_modules`、`.git` があれば、空ディレクトリだけの場合もエラーにする。
- [x] `fs.mkdtemp` と `os.tmpdir()` で作った専用一時ディレクトリに展開する。検査後は自分で作った一時ディレクトリだけを `finally` で片付ける。既存のtarget・ユーザー配備先を変更しない。
- [x] ZIPの `skills/` 直下名が、内部スキル一覧とPOM指定の外部スキル一覧の和集合に完全一致することを確認する。欠落・余分なスキルは名前付きでエラー表示する。
- [x] `EXTERNAL_SKILLS.lock` はタブ区切りrepo/ref/skillNameの三つ組として読む。POMの外部三つ組と順序に依存せず比較し、欠落・余分・重複・不一致をエラーにする。
- [x] 各スキルの直下に `SKILL.md` と `index.json` があることを確認する。SKILLのfront matterのnameがディレクトリ名と一致することも確認する。
- [x] indexの実形式は `{ generator, generation, basePath, files: [...] }` である。JSONをparseし、`files` の各 `path` がスキル内の実ファイルを参照していることを確認する。JSON全体を配列と仮定しない。`files` は全runtimeファイルを列挙するものではないため、未掲載のJAR/MJS/画像をエラーにしない。
- [x] 成功時はZIP名・内部/外部/合計スキル数を表示し0で終了する。失敗時はどのパス・スキル・lock項目が原因か表示し非ゼロで終了する。

### 6. Release workflowに確認を接続する

対象：`.github/workflows/release-archive.yml`。

- [x] `mvn clean package` の直後、Upload release assetより前に、次のstepを追加する。

```sh
node scripts/check-release-archive.mjs target/igapyon-agent-skills-*.zip
```

- [x] アップロード指定の `target/*.zip` を `target/igapyon-agent-skills-*.zip` に限定する。`fail_on_unmatched_files: true` を設定する。
- [x] 現行のtagイベント、権限、Java設定、Actionの版は変更しない。Node/rsync/unzipが実行環境で利用できるか確認し、不足が実際に判明した場合にだけその依存の準備を追加する。
- [x] 確認stepが失敗したらアップロードstepへ進まない通常の依存関係を維持する。

### 7. 実装後の検証

実際のHOME/.codex/skillsや外部サービスには書き込まない。検証先は専用一時ディレクトリとする。検証用に変更するZIPは生成された配布ZIPのコピーを使用する。

- [x] `sh -n scripts/prepare-release-staging.sh` と `node --check scripts/check-release-archive.mjs` を実行する。
- [x] リポジトリルートで次を実行する。外部取得にネットワークが必要でsandbox制限に失敗した場合は、環境の承認手順で同じ必要コマンドを再実行する。外部refを別版に置き換えて回避しない。

```sh
mvn clean package
node scripts/check-release-archive.mjs target/igapyon-agent-skills-*.zip
```

- [x] 調査時点のPOMのままなら、生成ZIPは `target/igapyon-agent-skills-1.20261005.2.zip`、スキルは内部15＋外部10＝25件となる。実装時にユーザーが版・スキルを変更していた場合は、そのPOMとソース一覧を正本にする。
- [x] 展開したZIPとrelease stagingのファイル内容が一致することを確認する。内部スキルの元ディレクトリ、外部checkout内のスキルとも、指定の除外ファイルと再生成indexを除いた配布対象の内容が欠落・改変されていないことを比較する。内容比較に `diff -qr -x .DS_Store -x node_modules -x .git -x index.json` を使ってよい。
- [x] daybookの通知workflow、day-plan scripts、SCM runner、外部スキルのruntime・スキル内ライセンスが残っていることを確認する。ルートにビルド用scripts/libがないことと、スキル内部の同名ディレクトリがあることを区別する。
- [x] ZIP確認CLIの異常検出を、以下の独立したケースで確認する。各ケースの終了コードと原因表示を記録する。

| ケース | 作り方 | 期待結果 |
| --- | --- | --- |
| 正常 | 生成したZIPをそのまま渡す | 成功 |
| 引数誤り | 引数なし、および同じZIPを2引数で渡す | 失敗 |
| ZIP破損 | 一時ファイルに不正なZIPデータを入れて渡す | 失敗 |
| 必須文書欠落 | ZIPのコピーから `<root>/INSTALL.md` を削除 | 失敗 |
| スキル欠落 | ZIPのコピーから外部スキル1件のディレクトリ全体を削除 | 失敗 |
| 不要ファイル混入 | 展開コピーに `skills/<name>/node_modules/probe.txt` を作り、同じルート名で再ZIP化 | 失敗 |
| ビルド用ファイル混入 | 展開コピーのルートに `pom.xml` を加え、再ZIP化 | 失敗 |
| lock不一致 | 展開コピーのlockのrefを1件だけ別値に変更して再ZIP化 | 失敗 |
| index参照切れ | indexのfilesに存在しないpathを1件追加して再ZIP化 | 失敗 |

- [x] ZIP削除編集には `zip -d`、展開コピーの再ZIP化には `zip -r` を使ってよい。すべて一時領域のコピーに対して行い、targetの配布ZIPと取得済みcheckoutは変更しない。
- [x] 展開済みZIPだけをコピー元として、INSTALLの導入手順を一時的な導入先へ実行する。リポジトリの同期ヘルパーを代わりに使わない。新規導入後にスキルの内容が一致することを確認する。
- [x] 同じ一時導入先の選択スキル内に余剰ファイルを作り、再同期で削除されることを確認する。別スキルのマーカーファイルは残り、選択したスキルだけが更新されることも確認する。
- [x] INSTALLのdry-runについて、同期直後はmtimeのみを除いた出力が空になり、ファイルを意図的に変更すると内容差分が表示されることを確認する。
- [x] `scripts/build-text-bundle-selection.sh` が参照するstaging内のmiku-text-bundle runtimeが保持されていることを確認する。この変更だけを理由に厳選bundle全体を再生成しない。
- [x] `git diff --check` と `git status --short` を実行し、変更ファイルと差分を確認する。Mavenが再生成したsource側indexに差分がある場合は理由を確認し、無関係な生成差分を黙って混ぜたりユーザー変更を巻き戻したりしない。

完了結果：`target/igapyon-agent-skills-1.20261005.2.zip` を生成。展開ルート直下は `skills/`、`README.md`、`INSTALL.md`、`LICENSE`、`EXTERNAL_SKILLS.lock` のみ。内部15・外部10の計25スキルを収録した。`mvn clean package`、正常系とCLI異常系（引数・パス、破損、必須ファイル・スキル欠落、禁止物・ビルド用ファイル混入、lock/index不一致、必須READMEのディレクトリ置換）、配布元との内容比較、一時 `CODEX_HOME` へのINSTALL・更新・差分確認を実施した。GitHub Actions自体の実行と独立Luna動作試験は行っていない。

### 8. 完了記録と引き渡し

- [x] 実際に終えた項目だけチェックする。検証未実行・失敗・環境不足は結果を明記し、成功扱いにしない。
- [x] この節の状態を「実装済み」に更新し、生成ZIP名、ルートの収録項目、スキル数、実行した確認、未解決事項を短く記録する。
- [x] 変更したファイルと、ZIPがスキル配布物に変わったこと、導入手順がrsyncに変わったことをユーザーに報告する。
- [x] 成果物はローカルでレビュー可能な状態で渡す。実際の配備、commit/push、タグ・Release操作へは自動で進まない。

## igapyon-miku-daybook 予定開始日・予定終了日への移行（2026-10-05）

状態：このリポジトリのスキル・同梱day-plan生成処理・利用者向け文書への実装を完了。リリース・ローカル配備・対象daybookの実データ移行は未実施。

- 新規taskの期間項目を inclusive な `planned_start_date` / `planned_end_date` に統一し、仮の日付を記録・説明する運用、一覧表示、day-plan表示を更新した。
- 同梱生成処理は旧 `planned_date` / `due` を読み取り時に対応する新項目へ正規化する。新旧が不一致ならエラーにし、task markdown自体は変更しない。日付形式、日付順、期間途中の表示、日程要確認を扱うよう実装した。
- 利用者向け手順は `README.md` と `skills/igapyon-miku-daybook/references/task-date-migration.md` に記録した。task全件確認、バックアップ、個別編集、仮日付・週次task・締切情報の扱い、別出力先での確認を案内している。
- 本作業ではテストを実行していない。対象daybookの記録・スクリプトを移行する場合は、利用者側へ対応版を導入した後、上記ガイドに沿って別工程で実施する。
- `mvn generate-resources` でindexを再生成し、`git diff --check` と変更差分を確認した。commit、push、リリース、Codex配備、対象daybookの書き換えはこの作業に含めない。

## igapyon-mikuku-agent 記事執筆・グラレコ機能の改善計画（2026-09-21）

状態：実装済み（2026-09-21）。計画後の実装依頼を受け、スキル本文・スクリプト・テンプレート・生成インデックスを更新し、対象スクリプトの回帰テストと `quick_validate.py` を実行した。実画像の内容・キャラクター同一性の目視確認は、画像生成を伴う後続作業として分離している。

目的：`mikuku-articles` の記事執筆、グラレコの生成・再開・検品、記事への画像反映が、同じ入出力と状態定義でつながるようにする。みくくの文体、技術エッセイとリファレンスの使い分け、Note記事の正本管理は維持する。

レビュー記録：`workplace/mikuku-article-review-20260921/report.md`。この記録はGit管理外のため、対応に必要な指摘と完了条件は以下にも記載する。レビュー時の基準コミットは `eb2be827f30dcea111982dd7bdb15f4f1c3f6bbc`。過去の `igapyon-mikuku-agent グラレコ作業ディレクトリ整理` 節は完了履歴として残す。

### 0. 指摘と対応順序

| 順序 | 指摘 | 対応 |
| --- | --- | --- |
| 1 | R1：生成側にない `export-images/` と全画像の存在を公開反映が要求する | 通常の生成出力を直接受け取り、モードと反映対象を明確にする |
| 2 | R2：長いコードフェンス内の見出しを章として抽出する／R8：参考リンクも生成対象になる | Markdown境界とフッター判定を修正する |
| 3 | R3：再初期化で進行済みTODOを保持できない／R4：検品済み画像の欠落を検証が見逃す | 再開処理と状態別の必要成果物を統一する |
| 4 | R5：PNGヘッダーだけで生成済みとなり、公開前検品も必須でない | ファイル検証と採用前の内容検品を接続する |
| 5 | R6：フッター共通画像の扱いが衝突する／R7：記事テンプレートが全章画像を前提にする | 画像リンクを条件付きにし、共通画像を保持する |
| 6 | 上記すべて | 記事作成から画像反映までの代表ケースを通して確認する |

### 1. 実装開始時の確認と共通方針

- [x] 実装開始時のブランチと差分を確認し、既存変更を保持する。`-done` ブランチでスキルを変更しない。
- [x] `skill-creator` の指示を確認してからスキルを更新する。対象スキルの `SKILL.md`、README、`references/article-writing.md`、`references/graphic-recording.md`、関連する10〜60番・公開反映手順・テンプレート・スクリプトを現在の内容で確認する。
- [x] 生成のみの依頼では元記事を変更しない。記事への画像反映は `--apply` を明示した別工程とし、dry-run では元記事を変更しない。
- [x] 記事本文のみ、代表画像のみ、章画像のみ、代表画像と章画像、選択した章だけの各ケースについて、作成物と完了条件を定義する。画像種別未指定時の既定は代表画像1枚を維持する。
- [x] 既存の実行ディレクトリとCLIの利用箇所を確認する。全記事の移行、生成基盤の全面刷新、無関係なwriterスキルの変更はこの改善に含めない。

### 2. 生成結果から記事反映への引き渡し（R1）

対象：`references/graphic-recording.md`、`references/graphic-recording/publish-generated-images-to-article.md`、必要な30・40・50・60番の引き渡し記述。

- [x] 公開反映の標準入力を `RUN_OUTPUT_DIR` とする。代表画像は `graphic-recording.png`、章画像は `sections/<NNN>/graphic-recording.png` を基本とし、必須の `export-images/` 集約工程は廃止する。反映時の直接コピーは dry-run/apply ヘルパーに限定する。
- [x] 代表画像のみでは章画像を要求せず、章画像のみでは代表画像を要求しない。選択章だけの反映でも、対象外の未生成画像を補うための追加生成はしない。
- [x] 反映前に、対象記事・見出し・採用する実ファイル・コピー先・挿入または置換位置を `article-image-placement-plan.md` に記録する。代表画像の採用記録と章の検品結果を参照し、未検品画像を採用済みとしない。
- [x] 記事本文や見出しが生成時から変わっている場合は、元の `section-source.md` と現在の記事を照合する。章番号だけで一致とみなさない。
- [x] 旧 `export-images/` を標準入力として要求せず、現在の直接出力構成を正本とする。過去成果物の自動推測は行わない。
- [x] 新規一式の画像は代表 `000.png`、本文章 `001.png` 以降の規則を維持する。一部差し替えでは既存の対応とファイル名を尊重し、対象外の画像を一括採番し直さない。

### 3. 章分割と対象判定（R2・R8）

対象：`references/graphic-recording/scripts/split-article-sections.mjs`、40番、グラレコ入口、公開反映手順。

- [x] コードフェンスの開始記号と長さを保持し、同じ記号で開始時以上の長さを持つ正しい閉じフェンスだけで終了する。内部の短いフェンスやコード行を終了とみなさない。
- [x] コードブロック中の `##` を章として扱わず、実際の章本文を欠落・混入なく切り出す。既存のYAML/TOML front matter除外と `###` 以下を章本文へ含める動作も確認する。
- [x] `article-writing.md` のフッター定義に画像対象判定を揃える。`参考リンク` を除外し、既存の `参考` 表記も用途に沿って扱う。`生成AI向け情報` はフッターと混同せず、現在の本文後補足としての扱いを維持する。
- [x] 複数スクリプトで必要となるフッター・状態定義は小さな共通モジュールへまとめ、手順書にも対応する定義を示す。汎用的なワークフロー基盤への拡張は行わない。
- [x] 本文対象がない場合は、対象0件と明示する。章画像のみの依頼を代表画像生成へ置き換えない。

### 4. 再開・検品状態・再生成（R3・R4）

対象：分割・コピー・検証・プロンプト合成スクリプト、40・50・60番、run-stateテンプレート。

- [x] 初期作成と再開を分ける。再開では既存TODOを読み、同じ章の進行状態・既存画像・作成済みプロンプトを保持して不足ファイルだけを補う。既存内容との不整合は、書き込み前に確認する。
- [x] 既存章が同一で末尾に章が追加された場合は、完了済み状態を保って新しい章を追加できるようにする。途中への章挿入、並べ替え、既存章本文の変更で対応が崩れる場合は新しい実行ディレクトリを使う。
- [x] `--force` を進行済みTODOのリセットによる再開手段にしない。通常の再開と上書きを区別し、古い画像へ新しい章本文を結び付けない。
- [x] 章の進行状態は引き続きTODOを正本とする。`image-pending`、`image-generated`、`image-checked`、再生成推奨、欠落、スキップ、失敗等の状態を手順書・検証で共有する。
- [x] `image-generated` と `image-checked` の画像欠落・破損はいずれも検証エラーにする。生成待ちの画像未作成は正常な未完了として区別し、完了扱いにしない。
- [x] 再生成時は `--overwrite` を明示し、検品・反映前に採用版を確認する。生成結果の候補をファイル名順や更新日時だけで推測しない。
- [x] コピー成功・TODO更新失敗のような部分完了は、保存済み画像とTODO状態を検証して復旧できるようにする。保存済み画像を見落として追加生成しない。

### 5. ファイル検証と採用前の画像検品（R5）

対象：`copy-section-image.mjs`、`restore-generated-image-from-session.mjs`、`validate-run-dir.mjs`、30・50・60番、公開反映手順。

- [x] PNGの8バイトシグネチャ確認だけでは合格にしない。依存追加なしで、PNGチャンク、CRC、IDAT展開、スキャンライン長を検証する小さな共通検証器を同梱した。
- [x] 0バイト、シグネチャのみ、途中切断、壊れた画像データを拒否する。読み込み・構造検証可能な画像だけをコピーし、成功後に生成済みへ更新する。復元とコピーで同じ検証基準を使う。
- [x] 速度優先の連続生成を保ち、採用・記事反映の前にまとめて検品する。代表画像と章画像を `image-checked` の採用ゲートへ接続した。
- [x] 生成済み・検品済み・採用画像の違いを明確にする。生成だけの成果物は未検品として扱い、公開採用には検品結果を要求する。
- [x] 不採用・再生成の判断は既存の検品レポートと生成回数上限に従い、検品を理由に自動再生成しない。

### 6. 記事テンプレートと既存画像の保持（R6・R7）

対象：`references/article-writing.md`、通常記事・リファレンス記事・共通フッターのテンプレート、公開反映手順。

- [x] 本文の画像リンクを任意の挿入箇所として定義する。本文のみ・代表画像のみ・章画像ありの各場合で、採用済みの実画像がある箇所だけリンクを挿入する。未生成画像の予定は `article-image-placement-plan.md` へ記録する。
- [x] 本文グラレコの数字連番規則と、共通フッター画像の既存パスを区別する。「補足セクションには画像を入れない」は、新規の本文グラレコ生成・配置を対象とすることを明記する。
- [x] 関連記事・執筆担当・使用ツールの共通画像、既存の図・写真・外部画像を保持する。画像反映ヘルパーは既存のローカルリンクを再利用し、対象外の画像を検証・削除しない。
- [x] 未解決placeholder、存在しない画像参照、二重挿入を最終チェックへ含める。記事本文、front matter、URL、文体を画像生成の都合で書き換えない。

### 7. 受入検証と完了条件

対象スキルには専用テスト入口がないため、今回の不具合を確認できるNodeのテストと小さなfixtureを対象スキル配下に追加した。実際の画像生成を自動テストの前提にしていない。

| ケース | 合格条件 |
| --- | --- |
| 代表画像のみ／章画像のみ／両方 | 通常の実行出力から対応する画像だけを反映でき、`export-images/` や未依頼画像を要求しない |
| 3個・4個のバッククォート、チルダ、閉じられていないフェンス | コード内の見出しを抽出せず、章本文の切り出しが正しい |
| front matter、参考リンク、フッターだけの記事 | メタデータ・フッターを生成対象にしない。対象0件を正しく扱う |
| 同じ記事で再実行／末尾章の追加 | 完了済みの状態・画像・プロンプトが変わらず、不足分だけを追加する |
| 章の挿入・順序変更・本文変更 | 古い章画像を別の章や変更後の本文へ黙って流用しない |
| 検品済み画像の欠落／正常な検品済み画像 | 前者は検証失敗、後者は不要な警告なし |
| 0バイト・ヘッダーのみ・途中切断・データ破損・正常PNG | 不正画像は生成済みにならず、正常PNGは保存できる |
| コピー後のTODO更新失敗 | 部分完了と保存済み画像を識別し、再生成せず復旧できる |
| 再生成・採用版変更 | 旧画像を保持し、検品・反映が採用された実ファイルを参照する |
| 本文のみ／代表画像だけの記事作成 | 存在しない章画像へのリンクを残さない |
| 共通フッター画像あり／一部画像差し替え | 対象外の画像・リンク・本文を保持し、二重挿入しない |

- [x] 実装した専用テストを実行し、上記の不具合再現と通常ケースを確認する。テスト用記事・画像は一時ディレクトリ内で扱い、`mikuku-articles` 正本へ書き込まない。
- [x] SKILL.mdから、記事執筆・代表画像・章画像・検品・反映・再開の参照先を辿れることを確認する。プロンプトの文字列一致テストだけで、エージェントの動作を確認済みとしない。
- [ ] 実画像の品質確認は、既存または後続依頼で生成した画像を用いる手動確認として分けて記録する。自動テストで日本語描画やキャラクター同一性まで検証済みとしない。
- [x] スキル変更後はREADMEの規則に従って `mvn generate-resources` でindexを再生成し、対象スキルの生成差分を確認する。無関係な生成差分は混入していない。
- [x] 最後に `git diff --check`、`git status --short`、対象差分を確認し、完了した項目だけチェックする。commit、push、ローカル配備、バージョン更新、Noteへの投稿は別の依頼範囲として扱う。

## igapyon-miku-scm 指示の明確化計画（Luna向け・2026-09-14）

目的：GPT-5.6 Luna が会話履歴なしで、文面作成・recommit・pushの範囲、コミット対象、結果出力を一意に判断できるようにする。対象は `skills/igapyon-miku-scm/`。実装と自動検証は完了し、Lunaの独立セッション検証だけ未実施。

### 0. 合意済みの仕様

- 正式な利用者向けコマンドを `miku-scm draft recommit push` とする。スキルが選択済みの会話では `draft recommit push` と呼べる。旧 `miku-scm pr recommit push` / `pr recommit push` は同じ動作の互換別名として残す。
- `draft` はPR用タイトル・本文をテキストファイルに保存すること。その文面でrecommitし、Gitブランチをpushする。GitHub上のPull Requestの作成・mergeは含まない。既存のPR作成URLの案内はPR作成そのものではない。
- 上記複合コマンドの明示依頼は、下書きの準備、ローカル履歴の書き換え、ブランチのpushを一連の処理として許可する。正常に進んでいる途中で追加承認を挟まない。裸の `recommit` / `pr recommit` にはpushの許可を付与しない。
- `miku-scm git add commit` の対象は、通常の非ignore変更のすべて。Agentが今回の話題と無関係だと判断した変更も、通常の変更ならstage対象から除外しない。既存の競合・機微パス・`-done`ブランチ等の停止条件は維持する。
- 機械的ワークフローの最終応答は固定出力だけで完了する。Agentによる前置き、要約、補足、別の完了報告を追加しない。調査済み・変更済み・未完了の情報が必要なら固定出力側で担う。文章を作文するwriting工程とは区別する。

### 1. 実装開始時の確認

- [x] Git状態と、この節に関連する既存TODOを確認し、既存の変更・履歴を保持する。実装対象の `SKILL.md` と必要なreferenceを読む。スキル変更時は利用環境の `skill-creator` の指示も確認する。
- [x] `rg` で対象スキル内の `pr recommit push`、`human_output`、`Report inspected`、`Preserve unrelated`、stage対象の説明を検索する。既存のmanifest・CLI help・規範reference・テストの対応を把握する。
- [x] 主な確認先は `SKILL.md`、`scripts/miku-scm-workflow-manifest.mjs`、`scripts/miku-scm-cli-contracts.mjs`、`scripts/miku-scm-human-output.mjs`、`references/github-pr-recommit-push.md`、`references/scm-rules.md`、`references/work-commit.md`、`references/deterministic-workflow-runner.md`。実際の参照関係に沿って関連箇所も確認する。

### 2. コマンド名と承認範囲をそろえる

- [x] `SKILL.md` の発火条件とRuntime Kernelで、新名称を正規の入口、旧名称を互換別名として明記する。両者を既存の内部workflow ID `pr.recommit.push` に振り分ける。内部ID・スクリプト名・artifact schemaの改名は今回不要。
- [x] manifestのtriggers、CLI help、実行例、現行規範referenceの利用者向け表記を整合させる。旧名称を全削除せず、互換経路を検証可能にする。過去の完了記録は改名しない。
- [x] 入口に「PR用タイトル・本文をファイルに保存 → その文面でrecommit → ブランチをpush」と書き、GitHub上のPR作成を含まないことを明記する。`公開` / `published` が現れる説明では、ブランチのpushとPR作成を混同させない。既存の機械ステータス値は保持する。
- [x] 共通承認ルールに、明示されたこの複合コマンドは一連の処理を許可することを記す。他workflowへ無制限に承認を引き継ぐ意味にせず、既存の単体recommit・Issue承認等の境界を保持する。
- [x] 既存の分岐を維持する：最初にREADONLY preflightを1回実行し、下書き欠落だけなら `writing.pr.prepare` → 作文・保存 → 固定push runnerへ進む。下書きがありblockerなしなら既存の再利用経路を使う。他のblockerでは停止する。backup、digest、lease、失敗時の自動再試行禁止を維持する。

### 3. コミット対象と固定出力を明確にする

- [x] `SKILL.md` の `Preserve unrelated changes` を、既存内容の破棄・巻き戻しを避ける指示として整理する。`work.commit` では通常の非ignore変更すべてを含めることを明記し、Agentによるファイル選別や追加確認を誘発しない。
- [x] `references/work-commit.md` と実装の固定 `git add --all` が合意済み仕様に一致することを確認する。このルールを、clean worktreeを要求するrecommit/pushや他の操作へ拡張しない。
- [x] `SKILL.md` の固定出力返却と `Report inspected, changed, and pending work` の関係を一本化する。機械的処理ではrunnerが返した `human_output` をそのまま最終応答に使い、Agentによる追加報告を要求しない。
- [x] 成功・停止・partial・unresolved・承認待ちの既存固定出力を確認する。必要な実行状況・次の操作が欠落した `draft recommit push` のrendererを修正し、Agentの補足で埋めない。途中のJSON出力利用は維持する。

### 4. 受入検証と完了条件

- [x] 新名称と旧名称が同じ内部workflowへ到達することを確認する。下書き欠落のみの場合と既存下書きがある場合を検証し、いずれもPR作成APIや `gh pr create` を実行しないこと、正常経路で追加承認を挟まないことを確認する。`npm run test:miku-scm:full` の `pr-recommit-push` shardで確認した。
- [x] 裸の `recommit` / `pr recommit` がpushへ流れず、既存のローカル書き換えの承認境界を維持することを確認する。別のblockerがある場合は下書き作成やmutationへ進まないことも確認する。
- [x] 一時Git repoで、現在の話題に関係する変更と別の通常変更、追加・削除・未追跡ファイル、ignore対象を用意する。`work.commit` が通常の非ignore変更をすべてstageし、ignore対象を新規追加せず、既存の停止条件を維持することを確認する。既存の `work-commit` test群で確認した。
- [x] 機械的処理の最終応答が固定出力と一致し、挨拶・言い換え・追記がないことを確認する。既存テストを優先し、単なる指示文の文字列一致だけでモデルの動作を検証済みとしない。
- [x] `references/runtime-and-test-suites.md` に従い、反復中は `npm run test:miku-scm:fast`、スキル実装変更の引き渡し前には `npm run test:miku-scm:full` を実行する。契約対象を変更した場合は `node skills/igapyon-miku-scm/scripts/miku-scm-workflow-contracts.mjs` で再生成し、同コマンドの `--check` で確認する。index等の生成物は既存の生成手順に従う。
- [ ] Lunaを利用できる場合は、会話履歴なしの独立セッションで上記の代表経路を検証する。架空のrepo情報とtool応答、または隔離されたfixtureを用い、実GitHubへのpush・PR作成は行わない。実際のモデル識別子、実行環境、入力、呼び出し記録、最終出力、結果を記録する。現環境ではGPT-5.6 Lunaを独立実行する手段がないため未実施。
- [x] `git diff --check` と関連diffを確認し、この節の実施済み項目だけチェックする。実装・自動テスト・Luna実行検証を分けて結果を記録する。この計画の実施だけを根拠にcommit/pushや配備を行わない。

### 5. 別途検討する既知の論点

- [ ] 既存PR下書きの「matching」がブランチ名・最新ファイルの選択に留まり、現在のbase・HEADとの対応を保証していない点を調査する。下書きと対象コミットを結び付ける案、既存下書きの移行、欠落・不一致時の扱いを別途提案する。今回の名称・指示整理に便乗してartifact契約や下書き再利用動作を変更しない。

## daybook Issue通知を1日1回にする計画（Luna向け・2026-09-15）

目的：GitHub Actionsからdaybookの固定Issueへ投稿し、GitHubの通知メールで知らせる頻度を1日1回にする。`igapyon-miku-daybook`で通知workflowの生成・設定変更を依頼された場合も、この設定を既定として書く。実装とローカル検証は完了した。daybookの既定ブランチへの反映、スキル配備、実運用での再確認は未実施。

### 0. 方針と完了の意味

- 利用者の合意：指定時刻どおりの実行は求めず、1日1回のお知らせでよい。既存の1日3回通知仕様を変更する。この節は下の2026-09-14作成計画にある通知頻度・重複判定の旧仕様に優先する。
- 実装方針：cronを1本に減らす。時刻は新たな指定がないため、既存の朝枠 `0 21 * * *`（06:00 JST）を維持し、昼・夕方枠を削除する。06:00は起動の目安であり配信期限ではない。3枠を残して日付で抑制する方式は今回採用しない。
- 通知単位はAsia/Tokyoの対象日。同じ日付へのIssue投稿は最大1件とし、定時実行・再実行・手動の本投稿で共通の重複判定を使う。手動の対象日指定は維持する。メールの到着回数・到着時刻や、毎日必ず起動することまでは保証しない。
- 日付省略時は実際に処理する時点のJST当日を使う現行仕様を維持する。遅延で日付が変わった場合も当日分を生成し、前日分を自動補送しない。

### 1. 実装開始時に読むもの

- [x] 両repoのREADME・Git状態・適用される作業指示を確認する。daybookは今回の環境では `../daybook/`。実行環境が異なる場合は実際の対象repoを特定する。未コミット変更は保持する。
- [x] daybook側の `.github/workflows/day-plan-notify.yml`、`scripts/post-day-plan.mjs`と対応テスト、`scripts/generate-day-plan.mjs`、`README.md`を読む。GitHub側の既定ブランチ・workflow・変数を必要に応じて読み取り確認する。前回確認値は既定ブランチ `devel`、通知有効 `true`、Issue番号 `3`。
- [x] スキル側の `skills/igapyon-miku-daybook/SKILL.md`、`index.json`、`references/notification.md`を読む。スキル実装変更時は `skill-creator` の指示を参照する。

### 2. daybook本体の実装

- [x] workflowのscheduleを `0 21 * * *` の1本にし、コメントとREADMEを「毎日1回、06:00 JST目安」に揃える。通知有効フラグ、Issue番号、最小権限、artifact、手動dry-run、生成物をcommitしない運用を維持する。
- [x] `post-day-plan.mjs`の投稿済み判定を日付単位へ変更する。新規マーカーは `<!-- daybook-briefing:YYYY-MM-DD -->` とし、同じ対象日の既存Botコメントがあれば投稿をスキップする。
- [x] 移行互換：旧日付のみマーカー、および旧 `:manual` / `:0 21 * * *` / `:0 3 * * *` / `:0 9 * * *` 付きマーカーを同じ日付の投稿済み記録として認識する。別日付や人間のコメントで誤って抑制しない。既存コメントは削除・編集しない。
- [x] 実行枠が不要になったworkflowの `DAYBOOK_RUN_SLOT`・`--slot` と投稿側の引数・help・テストを整合させる。CLIの既存利用箇所を検索し、互換のため引数を受け続ける場合も投稿回数には影響させない。既存のconcurrencyと投稿応答不明時の再照会処理を維持する。
- [x] READMEに日付単位の重複抑制、手動本投稿も同じ制約、dry-runは投稿しないこと、遅延時の日付の扱いを書く。Issue投稿成功とメール受信確認を分ける。

### 3. 実行可能なworkflow・スクリプトをスキルへ同梱する

- 利用者の追加指示：daybook側にある実際のYAMLと生成・投稿スクリプトを配布するスキルへ同梱する。説明や最小YAML例だけでは完了としない。この指示は下の初版計画にある「指示・参照資料を中心にする」範囲を拡張する。
- [x] 配置先を `skills/igapyon-miku-daybook/assets/daybook/` とし、対象repoへ配置する構造を保持する。`.github/workflows/day-plan-notify.yml`、`scripts/generate-day-plan.mjs`、`scripts/post-day-plan.mjs`、両者がimportする `scripts/day-plan.mjs` を実ファイルとして同梱する。第2節で1日1回へ修正した実装を取り込み、別実装を作文しない。
- [x] 実行に必要な `package.json` と対応する `package-lock.json` を同梱し、Node.js 24・ES modules・`yaml`依存・`npm ci`が揃うようにする。packageに記載するコマンドの参照先はすべて含める。通知に不要なindex生成コマンド等を残して欠落スクリプトを参照しない。`node_modules`、個人の記録、生成物、認証情報は同梱しない。
- [x] 同梱元のdaybookのコミットと取り込み時の差分を記録する。通知先の個人名固定など配布に必要な汎用化は明示し、設定可能なメンション先をworkflowと投稿スクリプトで整合させる。daybookで利用中の通知先は維持し、新規配置時には対象repoの通知先を設定する。同梱元の基準コミットは `b994d0b` とし、1日1回化の未コミット差分をdaybookとassetに同期した。
- [x] 保守手順をreferenceに書く。daybookの実装を更新した際は同梱版との差分を確認して同期し、意図した設定差を除き処理内容とテストを揃える。利用時に元の `../daybook/` やネットワークからスクリプトを取得する前提にしない。

- [x] `references/notification.md`のCurrent design・重複判定・設定例を更新する。通知workflowを生成する依頼では「cronは1日1回、既定は `0 21 * * *`、JST対象日で重複抑制」を採用することを明記する。日付抑制には投稿スクリプト側の実装も必要であり、YAMLだけで完成と扱わない。
- [x] `SKILL.md`の発火条件と参照導線に、daybook通知workflowの明示的な生成・設定変更依頼を含める。notification referenceに同梱asset一覧と配置手順を書く。生成依頼ではassetを対象repoへコピーして必要な設定を調整する。既存workflow・スクリプト・packageファイルがあれば差分を確認して統合し、既存の依存やnpm scriptsを上書きで失わない。通常の記録管理の依頼で通知workflowを自動生成しない。
- [x] ユーザーが別の頻度・時刻を明示した場合は最新指示を優先する。既存repoの状況説明だけなら実際のworkflowを読み、既定値で現状を上書きして説明しない。Issue番号や個人アカウントを他repoへ固定コピーしない。
- [x] スキル内の現行説明に旧3回通知・日付＋実行枠の規範が残っていないことを確認する。必要なindexは既存の生成手順で更新する。

### 4. 受入検証

- [x] daybookの既存テストを更新・実行する。同日で定時→再実行、定時→手動、手動→定時はいずれも追加投稿なし。翌日は新規投稿できることをGitHub APIのモックで確認する。
- [x] 旧日付のみ・旧manual・旧cronの各マーカーからの移行、別日付・人間コメントの除外、dry-runでAPI書き込みなし、投稿応答不明時の再照会で二重投稿を避ける経路を確認する。
- [x] workflowのcronが1本でJST換算が06:00になること、README・スキル設定例と一致することを確認する。day-plan抽出範囲とリンク生成の既存テストも通す。
- [ ] スキルの生成確認は架空repoで行う。「daybookの通知workflowを作って」から1日1回設定と日付単位の投稿抑制が得られること、説明だけの依頼ではファイル更新しないことを確認する。文字列一致の検査だけで動作検証済みとしない。
- [x] 同梱ファイルだけを空の一時repoへ配置し、架空のtask・scheduleを用意して `npm ci` → day-plan生成 → 投稿スクリプトの `--dry-run` を実行する。元のdaybookへの参照なしで完結し、設定した通知先と有効なリンクを出力することを確認する。投稿の重複抑制は同梱版にもAPIモックのテストを適用する。
- [ ] 既存package・独自workflowを持つfixtureへの配置でも既存設定を保持することを確認する。配布archiveを生成・展開し、隠しディレクトリ `.github/workflows/`、3つの実装スクリプト、packageとlockが欠落なく含まれること、展開したassetから同じ動作確認ができることを検証する。
- [x] スキルの `quick_validate.py`、関連生成物の検証、両repoの `git diff --check` を実施する。実施結果をこの節に追記し、完了した項目だけチェックする。skill validation、Mavenによるindex生成、両repoのdiff check、本体8テスト、asset単独8テスト・生成・投稿dry-runが成功した。

### 5. 引き渡し・運用反映

- [x] 変更ファイル、採用cron、日付判定、旧マーカー互換、テスト結果を報告する。ローカル実装完了、スキル配備、既定ブランチへの反映、実Issue投稿、メール受信確認の状態を分けて記録する。
- [ ] 運用反映の依頼を受けたら、daybookの変更を既定ブランチへ反映し、スキルを所定の手順で配備する。今回の計画記録だけを根拠にcommit/push・merge・workflow dispatch・Issue投稿は行わない。
- [ ] 反映後は定時実行の履歴とIssueコメントを読み取り確認する。同日の再実行は追加通知を生まないことを確認し、メール受信は利用者側の結果を記録する。定刻に未実行であることだけを実装不良や完了済みの根拠にしない。

## igapyon-miku-daybook 作成計画（Luna向け・2026-09-14）

当初の目的：daybookのtask・schedule・activity・day-planを、自然文の依頼から管理できるスキルを作る。初版sourceは `8849b69` / PR #366（`4522ec4`）でマージ済み。

初版時は `SKILL.md`、3つのreference、`agents/openai.yaml`、生成 `index.json`、READMEのskill一覧を追加し、validator・生成・diff確認が成功していた。現在は後続変更でreferenceとassetを拡張し、補助 `index.json` は任意化方針に従って削除済み。

以下は2026-09-14の初版計画として保持する。当時の新規記録の日付キー、5列一覧、1日3回通知、手書きday-plan保持などを現行の既定として使わない。旧 `planned_date` / `due` は互換用aliasとして残る。現行は [records.md](skills/igapyon-miku-daybook/references/records.md)・[operations.md](skills/igapyon-miku-daybook/references/operations.md)・[notification.md](skills/igapyon-miku-daybook/references/notification.md) を確認する。未チェック欄を一括で未実装とは判定せず、モデル動作・配備等の証拠不足は別に残す。

### 0. 作成先と初版の範囲

- [x] 正式名、ディレクトリ名、front matterの`name`を`igapyon-miku-daybook`で統一する。呼び出し用の短縮名は`miku-daybook`。`miku-daybook-skills`は将来独立リポジトリを作る場合の候補名であり、今回はリポジトリを新設しない。
- [x] 作成先は`skills/igapyon-miku-daybook/`。対象データは姉妹リポジトリ`../daybook/`。実行時はユーザー指定の対象パスを優先し、READMEと記録構成を確認する。ユーザー固有の絶対パスをスキルへ埋め込まない。
- [x] 初版は指示・参照資料を中心にする。通常のMarkdown編集はAgentが行い、day-planの機械的生成はdaybook側の既存スクリプトを使う。新規CLI、MCPサーバー、Office変換、独立した通知システムは作らない。
- [x] Issueとtaskの双方向同期は検討段階のまま対象外とする。通常の記録依頼をcommit・push・Issue投稿・メール送信の依頼と扱わない。明示されたGit操作は利用可能なmiku-scmへ引き継ぐ。

### 1. 実装開始時の確認

- [x] このリポジトリのREADME、GOAL、TODO、DECISIONS、HANDOFFとGit状態を読み、今回の作業と既存SCM改善作業を区別する。`-done`ブランチや未コミット変更がある場合、適用される作業ブランチの運用に従い、既存変更を巻き込まない。
- [x] `../daybook/README.md`を運用ルールの正本として読む。全年月の記録配置を確認し、task・schedule・activity・day-planの代表例を読む。月ごとの一覧だけから全件と判断しない。
- [x] `../daybook/scripts/day-plan.mjs`、`generate-day-plan.mjs`、`post-day-plan.mjs`と対応テスト、package.json、`.github/workflows/day-plan-notify.yml`を確認する。現在の機能と未実装機能を区別する。
- [x] スキル作成環境の`skill-creator`を参照する。既存の`igapyon-diary-writer`は別リポジトリの公開日記用なので、名前と発火条件を混同しない。

### 2. 成果物を作る

- [x] `SKILL.md`：目的、対象repoの決定、発火条件、操作の振り分け、正本の優先順、編集後の確認を記載済み。正式名・短縮名、daybookの記録操作、一般的なTODO相談や公開diaryとの境界を設けた。2026-10-26にsourceで再確認。
- [x] `references/records.md`：配置、命名、採番、front matter、状態、日付解釈、リンク、4種類の最小記録例を記載済み。後続の予定期間・Backlog等を含む現行sourceで再確認。
- [x] `references/operations.md`：task・schedule・activity・day-planの操作と完了判定を記載済み。以下の初版仕様からの変更は現行referenceを優先する。
- [x] `references/notification.md`：Actions・Issue通知、設定、実行履歴・投稿・メール受信の切り分けを記載済み。通知操作時に読む入口はSKILLに実装済み。
- [ ] `SKILL.md`から各referenceを読む条件を明記する。daybook READMEと説明が食い違う場合はユーザーの最新指示を優先し、現行README・実装を確認して差異を報告する。個人のタスク本文や変更されやすい設定値をスキルの固定仕様として持たない。
- [ ] UI metadataを作る場合はskill-creatorの`references/openai_yaml.md`を読んで整合させる。単に既存スキルが明示呼び出し中心だからという理由で、非表示につながるdiscovery設定を追加しない。

### 3. 記録の配置・データ契約

- [ ] `YYYY/YYYYMM/activities/activity-YYYYMMDD.md`は活動日ごとに1ファイル。`schedules/schedule-YYYYMMDD-name.md`は予定1件につき1ファイル。`tasks/task-YYYYMM-NNNNN-name.md`はタスク1件につき1ファイル。`day-plan/day-plan-YYYYMMDD.md`は対象日のスナップショット。
- [ ] taskは作成月に置き続け、scheduleは開催月、activityは活動月、day-planは対象月に置く。9月作成の10月期限taskを10月へ移動しない。予定の開催月変更ではファイル移動と参照元リンク修正を行う。
- [ ] taskのIDは`task-YYYYMM-NNNNN`。月内5桁連番を既存ファイルとGit履歴の使用済み最大値から採番する。削除・欠番の再利用、既存IDの詰め直しをしない。履歴が不足して最大値を確定できなければ、その不足を明示する。
- [ ] task必須項目は`type/id/status/created`。任意項目は`planned_date/planned_action/planned_week/due/due_month/completed`。activityは`type/date`、scheduleは`type/date`と必要な`start/end/doors`、day-planは`type/date/generated`を使う。日付は`YYYY-MM-DD`、時刻は引用符付き文字列。
- [ ] `todo/in_progress/done/cancelled`と本文の状態チェック欄を一致させる。元ネタ作成、送付、資料完成などの部分進捗を区別し、報告された工程だけをチェックする。完了日はユーザーの報告と対象日に基づく。
- [ ] 今日・明日はAsia/Tokyoで解釈し、対象日を出力する。年の省略は会話の対象年に基づく。月しかない期限は`due_month`に保存し、勝手に月末へ変換しない。EODや午前中などの指定は本文にも残し、時刻を推測しない。

### 4. 操作ごとの手順

- [ ] task追加：「TODO追加」であっても具体的な作業なら個別taskへ登録する。アイデア段階の検討はTODOへ置く。既存の同じ作業を確認してから新規採番し、ユーザーがまとめると指定した内訳は1件のチェックリストにする。
- [ ] task更新：IDで対象を特定し、状態・着手日・期限・本文の該当箇所を整合させる。短いIDが複数月で一致する場合は月やタイトルで特定する。作成日とIDを変更しない。
- [ ] task一覧：列を`ID / Status / Start / Due / Title`にする。Startは`planned_date`、Dueは`due`、なければ`due_month`、未設定は`—`。原則全年月から未完了を表示し、完了を含む指定にも対応する。複数月の場合は完全なIDを表示する。7日間制限は通常のタスク一覧へ適用しない。
- [ ] schedule追加・変更：開催日、時刻、会場、参加状況、元資料へのリンクを記録する。同日でも別イベントは別ファイル。参加取消し・別公演への変更では関連準備taskとリンクを確認し、購入済みと申込済みを混同しない。
- [ ] activity追記：その日の既存ファイルに実施事実を追記する。一つの出来事の場所・楽器・内容を一つの項目にまとめる。タスク作業の記録依頼ならIDまたは相対リンクを付ける。task完了を推測しない。
- [ ] 入力メールやイベント資料：必要な要点と元URLを記録し、原文と要約を区別する。貼り付け済み内容で足りる記録では外部アクセスを前提にしない。URLだけの依頼で内容を取得できない場合は、不明項目を創作しない。
- [ ] 編集後：YAML、IDとファイル名、日付、チェック欄、相対リンク、Git差分を確認する。変更したファイルと要点を短く伝える。一覧の依頼だけでデータ修正しない。

### 5. day-planと通知の扱い

- [ ] 対象日から+6日までの7日間を扱う。未完了taskの当日`planned_date`を今日の実施項目、範囲内`due`を近い期限、未来の`planned_date`を近々の実施予定、範囲内scheduleを近々の予定、期間が重なる`planned_week`を実施予定週として表示する。
- [ ] 完了・中止、期限超過だけのtask、期限未定だけのtask、対象日+7日以降だけの情報は現行day-planには含めない。月期限を日付期限に補完しない。この抽出は生成AIなしで動くことを説明する。
- [ ] repoルートで`node scripts/generate-day-plan.mjs --date YYYY-MM-DD --output-root workplace/generated`を利用する。手書きday-planを自動で上書きせず、ユーザーが正式配置への作成を依頼した場合だけ配置・リンクを確認する。生成物よりtask/scheduleを正本とする。
- [ ] Actionsは現在JST 06:00/12:00/18:00、UTC cronは`0 21 * * *`、`0 3 * * *`、`0 9 * * *`。READMEとworkflowから実行時に再確認する。既定ブランチへの反映が必要で、実行・配送の定刻保証はしない。
- [ ] 通知設定はRepository variablesの`DAYBOOK_ISSUE_NUMBER`と`DAYBOOK_NOTIFY_ENABLED`。現行Issue #3やメンション先を他repoへ決め打ちしない。コメントの重複判定は日付＋実行枠、手動はmanual。生成成功、Issue投稿成功、メール受信成功を分けて報告する。

### 6. 既知の差異を実装判断に反映する

- [ ] task 00014の`planned_date: 2026-09-30`は実装完了目標として登録されており、READMEのStart＝着手日と意味がずれる。初版ではこの登録例を一般化しない。実装完了目標と最終移行期限は本文で区別し、既存データの修正・マイルストーン項目追加は別の変更として扱う。
- [ ] task 00003は依頼に「9/15 EOD」があるが現行front matterは日付のみ。新しい記録では本文にEODを保存する。既存データの修正はスキル作成に便乗して実行しない。
- [ ] `loadRecords`はrepo全体を再帰探索しており、検証用のtasks/schedulesがworkplace等にあると拾う可能性がある。正式な記録範囲を確認し、受入fixtureはdaybookの外に作る。探索範囲のコード修正が必要ならdaybook側の別タスクとして記録する。

### 7. 受入検証

- [ ] 仮データの一時Gitリポジトリを作り、読み取り用の正本と編集結果を比較する。実タスク、実Issue、実メールを検証で変更しない。
- [ ] 9月に10/31期限taskを追加→9月tasksへ保存。10月scheduleを追加→10月schedulesへ保存。削除済み00002と現存00003を含む履歴→00004以降へ採番。月間重複IDでは対象を誤更新しない。
- [ ] 「9/14着手、9/18期限」→StartとDueを分離。「9/15 EOD」→日付と本文修飾を保持。「10月まで」→月期限として扱う。実装目標と移行期限を着手日に混ぜない。
- [ ] 「ドラフト送付済み」→部分進捗のみ更新。「今日のactivityにも」→当日に追記。「午後、会場で合奏、バイオリン」→一つの活動項目。「一覧」→5列、未設定`—`、月跨ぎ表示、ファイル変更なし。
- [ ] day-planは対象日と+6日を含み、+7日と完了・中止を除外。月末・年末の範囲、予定週の重なり、相対リンク、既存の手書きday-plan保持を確認する。既存テストを使える部分は再利用し、スキルの文言一致だけのテストを量産しない。
- [ ] 「このスキル名は妥当？」、公開diaryの執筆、単なる一般TODO相談でdaybookの変更を始めないことを確認する。スキル単体の記録操作とSCM・外部通知の依頼を区別できることを確認する。
- [ ] `skill-creator`の`quick_validate.py`でスキルを検証する。全referenceの導線、未置換テンプレート、個人情報混入、絶対パスの固定、未実装機能の断定がないことを確認する。

### 8. 登録と完了条件

- [ ] このrepoのREADMEのスキル一覧に名前・用途を追記する。indexが必要な箇所は既存の`miku-indexgen`手順で生成し、手書きしない。関係のないスキルや外部skill lockを更新しない。
- [ ] `git diff --check`と受入検証の結果をこの節に残し、実施済みだけチェックする。スキル作成完了とCodexへの配備、commit/push、通知実機確認は別々に報告する。
- [ ] 配備を依頼された場合は`sh scripts/sync-codex-skill.sh igapyon-miku-daybook`と`--check`を使う。配備先への書き込み権限と既存差分を確認する。
- [ ] 完了条件：Lunaが会話履歴なしでSKILL.mdから必要なreferenceを選べ、追加・期限更新・部分進捗・活動記録・5列一覧・7日間day-plan生成を正しく実行できる。仕様上の差異と未実装事項を完成済みとして扱わない。


### 当時の検討候補（採否未照合）

- [ ] 必要性が明確になったら writer skill を追加する
- [ ] skill 配布先が必要になったら mirror 方針を決める
- [ ] UI metadata が必要になったら skill 用の `agents/openai.yaml` を検討する

## igapyon-reviewer 改善 TODO

- [x] `SKILL.md` に全レビュー共通の短い実行・検証フローを追加する
  - 対象範囲を確定する
  - 必要な reference だけを選択する
  - finding の根拠をファイル、行番号、コマンド結果などで示す
  - 実行していない検証と残余リスクを明示する
  - 2026-07-16: `Core Review Workflow` として反映した
- [x] 汎用 Code Review の reference と `references/INDEX.md` の導線を追加する
  - correctness、regression、error handling、security、test evidence を扱う
  - Software Completion Review との役割の違いを明記する
  - 2026-07-16: `references/20-targets/code/code-review.md` を追加した
- [x] Code Review の forward test で見つかった `.DS_Store` 同期契約の不整合を修正する
  - `scripts/sync-codex-skill.sh` から `--delete-excluded` を外し、除外対象を
    drift として報告・削除しないようにした
  - 一時 Codex home で `--check` と同期後も配備先の `.DS_Store` が残ることを確認した
- [x] project convention の分類を複数軸へ整理する
  - project family、artifact type、公開・ライセンス形態を分離する
  - `igapyon-managed Agent Skill` と OSS / private-proprietary を併記可能にする
  - classification 出力候補から欠落している `igapyon-managed Agent Skill` を修正する
  - miku-soft、Maven、license、Agent Skill 固有規則を個別条件で適用する
  - 2026-07-16: `Project Convention Detection Review` を更新した
- [x] 複数 review lens の出力統合規則を定義する
  - 通常は単一の severity 順 findings に統合する
  - safety-first と全体 severity 順の優先関係を明記する
  - 重複 finding と「問題なし」ブロックの扱いを定める
  - 2026-07-16: `Output Integration` として反映した
- [x] `references/INDEX.md` の参照条件を明確にする
  - AI Text Naturalness は AI らしさが論点の場合に限定する
  - Japanese Public Text Final Check は公開前の最終確認に限定する
  - Agent Skill CLI Integration Review は CLI/runtime がある場合に限定する
  - Read-Only Skill Content Format Review は reference-only の場合に限定する
  - 2026-07-16: target と timing の導線へ条件を追記した
- [x] `igapyon-reviewer` 自体に関する meta work を reviewer workflow の発火対象から除外する
  - 対応する prompt lint Rule: `agent-skill/activation-boundary-mismatch`
  - `skills/igapyon-reviewer/SKILL.md` の frontmatter と本文に、単なる名前の言及、
    存在確認、この skill 自体の説明・レビュー・更新は meta work として扱う境界を追加する
  - should-trigger 例として「`igapyon-reviewer` を使ってコードをレビューする」を確認する
  - should-not-trigger 例として「`igapyon-reviewer` とは何か」、
    「`igapyon-reviewer` の `SKILL.md` をレビュー・更新する」を確認する
  - fresh session または同等の activation matrix で、reviewer workflow と meta work が
    正しく分離されることを検証する
  - 2026-07-16: frontmatter と本文へ meta-work carve-out を追加し、独立した
    activation matrix で should-trigger 2件、should-not-trigger 3件を確認した
- [x] 全 review lens の出力を、単一の再利用可能な統合レポート契約へそろえる
  - 対応する prompt lint Rule: `context/weak-template`
  - `references/templates/consolidated-review-report.md` などに、severity、場所・根拠、
    影響、提案、確認済み／不確実／未確認の区別を含む共通 shape を定義する
  - `SKILL.md` から共通 shape を直接案内し、各 reference の `Review Output` は
    standalone report を要求せず、統合 findings に追加する lens 固有 field だけを示す
  - AI Text Naturalness の `Overall: Low / Medium / High` などの lens 固有 rating は、
    finding severity と混同しない位置づけを明記する
  - safety-first、全体 severity 順、重複 finding の統合、未実施範囲の明示を含む
    multi-lens の最小例を追加する
  - 変更後に Markdown link、`index.json` 再生成差分、代表的な multi-lens 出力を検証する
  - 2026-07-16: canonical template と multi-lens 例を追加し、全 lens の
    `Review Output` を統合契約へ接続した。独立テストで単一レポート、severity 順、
    evidence、lens 統合、未確認範囲の出力を確認した
- [x] Prompt Language Checks を、モデル・runtime・評価根拠がある場合だけ適用する規則へ直す
  - 対応する prompt lint Rule: `context/stale-or-unversioned-context`
  - `references/20-targets/agent-skill/agent-skill-review.md` の
    `Prompt Language Checks` と対応する severity 例を更新する
  - 英語のほうが安定するという判断を使う場合は、対象モデル、reasoning/runtime、
    評価方法、確認日または根拠を記録する
  - 根拠がない場合は Japanese-only を finding にせず、対象環境で比較評価する候補として扱う
  - 日本語のみで書かれた skill を、言語だけを理由に自動で Low finding にしない
    forward-test case を追加する
  - 2026-07-16: model/version、reasoning/runtime、比較 prompt、評価方法、確認日を
    必要な evidence として定義した。no-evidence の独立テストで言語由来の finding が
    出ず、比較性能だけが未確認範囲として残ることを確認した
- [x] [Medium] 統合レポート契約を全 review lens で完全に一本化する
  - 正本は `references/templates/consolidated-review-report.md` とし、finding の field 名と
    並び順を各 reference で再定義しない
  - `references/20-targets/code/code-review.md` の `Review Output` から独自 field 一覧を除き、
    `Lens`、`Issue`、`Why it matters` を含む canonical field を使う指示へそろえる
  - `references/10-perspectives/safety-and-respect/safety-and-respect-review.md` の
    safety-first は「レビュー時に最初に確認する」と「最終出力では同じ severity 内で先に
    並べる」を分けて記述し、`SKILL.md` の全体 severity 順と矛盾させない
  - 各 lens の `Review Output` は canonical template へのリンク、lens 固有の assessment
    notes、review mode の制約だけを残し、共通契約の重複記述を削減する
  - `rg -n 'User or system impact|Report serious safety or respect concerns first' skills/igapyon-reviewer`
    を実行し、旧 field 名と曖昧な優先順位表現が残っていないことを確認する
  - code finding と safety finding を含む multi-lens forward test を実施し、Critical → High →
    Medium → Low、同一 severity では safety-first、全 finding が canonical field を使うことを
    確認する
  - `mvn generate-resources` を実行し、`skills/igapyon-reviewer/index.json` の差分が変更した
    Markdown の size など意図した更新だけであることを確認する
  - 2026-07-17: canonical template を field 名と最終順序の唯一の正本として明記し、
    Code Review の独自 field と Safety Review の曖昧な順序を修正した。28 lens すべての
    template 導線を静的検証し、共通契約の重複記述を削減した
  - 2026-07-17: Codex CLI 0.144.5 / gpt-5.6-sol の fresh session で Code と Safety の
    multi-lens test を実行し、Critical Safety → Critical Code → Medium Code、canonical field、
    `REVIEWER WORKFLOW` を確認した
- [x] [Medium] miku-soft の著作権 header 判定から固定年 `2026` を除く
  - 対象は `references/00-start-here/project-convention-detection-review.md`、
    `references/10-perspectives/rights-and-licenses/rights-and-originality-review.md`、
    `references/30-timing/release/software-completion-review.md` とする
  - header 例は `Copyright <YEAR> Toshiki Iga` などの placeholder にし、年、権利者、SPDX は
    対象 repository の文書化された規約または確認済み既存 header から判定する
  - 単年、年範囲、原著作年を許容し、確認済み規約がない場合は固定年との差を finding にしない
  - `rg -n 'Copyright 2026 Toshiki Iga' skills/igapyon-reviewer` の結果が 0 件になることを
    確認する
  - `2026` 単年、`2026-2027` 年範囲、header 規約不明の3ケースで forward test を実施し、
    確認済み規約との不一致だけが finding になることを確認する
  - `mvn generate-resources` を実行し、`skills/igapyon-reviewer/index.json` を更新する
  - 2026-07-17: 3 reference の固定年を `<YEAR>` と確認済み repository 規約に基づく
    判定へ変更し、固定文字列の残存 0 件と index 更新を確認した
  - 2026-07-17: Codex CLI 0.144.5 / gpt-5.6-sol の fresh session で単年一致、年範囲一致、
    規約不明、確認済み規約との不一致を検証し、不一致ケースだけが finding になることを
    確認した
- [x] [Medium] 修正済み `igapyon-reviewer` をローカル Codex 配備先へ同期して再検証する
  - 上記2タスクの内容と生成済み `index.json` を確定してから実施する
  - `sh scripts/sync-codex-skill.sh igapyon-reviewer` で source を `$CODEX_HOME/skills/` へ同期する
  - `sh scripts/sync-codex-skill.sh --check igapyon-reviewer` が終了コード 0 になることを確認する
  - VS Code の `Developer: Reload Window`、または `codex exec --ephemeral` の fresh session
    で source 版を読み直す
  - should-trigger として「`igapyon-reviewer` を使って別のコードをレビューする」、
    should-not-trigger として単なる名前の言及、存在確認、`igapyon-reviewer` 自体のレビューを
    実行し、reviewer workflow と meta work が分離されることを確認する
  - code と safety の multi-lens review を1件実行し、配備版でも canonical report、severity 順、
    同一 severity の safety-first が守られることを確認する
  - 実施日、同期 check、activation matrix、multi-lens test の結果をこの項目へ追記して完了にする
  - 2026-07-17: source をローカル Codex 配備先へ同期し、`--check` の終了コード 0 を確認した
  - 2026-07-17: Codex CLI 0.144.5 / gpt-5.6-sol の独立した ephemeral session で、別対象の
    明示レビューは `REVIEWER WORKFLOW`、単純言及、存在確認、self-review は `META WORK` と
    なることを確認した。multi-lens test でも canonical report と safety-first を確認した

## 過去のAI Agent作業記録（2026-07〜09）

以下は当時の計画・実施記録。現在の優先作業は本ファイル冒頭の `AI Agent Current Tasks` を参照する。各Stepの実行順、当時のbranch・未commit・配備状態を、今の実行指示へ読み替えない。

### 当時のタスク

- [ ] miku-scm Windows 11 publication 対応
  - [詳細実装計画](https://github.com/igapyon/miku-scm-skills/blob/v0.8.1/WINDOWS11-PUSH-PLAN.md) の W00 → W09 を順番に処理する。
  - 2026-09-12: 共通 runner、path containment、publication/recommit の `win32` 経路を実装済み。
    native Windows 11 smoke と hosted CI 実行結果は未取得。進捗と検証結果の正本は上記計画。

- [x] [Completed: igapyon-github-writer 固定Runner改善]
  `igapyon-miku-scm`の最新固定Runnerから、安全性、PR対象解決、大差分耐性、
  AI Agent関与削減、承認handoff、CLI自己記述性、性能計測を取り込む。以下の
  Step 0からStep 8までを順番に実行し、各Stepのfocused test成功後に次へ進む。

  - 作業境界:
    - `igapyon-github-writer`の既存境界を維持し、`gh`、network access、remote
      mutation、push、PR作成、tag、Release、Issue操作を追加しない。
    - このTODOの記録と実装は、ユーザーの明示指示なしに`git commit`、`git push`、
      `~/.codex/skills`への同期を許可しない。
    - 既存の未コミット差分を保持する。対象外fileをrestore、reset、削除、formatしない。
    - 未実装の将来挙動を現在のnormative referenceへ先行記載しない。各StepでRunner、
      manifest、normative reference、contract testを一つのversioned bundleとして更新する。
    - 生成物`skills/igapyon-github-writer/scripts/github-writer-workflow-contract-lock.mjs`と
      `skills/igapyon-github-writer/references/workflow-contracts.md`は手編集しない。
    - Mechanical workflowのGit command列、結果分類、次操作判断をAI Agentへ戻さない。
      Writing workflowだけがbounded evidenceから一度の文章生成を許可する。

  - 2026-08-12の確認済み基準:
    - branchは`devel-tiga0812pfi`で`origin/devel`を追跡している。
    - `npm run test:github-writer`は16件成功、workflow contract drift checkは9件成功、
      Skill validationと`git diff --check`は成功している。
    - `references/deterministic-runner.md`には、manifest、Runner、normative MD、
      contract test、generated lock、run recordsを一つのbundleとして扱う共通契約を
      追加済みで、`index.json`はそのsize変更を反映している。両変更は未コミットである。
    - 対象外の既存変更として`pom.xml`、`skills/igapyon-miku-scm/scripts/miku-scm-run.mjs`、
      `skills/igapyon-mikuku-agent/references/VERSION.md`がある。これらを変更しない。
    - github-writerのworkflow contractは9件で、shared runtime sources、normative spec、
      contract testのSHA-256をpairへ含む。このmiku-scmより強い契約を維持する。

  - [x] [Step 0 / P0: baselineと差分境界を固定] 実装開始前の再現可能な基準を保存する。
    - `git status -sb`、`git diff --stat`、github-writer対象diffを確認し、対象外差分を記録する。
    - 次を実行し、失敗があれば新規実装へ進まず、このStepへ失敗test名と原因を追記する。
      1. `npm run test:github-writer`
      2. `node skills/igapyon-github-writer/scripts/github-writer-workflow-contracts.mjs --check`
      3. `python3 /Users/igapyon/.codex/skills/.system/skill-creator/scripts/quick_validate.py
         skills/igapyon-github-writer`
    - 現行Runnerのworkflow listと各workflow helpをJSONで保存せずに検査し、workflow ID、
      required flags、mutation level、approval gate、network境界の基準をtestへ固定する。
    - 完了条件: branch、変更file、9 workflow、test件数、contract状態をこの項目だけから
      再現できる。
    - 2026-08-12: `devel-tiga0812pfi`で、対象外の既存変更（`pom.xml`、miku-scm runner、
      mikuku VERSION）を保持したまま開始した。開始時はgithub-writer 9 workflow／16 testで
      contract driftなし。実装後は12 workflow／32 testとなり、baselineとの差はこの項目と
      各Stepの完了記録から追跡できる。

  - [x] [Step 1 / P0: recommitのbackup完全性と`-done`凍結]
    soft resetより前の最後の安全境界をRunner内で保証する。
    - 変更対象:
      - `skills/igapyon-github-writer/scripts/github-writer-operations.mjs`
      - `skills/igapyon-github-writer/references/pr-soft-reset-recommit.md`
      - `skills/igapyon-github-writer/tests/github-writer-operation.test.mjs`
      - workflow contract生成物
    - preflightとapply再検証の両方で、空branch、detached HEAD、末尾`-done` branchを拒否する。
      `-done` branchではplan、backup、reset、commitを作成しない。
    - `git branch <backup> HEAD`成功直後に
      `git rev-parse --verify refs/heads/<backup>^{commit}`を実行し、結果がreviewed
      pre-reset HEADと完全一致することを確認する。一致前に`git reset --soft`を呼ばない。
    - backup commandを呼んだ後の検証失敗は自動retryしない。attempt recordをnon-retryableで
      残し、HEAD、index、worktreeを変更せず、mutation stateを推測でsafeにしない。
    - 必須test:
      - backup branchが旧HEADを指す正常case。
      - injected Git runnerがbackupを別commitへ解決するcaseで、resetとcommitが0回、HEAD不変。
      - `-done` branchのpreflight/applyがplanまたはmutation前に停止するcase。
      - backup名競合とbackup command failureで既存のnon-retry契約が維持されるcase。
    - 完了条件: `node --test skills/igapyon-github-writer/tests/github-writer-operation.test.mjs`
      が成功し、backup実体の検証なしにresetへ到達する経路が存在しない。
    - 2026-08-12: backup作成後に`refs/heads/<backup>^{commit}`を検証し、reviewed HEADと
      不一致ならreset前に停止するよう実装した。preflight／apply両方で`-done` branchを
      拒否し、backup mismatch、apply時凍結、正常recommitのfocused testを確認した。

  - [x] [Step 2 / P0: PR既定対象を完全なbranch範囲へ変更]
    PR本文が最新1commitだけを誤って説明する品質劣化を防ぐ。
    - 変更対象:
      - `skills/igapyon-github-writer/scripts/github-writer-evidence.mjs`
      - `skills/igapyon-github-writer/SKILL.md`
      - `skills/igapyon-github-writer/references/pr-writing.md`
      - `skills/igapyon-github-writer/tests/github-writer-evidence.test.mjs`
      - manifest、help、workflow contract生成物
    - explicit commitまたはrangeは現在どおり最優先し、一切拡張しない。
    - `pr.evidence`で`--target`省略時は、現在branchとHEADを一度取得し、baseを次の順に
      local Gitだけで解決する。
      1. 現在feature branch自身のremote counterpartではないdistinct upstream。
      2. local `origin/HEAD`。
      3. local `origin/devel`。
    - baseがHEADのancestorであることを確認し、`<base-commit>..HEAD`のcommit数を数える。
      - 0件: PR対象なしとしてsafe stop。
      - 1件: 現在どおりsingle-commit evidence。
      - 2件以上: log、diff、changed filesを完全な`<base-commit>..HEAD`から取得し、
        `recommit_recommended: true`を返す。
      - base未解決: 現行互換としてlatest single commitへfallbackし、
        `resolution: default-latest-single-commit-base-unresolved`を明示する。
    - evidenceへ`base`、`base_source`、`base_commit`、`ahead_commit_count`、
      `resolved_log_target`、`resolved_diff_target`を含め、SHA-256算出対象にする。
    - 必須test: explicit single/range、base未解決fallback、1commit ahead、2commit ahead、
      base非ancestor、0commit、feature counterpart upstream除外をtemp repositoryで確認する。
    - 完了条件: target省略時に複数commitのPR内容が欠落せず、明示targetの意味が変わらない。
    - 2026-08-12: target省略時にdistinct upstream、`origin/HEAD`、`origin/devel`をlocal
      Gitだけで順に解決し、1 commitはsingle、2 commits以上はbase-to-HEAD rangeにした。
      fallback、matching upstream除外、0件、非ancestor、explicit single/rangeをfixtureで確認した。

  - [x] [Step 3 / P0: 大差分、textconv、bounded診断]
    Git出力の大きさやrepository固有rendererで固定Runnerが停止しないようにする。
    - 変更対象:
      - `skills/igapyon-github-writer/scripts/github-writer-core.mjs`
      - `skills/igapyon-github-writer/scripts/github-writer-evidence.mjs`
      - `skills/igapyon-github-writer/references/github-writing-rules.md`
      - `skills/igapyon-github-writer/references/deterministic-runner.md`
      - evidence/platform/policy testsとworkflow contract生成物
    - evidence用のすべての`git diff`へ`--no-ext-diff --no-textconv --no-renames`を固定し、
      repository-local external diffとtextconvを実行しない。引数順もcontract testで固定する。
    - `spawnSync`のGit capture上限を暫定的に64 MiBへ統一する。patch本文は従来どおり
      120,000文字で切り詰め、structured resultへ全diffを載せない。
    - Git失敗messageへraw stdoutを連結しない。exit code、signal、spawn error code、
      stdout byte数、stdout SHA-256、bounded stderrだけを返す。secret候補とfile内容を出さない。
    - changed filesとdiff statにも明示上限と`*_truncated` fieldを設け、result bytesが
      repository sizeへ無制限に比例しないようにする。
    - 必須test:
      - `.gitattributes`のtextconvが失敗するfixtureでも内部diffだけでevidenceが成功する。
      - 24 MiBを超える実Git patchでRunnerがbuffer failureにならず、patchが120,000文字以下、
        `patch_truncated: true`となる。
      - 大きなstdoutを伴うGit failureでraw本文がresultへ現れず、診断sizeがboundedとなる。
      - macOSとWindowsで同じLF正規化、digest、truncation contractとなる。
    - 完了条件: 大差分をAI Agentへ返さず、固定Runner内で安全に要約可能なevidenceへ変換する。
    - 2026-08-12: Git captureを64 MiBへ統一し、evidenceの全diffを
      `--no-ext-diff --no-textconv --no-renames`で固定した。25 MiB実diff、失敗するtextconv、
      bounded failure diagnostic、patch/file-list/stat truncationをfocused testで確認した。

  - [x] [Step 4 / P1: thin prompt routerと固定human output]
    Mechanical workflowの前後でAI Agentが読む・考える量を削減する。
    - 変更対象:
      - `skills/igapyon-github-writer/SKILL.md`
      - workflow manifest、help、evidence、output modules
      - `references/deterministic-runner.md`、`references/runtime-and-observability.md`
      - CLI、evidence、human-output testsとworkflow contract生成物
    - manifestへ`runtime_references`と`design_references`を分離して追加する。通常の
      Mechanical workflowは`runtime_references: []`とし、Agentが詳細MDを毎回読まない。
    - writing evidenceは、language、audience、output shape、source rule、unsupported claims、
      generation passesを含むversioned `writing_contract`を返す。Agentはこのcontractと
      bounded evidenceだけから一度作文する。
    - Mechanical workflowでは構造化fieldを次の固定workflowへ渡す必要がない限り
      `--format human`を使い、Runnerの`human_output`を逐語的に返す。Agentは要約、補完、
      次操作の推測を行わない。
    - `human_output_schema_version`を追加し、success、ready-for-approval、not-applied、
      conflict、partial、unresolvedを固定英語で区別する。入力由来の日本語は翻訳しない。
    - snapshot testで各workflow classのhuman outputを完全一致検証する。不足表示は
      Agent補完ではなくRunnerとsnapshotを修正する。
    - 必須test: normal mechanical pathのruntime reference file数が`SKILL.md`だけとなり、
      writingはexpected model pass 1、mechanicalはrunner後0を宣言する。
    - 完了条件: 通常のbranch status、backup結果、recommit結果をAgentの再要約なしで報告できる。
    - 2026-08-12: `SKILL.md`をfixed runner優先の薄いrouterへ縮め、manifestの
      `runtime_references: []`とdesign referencesを分離した。human output schemaと
      success/ready-for-approval/not-applied/conflict/unresolvedのsnapshot testを追加した。

  - [x] [Step 5 / P1: local approval handoff]
    承認後にAgentがplan path、digest、apply引数を再構成しないようにする。
    - 変更対象:
      - 新規のfocused handoff moduleとtest（`scripts/`と`tests/`配下）
      - `github-writer-run.mjs`、manifest、help、output、observability
      - `SKILL.md`、`references/deterministic-runner.md`、backup/recommit references
      - workflow contract生成物
    - `backup.preflight`と`pr.recommit.preflight`の成功時に、apply workflow、plan path、
      plan SHA-256、repository identity、contract pair、created time、`pending` stateを持つ
      immutable handoffを`workplace/github-writer/handoffs/`へatomic保存する。
    - 固定workflow IDを`approval.handoff.list`、`approval.handoff.apply`、
      `approval.handoff.dismiss`とする。remote workflowとbatch applyは追加しない。
    - exact `igapyon-github-writer approve`はpendingがちょうど1件の場合だけ適用する。
      exact `approve <handoff-id>`と`dismiss <handoff-id>`は完全なIDだけを受け付ける。
      AgentはIDを推測、短縮、自動選択しない。
    - applyはhandoff内の固定argument vectorを復元し、semantic inputとcontract pairを変更しない。
      attempt開始前にpendingから`applying`へ一度だけ遷移し、成功、not-applied、conflict、
      unresolvedを保存する。unresolvedを自動retryしない。
    - 必須test: pending 0/1/複数、exact ID、unknown/abbreviated ID、dismiss、contract drift、
      plan digest drift、apply success、mutation後failure、二重apply拒否を確認する。
    - 完了条件: 人間承認後のAgent tool callがhandoff apply一回だけで、plan引数再構成がない。
    - 2026-08-12: `approval.handoff.list`／`apply`／`dismiss`を追加した。preflightから
      exact plan identityとapply contractをsealed handoffへ保存し、0/1/複数pending、full ID、
      dismiss、contract／plan digest drift、double apply、unignored operational outputを確認した。

  - [x] [Step 6 / P1: CLI、manifest、状態分類を自己記述化]
    CLI contractとRunner実装の二重定義を減らす。
    - manifest option schemaへrequired、conditional required、choices、repeatability、
      min/max occurrences、default、network access、operational artifactsを記録する。
      generic parserはこのschemaでsyntaxを検証し、workflow固有の意味検証だけをdelegateへ残す。
    - `operational` mutation levelをhelpのsafety vocabularyへ正式追加し、domain mutationなしで
      plan/draft/run recordを書く状態として定義する。readonly/local/remoteとの違いを固定する。
    - `--version`をmetadata-only pathとして追加する。root `pom.xml`をsource時の権威とし、
      installed Skill用にRunnerへ同じversionを埋め込み、alignment testでdriftを拒否する。
    - unknown workflow、invalid format、unknown option、missing/duplicate optionへstable CLI error
      schema、error code、bad argument、bounded suggestions、exact help commandを返す。
    - help/list/version/parse failureはdelegate、Git、network、run artifact writeを行わない。
    - `contract_sources`へhelpと新しいshared runtime moduleを漏れなく追加し、CLI contract変更で
      old apply planがfail closedとなることをtestする。
    - 完了条件: manifestから全workflow helpを機械生成でき、parser/help/manifest drift testが通る。
    - 2026-08-12: manifest option schemaからgeneric parserとhelpを生成し、`--version`、stable
      parse error code、choices、required/repeatable検証、metadata-only contractを実装した。
      root `pom.xml`とのversion alignment testも追加した。

  - [x] [Step 7 / P1: 性能とAI関与の回帰計測]
    固定Runner化の効果を時間だけでなくcontextとAgent境界でも計測する。
    - `github-writer-benchmark.mjs`を、remote-free temp fixtureを使う次の3 scenarioへ拡張する。
      - mechanical: `branch.status`
      - writing: `pr.evidence`
      - approval: `pr.recommit.preflight`
    - 各scenarioでcold processとwarm same-processのp50/p95/min/max、samples、failure rate、
      structured result bytes、human output bytes、runtime reference file数/bytes、
      expected Agent tool calls、expected model invocations after runnerを出力する。
    - writingだけmodel pass 1、mechanical/approvalはrunner後0とする。token実測値が無い環境では
      推定せず`null`を返す。
    - `--iterations`、`--warmup`、optional `--max-warm-p50-ms`、`--save`を固定optionとして追加し、
      saved artifactは`workplace/github-writer/benchmarks/`へatomic保存する。
    - macOS/Windows CIでは各platform自身のbaselineとして記録し、共通absolute thresholdを
      強制しない。fixtureはGitHubへ接続せず、remote mutationを実行しない。
    - 完了条件: context削減とrunner後AI関与数をStep 0 baselineと同じdimensionで比較できる。
    - 2026-08-12: isolated local fixture上のmechanical/writing/approval benchmarkを実装した。
      cold/warm p50/p95/min/max、failure rate、result/human bytes、runtime reference、null token
      metric、expected Agent/model callsをJSONで出し、optional warm-p50 gateとatomic保存に対応した。

  - [x] [Step 8 / P0: bundle整合、全体検証、配備判断]
    全Step完了後に一度だけ最終同期を行う。
    - `SKILL.md`は薄いrouterに限定し、詳細を既存の
      `deterministic-runner.md`、`pr-writing.md`、`pr-soft-reset-recommit.md`、
      `github-writing-rules.md`、`runtime-and-observability.md`へ責任別に配置する。
      新規MDは既存文書と責任が重複しない場合だけ追加する。
    - 各workflowについてmanifest、Runner/shared sources、first normative reference、
      contract test、generated lock/table、result envelope/run recordsが一致することを確認する。
    - 次を記載順に実行し、一つでも失敗したら配備へ進まない。
      1. 各Stepのfocused tests。
      2. `npm run test:github-writer`。
      3. `node skills/igapyon-github-writer/scripts/github-writer-workflow-contracts.mjs`。
      4. `node skills/igapyon-github-writer/scripts/github-writer-workflow-contracts.mjs --check`。
      5. `mvn generate-resources`またはgithub-writerの`index.json`だけをrefreshする。
      6. `python3 /Users/igapyon/.codex/skills/.system/skill-creator/scripts/quick_validate.py
         skills/igapyon-github-writer`。
      7. `git diff --check`、`git status -sb`、対象fileの`git diff`。
      8. GitHub ActionsのmacOS/Windows matrix。
    - hosted CI未実施はローカル成功と区別して未完了のまま残す。
    - source検証後も、ユーザーの明示指示なしに`~/.codex/skills`へ同期しない。
      同期指示があった場合だけ`sh scripts/sync-codex-skill.sh igapyon-github-writer`と
      `--check`を実行する。
    - 最終報告へbranch、変更file、focused/full test件数、contract数、Skill validation、
      macOS/Windows CI、同期、commit/pushの有無、残余リスクを記載する。
    - 完了条件: 既存のno-`gh`/no-network/no-remote境界を維持し、安全性とPR品質を上げ、
      Mechanical workflowの通常経路を一回の固定Runner呼出しと逐語human outputへ縮める。
    - 2026-08-12: workflow contractを12件へ再生成し、`npm run test:github-writer`（32 pass）、
      contract drift check、`mvn generate-resources`、Skill validation、`git diff --check`を成功
      させた。sourceの`index.json`は更新済み。hosted macOS/Windows CI、commit、push、
      `~/.codex/skills`同期はユーザー指示がないため未実施であり、実装の未完了ではない。
    - 2026-10-24: contract driftを検出して12 workflow分のgenerated lock/tableを再生成した。
      `npm run test:github-writer`（34 pass）、contract drift check、generated index check、
      Skill validation、`git diff --check`が成功。macOS arm64のbenchmarkを取得した。hosted
      macOS/Windows CIとWindows 11実機acceptance smokeはこの環境から未実施。

- [ ] [実装修正はマージ済み・追加検証は保留: miku-scm `work.commit` staged diff failure]
  2026-10-26照合：修正は `c6a4656` / PR #349（`c914b1a`）でマージ済み。残る未チェックは当時のWindows/hosted CI等の検証証拠であり、修正そのものの未実装を意味しない。以下は当時の計画。
  stage済みの正当な変更を固定runnerがcommit前に`partial`として停止し、巨大な
  `git diff --cached` stdoutを結果へ含める不具合を再現して修正する。以下のStep 0から
  Step 4までを順番に実行し、focused testが成功してから次へ進む。
  - 作業境界:
    - この項目の記録だけでは`git commit`、`git push`、Skill配備先への同期、失敗した
      target repositoryでのcommit再実行を許可しない。
    - `git diff`の終了コード1を全Git commandで正常扱いしない。Git公式仕様上、差分を
      1で表すのは`--exit-code`または`--quiet`を指定した場合である。
    - 現行のstaged path一覧とstaged content fingerprintのcheck前後比較、および
      checkがworktreeを変更した場合の停止規則を維持する。
    - 既存の未コミット差分と対象外fileを保持し、自動unstage、restore、retryを行わない。
  - 2026-08-11の確認済み状態:
    - sourceとinstalled Skillの`work-commit.mjs`は一致している。
    - source repositoryは`devel-tiga0811abi`、`origin/devel`との差分なし、worktree clean。
    - staged fingerprint取得は`git diff --cached --binary --full-index --no-ext-diff`を
      check前後に実行するが、`--no-textconv`を指定していない。
    - 提供された失敗記録ではstage後に停止し、HEADは不変、変更はstage済み、
      `git diff --cached --check`は成功していた。runner出力には大量のdiff本文が混入した。
    - Git公式仕様では`git diff`はtextconvを既定で有効にするため、repository固有の
      textconv driverが第一候補である。ただし再現test成功前は確定原因としない。

  - [x] [Step 0 / P0: 再現を固定] 現行runnerの失敗条件をtestで再現する。
    - 変更対象: `skills/igapyon-miku-scm/tests/work-commit.test.mjs`。
    - temp Git repositoryへ、事前stage済みのmodified、added、renamed、binary pathを用意する。
    - repository-local `.gitattributes`とdiff/textconv fixture、または同等の決定的な
      injected Git runnerを使い、`--no-textconv`が無いstaged fingerprint取得だけが
      diff本文をstdoutへ出して非0終了する条件を作る。
    - 修正前は`status: partial`、`stage: stage`、HEAD不変、index保持となることを確認する。
    - 再現できない場合は推測で終了コード1を許容せず、run artifactから実command、
      exit code、signal、spawn error code、stderr、stdout byte数を取得できる診断testを先に作る。
    - 完了条件: 失敗を一つのfocused testで安定再現し、原因となるcommandを一意に示せる。
    - 2026-08-11: 事前stage済みのmodified、added、renamed、binary pathを作るfixtureで、
      textconv相当のstaged fingerprint失敗を注入した。修正前は`partial/stage`、HEAD不変、
      index保持となることをfocused testで確認した。

  - [x] [Step 1 / P0: staged fingerprintを内部diffへ固定] textconvを実行せずcommitまで進める。
    - 変更対象: `skills/igapyon-miku-scm/scripts/work-commit.mjs`とfocused test。
    - check前後の二つの
      `git diff --cached --binary --full-index --no-ext-diff`へ`--no-textconv`を追加する。
    - staged path取得、digestのSHA-256、check前後のpath/digest一致条件、commit後のclean確認は
      変更しない。
    - status 1はglobalに許容しない。`--no-textconv`適用後も非0ならGit失敗として安全停止する。
    - 必須test:
      - Step 0のfixtureが一回の`work.commit`でcommitされ、HEADが一回だけ進み、treeがcleanになる。
      - 通常のtext、rename、binary変更でstaged digestがcheck前後一致する。
      - 本当のGit失敗はcommitせず`partial`を返し、indexを保持する。
    - 完了条件: 正当なstage済み変更ではAI Agentへ戻らずcommitまで完走する。
    - 2026-08-11: check前後のbinary staged diffへ`--no-textconv`を追加した。
      injected textconv fixtureはcommitへ到達し、mixed changesを含むtreeがcleanとなることを確認した。

  - [x] [Step 2 / P1: 失敗診断をboundedにする] diff本文をrunner結果へ埋め込まない。
    - Git subprocess失敗へexit code、signal、spawn error code、bounded stderr、stdout byte数、
      stdout SHA-256を記録する。raw stdoutはエラーmessageへ連結しない。
    - secret候補やstaged file内容を診断へ出さない既存境界を維持する。
    - testでは大きなstdoutを返す失敗を注入し、結果サイズが入力diffサイズに比例せず、
      exit codeとdigestだけで識別できることをassertする。
    - public result schemaを変更する場合だけhuman outputとcontract versionを更新する。
    - 2026-08-11: Git失敗messageへexit code、signal、spawn error code、stdout byte数、
      stdout SHA-256、bounded stderrを追加した。110,000 byteのdiff stdoutを注入するtestで、
      raw staged diffがmessageへ含まれないことを確認した。public result schemaは変更していない。

  - [x] [Step 3 / P1: normative contract更新] 実装と文書を一致させる。
    - `skills/igapyon-miku-scm/references/work-commit.md`へ、staged fingerprintが
      `--no-ext-diff --no-textconv`でrepository固有rendererを無効化することを記載する。
    - `node skills/igapyon-miku-scm/scripts/miku-scm-workflow-contracts.mjs`で生成物を更新し、
      同commandの`--check`でdriftが無いことを確認する。生成物は手編集しない。
    - 2026-08-11: `work-commit.md`へ`--no-ext-diff --no-textconv`とbounded failure diagnosticを
      記録し、workflow contract生成とdrift checkの両方が成功した。

  - [ ] [Step 4 / P0: 全体検証と配備判断] macOSとWindows 11の回帰を確認する。
    - 次の順で実行する:
      1. `node --test skills/igapyon-miku-scm/tests/work-commit.test.mjs`
      2. `npm run test:miku-scm:fast`
      3. workflow contract regenerationと`--check`
      4. `npm run test:miku-scm:full`
      5. `mvn generate-resources`
      6. Skill `quick_validate.py`
      7. `git diff --check`、`git status -sb`、対象diff確認
    - GitHub ActionsのmacOS/Windows matrixで、Step 0の回帰testと既存fixed npm/Maven checkを
      成功させる。hosted CI未実施ならローカル成功と明確に区別して残す。
    - source検証後も、ユーザーの明示指示なしに`~/.codex/skills`へ同期しない。
    - 最終報告へ変更file、再現原因、focused/fast/full件数、contract/Skill検証、
      macOS/Windows CI状態、未commit・未同期状態を記載する。
    - 2026-08-11: focused 30件、fast 160件、full 258件、Maven generate-resources、
      Skill validationはすべて成功した。hosted macOS/Windows CIと`~/.codex/skills`同期は
      この作業では未実施のまま残す。

- [ ] [source実装はマージ済み・hosted CI証拠は未確認: miku-scm 高速化の自己レビュー対応]
  2026-10-26照合：実装は `a334855` / PR #347（`c443638`）でマージ済み。hosted CIの実行証拠は今回取得していない。以下の順序・未commit状態・同期結果は当時の計画と記録。
  当時の手順はStep 0からStep 8までを番号順に実行するものだった。各Stepのfocused testが
  成功してから次へ進み、失敗時はそのStep内で修正する。
  - 作業規則:
    - この項目の実装中は、ユーザーが明示するまで`git commit`、`git push`、PR作成、
      merge、tag、Release作成を実行しない。
    - 既存の未コミット差分を保持する。対象外fileをrestore、削除、formatしない。
    - runnerはGit/GitHubの機械的処理だけを担当する。PR本文生成のようなAI判断を
      Node.js runnerへ移さない。
    - 失敗時に自動でunstage、restore、retryしない。HEADと作業treeをそのまま残し、
      `stage`、`blockers`、`next_action`を構造化結果へ返す。
  - 現在の基準状態（2026-08-10）:
    - branchは`devel-tiga0810vdc`、`origin/devel`より2コミット先行。
    - `work.commit`のone-shot化は実装済み。base・draft自動解決のsource修正は
      未コミットで、ユーザー用`~/.codex/skills/igapyon-miku-scm`へ同期済み。
    - fast suite 128件、full suite 226件、workflow contract drift check、
      `mvn generate-resources`、Skill validationは成功済み。
    - 現在branchのread-only recommit preflightはbaseを`origin/devel`へ解決するが、
      branch-matching PR draftは存在しない。

  - [x] [Step 0: 作業開始時の再確認] 既存差分とテスト基準を記録する。
    - `git status -sb`と`git diff --stat`を実行し、上記基準状態との差をこの項目へ追記する。
    - `npm run test:miku-scm:fast`を一度実行する。失敗した場合は新規実装へ進まず、
      失敗test名と既存差分との関係を記録する。
    - 完了条件: 作業開始時のbranch、ahead/behind、変更file、fast suite件数と結果が
      この項目から再現できる。
    - 2026-08-10: `devel-tiga0810vdc`、`origin/devel`より2コミット先行、既存の
      miku-scm source変更と`TODO.md`変更を確認した。`npm run test:miku-scm:fast`は
      128件成功、0件失敗（約4.5秒）。

  - [x] [Step 1 / P0: commit直前のtree不変性] checkがworktreeを変更したら
    commit前に停止する。
    - 変更対象:
      - `skills/igapyon-miku-scm/scripts/work-commit.mjs`
      - `skills/igapyon-miku-scm/tests/work-commit.test.mjs`
      - 結果schemaを変更した場合のみ、CLI contract、manifest、human outputも更新する。
    - 実装仕様:
      - 現在の「staged path一覧」と「staged diff digest」のcheck前後比較を維持する。
      - 全check成功後、`git commit`の直前に次の二条件を追加確認する。
        1. `git diff --name-only -z --no-renames --`の結果が空である。
        2. `git ls-files --others --exclude-standard -z`の結果が空である。
      - どちらかが空でなければcommitを実行せず、`status: partial`、
        `stage: post-check-verify`、変更path、`next_action`を返す。
      - check失敗時と同様に自動unstage、restore、retryを行わない。
    - 必須test:
      - injected checkがstage済みtracked fileをさらに変更するfixture。
      - injected checkが非ignoreのuntracked fileを生成するfixture。
      - 両fixtureでHEADが開始時と同じ、commit件数が不変、元のstage内容が残り、
        結果が`partial/post-check-verify`であることをassertする。
      - 正常fixtureでは従来どおり一回だけcommitされることをassertする。
    - 完了条件:
      - `node --test skills/igapyon-miku-scm/tests/work-commit.test.mjs`が成功する。
      - checkが作った差分を黙ってcommitしたり、commit後に`partial`報告したりしない。
    - 2026-08-10: staged path/digest再照合後にunstaged tracked pathsとnon-ignored
      untracked pathsを検査する処理を実装した。tracked変更・untracked生成の2 fixtureで
      HEAD不変、stage保持、`partial/post-check-verify`を確認。focused test 10件、
      fast suite 130件、contract regeneration/drift checkはすべて成功。

  - [x] [Step 2 / P0: exact `miku-scm pr recommit push`] PR draftが無い通常経路も、
    一つのユーザーturnで完走させる。
    - 変更対象:
      - `skills/igapyon-miku-scm/SKILL.md`
      - `skills/igapyon-miku-scm/references/github-pr-recommit-push.md`
      - `skills/igapyon-miku-scm/tests/miku-scm-pr-routing.test.mjs`
      - `skills/igapyon-miku-scm/tests/pr-recommit-push.test.mjs`
      - AI文章生成はSkill routingに残し、AIを呼ぶ新規Node.js runnerは作らない。
    - exact phraseの処理順を次で固定する:
      1. `pr.recommit.preflight --repo <repo>`をREADONLYで一回実行する。
      2. `PR draft is unresolved or missing`以外のblockerが一つでもあれば停止し、
         draft生成、backup、reset、commit、pushを実行しない。
      3. matching draftがあり他のblockerが無ければ、preflightが返したbaseとdraftを渡して
         `pr.recommit.push --apply`を直ちに一回実行する。
      4. matching draftが無く、唯一のblockerがdraft不在なら、
         `writing.pr.prepare --repo <repo> --target <resolved-base>..HEAD`を一回実行する。
      5. Agentはprepare結果だけを根拠にPR本文を一度生成し、返却された
         `suggested_draft_path`へ保存する。別pathを発明しない。
      6. 保存直後、同じturnでresolved baseと保存pathを渡した
         `pr.recommit.push --apply`を一回実行する。追加承認を求めない。
    - 承認境界:
      - ユーザーのexact phraseに含まれる`push`を、backup branch作成、recommit、
        conditional pushの承認とみなす。
      - runner内部はbackup成功後、recommit、push、remote comparison `0 0`、draftの
        `-done` renameまでAI Agentへ戻さず進める。
      - `-done`は廃止しない。rename失敗はsuccessにせず`partial`で返す。
    - 必須test:
      - routing testで上記1〜6の順序、追加承認なし、AI生成がSkill層であることをassertする。
      - temp repositoryで「既存draftあり → backup → recommit → push → `0 0` →
        `-done`」を実行する。
      - draft不在でrunnerを直接呼んだtestはGitを変更せず`not-applied`を返す。
        exact phraseのSkill routingだけがprepareとdraft生成を補う。
      - 最新branch-matching draftが既存候補から決定的に選ばれること、他blockerあり、
        prepare失敗の各caseでmutation前に停止する。
    - 完了条件:
      - `node --test skills/igapyon-miku-scm/tests/miku-scm-pr-routing.test.mjs`
        および`node --test skills/igapyon-miku-scm/tests/pr-recommit-push.test.mjs`が成功する。
      - exact phraseを一度指示すれば、唯一の不足がdraftである通常caseは追加の
        ユーザー入力なしにpushと`-done`まで到達する。
    - 2026-08-10: exact phraseのroutingをREADONLY preflight起点へ変更した。
      missing draftだけがblockerなら、`writing.pr.prepare`で`<base>..HEAD`のevidenceを
      一度取得し、返却pathへdraftを保存して同一turnのfixed pushへ戻る。runner直接呼出しの
      draft不足は従来どおりnon-mutating `not-applied`。focused test 10件、fast suite
      132件、contract regeneration/drift checkは成功。

  - [x] [Step 3 / P1: remoteとbaseの一貫性] `--remote`で選ばれたremoteだけを
    base解決とpushに使用する。
    - 変更対象:
      - `skills/igapyon-miku-scm/scripts/pr-soft-reset-recommit-preflight.mjs`
      - `skills/igapyon-miku-scm/scripts/pr-recommit-push.mjs`
      - `skills/igapyon-miku-scm/scripts/miku-scm-cli-contracts.mjs`
      - 関連するrecommit/push test、manifest、normative reference。
    - 実装仕様:
      - standalone `pr.recommit.preflight`と`pr.recommit.apply`へoptional
        `--remote <name>`を追加し、defaultを`origin`とする。
      - base resolverは順に`<remote>/HEAD`、`<remote>/devel`、既存branch規約候補を
        同じ`<remote>/` namespaceだけで評価する。内部で`origin`をhard-codeしない。
      - `pr.recommit.push`は同じremote値をpreflight、apply、push、post-push comparisonへ
        必ず渡す。
      - base未解決、remote不存在、remote名不正はbackup作成前に`not-applied`で停止する。
    - 必須test:
      - `origin/HEAD`と`upstream/HEAD`が異なるtemp fixtureを作る。
      - `--remote upstream`でreset base、lease確認、push先、comparisonがすべて
        `upstream`となり、`origin`が一度も採用されないことをassertする。
      - `--remote`省略時は従来どおり`origin`となることをassertする。
    - 完了条件: focused recommit/push testsと`npm run test:miku-scm:fast`が成功する。
    - 2026-08-10: recommit preflight/applyへ`--remote`（default `origin`）を追加し、
      upstream解決、branch名規約、`<remote>/HEAD`、`<remote>/devel`を選択remote内だけで
      評価するよう修正した。origin/upstreamのHEADが異なる実Git fixtureで、`--remote
      upstream`のbase/reset/push/comparisonがupstreamへ揃いoriginへbranchを作らないことを
      確認。focused tests 44件、fast suite 134件、contract regeneration/drift checkは成功。

  - [x] [Step 4 / P1: version increment notice] version increment忘れを通知するが、
    commitの必須条件にはしない。
    - 変更対象:
      - `skills/igapyon-miku-scm/scripts/work-commit.mjs`
      - `skills/igapyon-miku-scm/scripts/miku-scm-human-output.mjs`
      - `skills/igapyon-miku-scm/tests/work-commit.test.mjs`
      - `skills/igapyon-miku-scm/tests/miku-scm-human-output.test.mjs`
      - `skills/igapyon-miku-scm/references/work-commit.md`
    - 判定sourceを`pom.xml`と
      `skills/igapyon-mikuku-agent/references/VERSION.md`の二つに固定する。
    - 構造化結果へ`version_notice`を追加し、値を次で固定する。
      - どちらかのsourceがchanged pathsにある: `increment_observed`。
      - versionは解決できたが両sourceともchanged pathsにない: `increment_not_observed`。
      - versionを解決できないrepository: `not_applicable`。
    - `increment_not_observed`はwarningだけを表示してcommitを続行する。
      二sourceのversion不一致だけは従来どおりblocking errorとする。
    - 必須testはversion-only、version更新を含む通常変更、version更新を含まない通常変更、
      version source無し、二source不一致の5caseとする。
    - 完了条件: JSONとhuman outputの両方で状態を区別でき、increment忘れだけでは
      exit code非0にもcommit中止にもならない。
    - 2026-08-10: `version_notice.increment_status`へ`increment_observed`、
      `increment_not_observed`、`not_applicable`を実装し、human outputで非blocking reminderを
      明示した。version-only、通常変更+version、通常変更のみ、version source無し、coupled
      mismatchの5caseを追加。focused tests 30件、fast suite 138件、contract regeneration/
      drift checkは成功。

  - [x] [Step 5 / P1: commit message] 既知の作業内容がある場合はgeneric messageを
    使用しない。
    - 変更対象:
      - `skills/igapyon-miku-scm/SKILL.md`
      - `skills/igapyon-miku-scm/scripts/work-commit.mjs`
      - `skills/igapyon-miku-scm/tests/miku-scm-pr-routing.test.mjs`または専用routing test
      - `skills/igapyon-miku-scm/tests/work-commit.test.mjs`
    - Skill routing規則:
      - 直前の作業依頼または現在のTODO見出しから、一行で具体化できる場合は
        `work.commit --message <具体的な一行>`を必ず渡す。
      - version sourceだけの変更では`バージョンを<version>へ更新`を使用する。
      - 作業内容を特定できず`--message`も無い場合だけ`作業内容を更新`を許可する。
    - runner結果へ`message_source`を追加し、値を`supplied`、`version_fallback`、
      `generic_fallback`の三つに固定する。runnerに曖昧なtask context推定を実装しない。
    - 必須test:
      - `--message`指定、version-only、省略時genericの各source値をassertする。
      - Skill routing testで既知の作業名が`--message`へ渡されることをassertする。
    - 完了条件: 既知の作業内容がある通常経路で`作業内容を更新`が選ばれない。
    - 2026-08-10: `message_source`を`supplied`、`version_fallback`、
      `generic_fallback`へ固定し、human outputにも表示した。Skill routingは現在request/
      TODO見出しから具体的タイトルが得られる場合に`--message`を必須化。focused tests 32件、
      fast suite 140件、contract regeneration/drift checkは成功。

  - [x] [Step 6 / P2: sensitive path guard] `git add --all`の前に固定denylistで停止する。
    - 変更対象は`work-commit.mjs`、`work-commit.test.mjs`、`work-commit.md`とする。
    - path basenameに対するdenylistを次で固定する。
      - exact: `.env`、`.npmrc`、`.netrc`、`.pypirc`、`id_rsa`、`id_dsa`、
        `id_ecdsa`、`id_ed25519`。
      - prefix: `.env.`。
      - regex: `^(secret|secrets|credential|credentials|token|tokens)([._-].*)?$`
        （大文字小文字を無視）。
      - extension: `.pem`、`.p12`、`.pfx`、`.key`（大文字小文字を無視）。
    - 検出はstage前に行い、該当pathだけを返す。file内容は読まず、stdout/stderrへ
      secret内容を出さない。private-key headerの内容scanはこの実装範囲に含めない。
    - 必須test:
      - 各denylist categoryを最低一件ずつ検出する。
      - `tokenizer.mjs`、`secretary.md`、`monkey.txt`をfalse positiveにしない。
      - 検出時にindexとHEADが不変であることをassertする。
    - 完了条件: denylist判定がmacOS、Linux、Windows path separatorで同じ結果になる。
    - 2026-08-10: exact `.env`/`.npmrc`/`.netrc`/`.pypirc`/private-key basename、`.env.`
      prefix、secret/credential/token regex、key extensionのfixed denylistを実装した。各categoryの
      9 caseでstage/HEAD不変を確認し、`tokenizer.mjs`、`secretary.md`、`monkey.txt`のfalse
      positiveを防止。focused test 26件、fast suite 151件、contract regeneration/drift checkは成功。

  - [ ] [Step 7 / P1: native Windows 11] `work.commit`の実process起動をWindowsで検証する。
    - platform adapterは`work-commit.mjs`から分離したmoduleへ置き、任意command文字列を
      受け取るAPIを作らない。
    - Windowsでは内部allowlistにある`npm.cmd`と`mvn.cmd`だけを
      `process.env.ComSpec || "cmd.exe"`経由で起動する。macOS/Linuxは実行fileとargvを
      shellなしで直接起動する。
    - adapter testでexit code、stdout、stderr、missing executableを確認する。
      command名の文字列変換だけのtestで完了扱いにしない。
    - GitHub Actionsへ`windows-latest` jobを追加し、temp Git repositoryでstage/commit、
      固定npm check、固定Maven checkを実行する。Nodeは24、Javaは17を使用する。
    - `pr.recommit.push`のpublicationはこのStepに含めず、既存macOS-only guardを維持する。
    - 完了条件: local focused tests、macOS job、Windows jobがすべて成功する。
    - 2026-08-10: common platform adapterと`miku-scm-contract.yml` matrix jobを追加した。
      Windowsではallowlist固定の`npm.cmd run check:index`または`mvn.cmd validate`だけを
      `ComSpec /d /s /c`で起動し、任意command文字列を拒否する。exit/stdout/stderr/ENOENTを
      adapter testで、actual Git stage/commit + npm + Maven checkをmacOS local testで確認した。
      local focused tests 29件、fast suite 154件、contract regeneration/drift checkは成功。
      macOS/Windows hosted CI jobの初回成功は、PRまたはdevel push後にこの項目を`[x]`へ更新する。
    - 2026-08-10: hosted CIの初回実行で、UTC hostがbackup名とnext-work branch名を
      JST期待値と異なる時刻で生成する4件の失敗を検出した。未マージの`-done` branchは
      `backup/2026-08-10-2330`へ退避し、`origin/devel`から
      `devel-tiga0810xda`を作成して既存PR内容を引き継いだ。共通JST時刻module、
      regression test、macOS/Windows再検証をこのStep内で実施する。
    - 2026-08-10: Windows hosted CIで`test:github-writer`のworkflow contract driftを
      検出した。Windows checkoutのCRLFをsource digestとgenerated lock比較へそのまま
      入れていたためであり、LF正規化とCRLF注入testを追加して回復branchで再検証する。

  - [x] [Step 8 / P2: contract、全文書、配備の最終同期] 実装完了後に一度だけ行う。
    - 変更に合わせて`SKILL.md`、normative references、CLI contracts、workflow manifest、
      testsを更新する。生成物
      `scripts/miku-scm-workflow-contract-lock.mjs`と
      `references/workflow-contracts.md`は手編集しない。
    - 次のcommandを記載順に実行し、一つでも失敗したら同期へ進まない。
      1. 各Stepに記載したfocused tests。
      2. `npm run test:miku-scm:fast`。
      3. `node skills/igapyon-miku-scm/scripts/miku-scm-workflow-contracts.mjs`。
      4. `node skills/igapyon-miku-scm/scripts/miku-scm-workflow-contracts.mjs --check`。
      5. `npm run test:miku-scm:full`。
      6. `mvn generate-resources`。
      7. `python3 /Users/igapyon/.codex/skills/.system/skill-creator/scripts/quick_validate.py
         skills/igapyon-miku-scm`。
      8. `git diff --check`、`git status -sb`、対象fileの`git diff`。
    - 全確認成功後だけ、
      `sh scripts/sync-codex-skill.sh igapyon-miku-scm`でユーザー用Skillへ同期し、
      `sh scripts/sync-codex-skill.sh --check igapyon-miku-scm`がexit code 0となることを確認する。
    - 最終報告へbranch、ahead/behind、変更file、test件数、同期結果、未commitであること、
      次に実行可能なexact commandを記載する。
    - 完了条件: sourceとinstalled Skillが一致し、全test/validationが成功し、
      ユーザーが明示しない限りcommit/pushは行われていない。
    - 2026-08-10: workflow contractsを再生成してdrift無しを確認。fast suite 154件、
      full suite 252件、`mvn generate-resources`、`quick_validate.py`、`git diff --check`が
      成功した。`sh scripts/sync-codex-skill.sh igapyon-miku-scm`と`--check`でinstalled
      Skillとの一致を確認。branchは`devel-tiga0810vdc`、`origin/devel`より2 commits先行。
      この実装によるcommit/pushは未実行。Step 7のhosted Windows CI初回成功だけは外部実行待ち。

- [x] [履歴訂正: miku-scm Work Cycle] 旧version commit `27a2ed7` の公開方法の選択待ちを解除。連動版更新と最初の実装は `0cc8aaa` / PR #344（`044734b`）に含まれる。旧commitを今から公開する判断は不要。
- [ ] [Backlog: miku-scm Work Cycleの残りの設計] Implement the approved redesign
  in small slices from
  `skills/igapyon-miku-scm/docs/work-cycle-lifecycle-redesign.md`.
  - [x] Add the explicit `pr recommit push` transition and its fixed runner
    contract, retaining exact remote expectations, `force-with-lease`,
    post-push comparison, and the `-done` rename guard.
    - 2026-08-10: macOS fixed runner and success, remote-conflict,
      backup-integrity, and unsupported-platform tests are complete. Windows
      publication was then a safe pre-backup stop. The shared adapter and
      Windows publication path were later merged by PR #366; native Windows 11
      acceptance evidence remains unconfirmed. Historical fast suite: 117;
      full suite: 215.
  - Move expected fixed checks into the runner while retaining a human pause
    for actual safety boundaries and failed validation.
  - Keep version reminders non-blocking and isolate macOS/Windows differences
    behind adapters; do not require `rg`.
  - Run the miku-scm fast suite while iterating. Before handoff, run its full
    suite and regenerate/check contracts whenever their inputs change.

### Deferred / existing task record

- [ ] Validate and improve the miku-soft type-specific reference system.
  - Scope:
    - `skills/igapyon-miku-soft-developer/references/[0-9][0-9]-*.md`
    - `skills/igapyon-miku-soft-developer/references/miku-soft-basic/`
    - `skills/igapyon-miku-soft-developer/references/review/`
    - local sibling miku-soft repositories used as read-only implementation evidence
  - [x] Inventory the current numbered workflow and basic-design files.
  - [x] Establish that the current numbering mixes product layers with methods
    and migrations: `10/11/20/21/40/50` are product layers, `30` is a
    conversion method, and `31/32` are separation workflows.
  - [x] Select the preferred target direction: retain stable product-layer
    numbers and separate `layers/`, `workflows/`, `methods/`, `migrations/`,
    `review/`, `profiles/`, `catalog/`, and `baselines/` as document roles.
    - Use typed IDs such as `L10`, `W-L10`, method `M-L10-L20`, and migration
      `G-L10-L10+L11`; do not allocate layer numbers to ordinary documents.
    - Treat `00` as ecosystem overview/concept work, not as a product layer.
  - [x] Decide not to rename files before the content-validity audit; preserve
    old paths with small compatibility stubs when migration is eventually approved.
  - [x] Define the claim-evidence matrix contract.
    - Identity: `claim_id`, audit date, source Git revision, source path,
      section heading, and line anchor at the audited revision.
    - Classification: document role (`layer`, `workflow`, `method`,
      `migration`, or `review`), target layer or transition, claim summary,
      normative strength (`must`, `should`, `may`, current-state statement, or
      example), and temporal stability (`stable` or `time-sensitive`).
    - Evidence: required evidence scope, inspected repository revisions,
      implementation observations, counterexamples or exceptions, applicable
      primary-source observations, and verification commands or tests.
    - Result: verdict, confidence, rationale, proposed document action, and any
      product-owner decision still required.
    - Verdict vocabulary: valid, conditionally valid, target-state guidance,
      stale, conflicting, or evidence-insufficient.
    - A `must` needs a safety, interoperability, compatibility, or operational
      invariant and a testable check or explicit manual gate. Otherwise consider
      downgrading it to `should` or documenting its condition.
    - A statement about the normal or prevalent repository shape needs observed
      implementation evidence. A desired future shape that is not prevalent
      must be labeled target-state guidance instead of current practice.
  - [ ] Extract auditable claims from the numbered basic-design, workflow,
    migration, and review documents without treating every recommendation as a
    statement of current implementation prevalence.
    - Expanded matrix created at
      `workplace/miku-soft-reference-audit/claim-matrix.md` with 23 claims
      covering numbering/routing consequences, release policy, Node runtime
      and Actions baselines, Java/Maven layout and compiler compatibility,
      straight-conversion traceability, Agent Skills maturity, MCP authority,
      starter assets, discovery-index scope, and path compatibility.
    - Confirmed high-confidence conflicts: layer 10 and Java release-trigger
      defaults, release review guidance, straight-conversion multi-module Maven
      allowance, and Java 8 compatibility versus source/target-only compilation.
    - Confirmed initial high-confidence stale statements: current
      `miku-xlsx2md-java` multi-module shape and the dated layer 10 repository
      scope list. Node.js 20 is also stale as the maintained starter minimum;
      the official release schedule gives its EOL as 2026-04-30.
    - Continue extraction before treating the pilot set as complete.
  - [x] Refresh the local-only sibling repository inventory and classify the
    first-pass candidates by naming layer.
    - Checked 2026-07-31 without fetch or sibling-repository mutation.
    - 56 direct sibling candidates: 21 suffixless/support candidates, 3 Web,
      14 Java, 3 Java Maven, 14 Agent Skills, and 1 MCP.
    - The suffix-based count is discovery input, not final product
      classification; `miku-soft-catalog`, `mikuku-articles`, and similar
      support/content repositories must not be silently treated as layer 10.
    - All 56 candidates are local Git repositories. One candidate,
      `miku-readfile-skills`, had two pre-existing worktree entries and is not a
      primary pilot target; preserve those unrelated changes.
  - [x] Select representative, recent, historical-combined, and exceptional
    repositories for the pilot and contrast sets.
    - End-to-end CLI family: `miku-indexgen` (`10/20/21/40`).
    - Web and Maven separation family: `miku-xlsx2md` (`10/11/20/21`).
    - Recent main/Web/Java family: `miku-md2docx` (`10/11/20`).
    - Layer 11 coverage: inspect all three separated Web repositories
      (`miku-docx2md-web`, `miku-md2docx-web`, `miku-xlsx2md-web`).
    - Layer 21 and migration 31 coverage: inspect all three Java Maven
      repositories because the population is only three.
    - Java exception: `miku-javaclass2json-java` has no suffixless layer 10
      companion and tests whether upstream-main assumptions are too absolute.
    - Agent Skills contrasts: `miku-indexgen-skills` for runtime-backed shape,
      `miku-text-file-ops-skills` for a recent shape,
      `miku-ms-office-skills` for aggregate Skill-only shape, and
      `miku-media-proc-skills` for a minimal/reference-oriented shape.
    - Historical combined and MCP evidence: `mikuproject` and its Java, Skills,
      and sole local MCP companions; use `mikuscore` and `miku-abc-player` as
      additional combined/Web-centered contrasts where needed.
    - Layer 50 remains evidence-limited because only `mikuproject-mcp` is
      locally available; do not generalize prevalence from one implementation.
  - [x] Complete the full-read pilot for `00`, `10`, `11`, `20`, `21`, and
    `30`, then perform the first scaling pass for `40` and `50`.
    - Full-read completed for all eight basic design documents and all current
      top-level numbered workflows.
    - Initial implementation evidence gathered for the selected main, Web,
      Java, Java Maven, Agent Skills, and MCP repositories without fetch or
      mutation.
    - The sole local MCP implementation supports feasibility evidence but not
      ecosystem-prevalence claims.
  - [ ] Check document-to-document consistency: architecture router, basic
    design, execution workflow, migration workflow, review note, templates,
    and generated discovery index.
  - [ ] Check implementation fit against sibling repositories without changing
    or fetching them during the initial local-only pass.
  - [x] Audit GitHub Actions across sibling repositories before proposing
    cross-repository normalization.
    - The completed local read-only scope covers 57 direct workflows in 47
      sibling repositories. It now has a profile map, W01–W57 machine-readable
      inventory, exception/control register, producer/consumer evidence, and
      proposed serial backlog. Policy approval and implementation are separate
      remaining tasks.
    - Detailed plan:
      `workplace/miku-soft-reference-audit/github-actions-audit-plan.md`.
    - [x] Complete the first read-only static inventory.
      - 47 of 56 direct sibling candidates have direct workflows: 57 files,
        consisting of 10 CI and 47 release-oriented workflows.
      - The files use 11 workflow filenames and have 54 distinct exact
        contents; only two exact-copy groups cover five files.
      - Initial differences include release events, checkout/ref rules, Action
        generations and pinning, Node/Java roles, permissions, version checks,
        smoke gates, timeout/concurrency controls, and artifact staging.
      - Treat these counts as observations, not findings; repository naming is
        only a discovery hint and workflow absence is not automatically a defect.
    - [ ] Complete the Node.js sibling compatibility inventory and migrations
      as a dedicated part of the workflow audit.
      - [x] Approve and apply the shared starter rule: oldest upstream-
        maintained LTS as the product floor, with verification on that floor
        and the newest LTS. Include maintained LTS lines between them when
        practical. The 2026-10-22 snapshot is minimum 22 and newest LTS 24.
      - The first literal scan found Node 20 on a `node-version` line in 29
        direct sibling workflow files, Node 22 in 3, and Node 24 in 14; counts
        overlap where a matrix names more than one version.
      - Thirteen inspected top-level sibling `package.json` files declare an
        `engines.node` range: 3 use `>=18.19.1`, 5 use `>=20`, 3 use `>=22`,
        and 2 use `>=24 <25`. Confirm applicability before calling older ranges
        defects.
      - The initial inventory found Node 20 assumptions in the layer 10 and
        layer 40 workflows, layer 40 basic design, Agent Skills and Web
        `package.json` starters, and the Agent Skills CI starter. The shared
        references and first-party starter metadata/CI have since been updated;
        sibling repository applicability remains to be classified.
      - The first-party Agent Skills starter now uses `engines.node: ">=22"`
        and CI `[22, 24]`; its Release build host remains 24. The Web starter
        treats Node as build tooling and matches `engines.node` to its verified
        Node 24 Release build.
      - The Agent Skills Release workflow now stages the final release-named
        ZIP and invokes a shared smoke verifier under Node 22 before upload.
        The same verifier is covered by the starter tests. GitHub Actions is
        the formal cross-version check; no Actions run occurred in this task.
        Local Node 22/24 execution is not required by this strategy.
      - Evaluate Node 24-only as an explicit product profile or exception, not
        as an accidental consequence of using Node 24 for release builds.
      - Keep product runtime, dependency-install/build runtime, release-build
        runtime, released-artifact runtime, and the internal runtime of
        JavaScript Actions as separate inventory fields and decisions.
      - Decide the migration treatment for existing Node 20 claims: remove
        them from maintained verification, retain only an explicitly
        unsupported compatibility note where useful, or document a bounded
        repository-specific exception with an end condition.
      - Wave C completed the 15-item reference/starter change register. The
        shared support policy is approved; sibling applicability, exceptions,
        and migrations remain pending. Keep product, CI, release host,
        final-artifact smoke, compiler target, and Action-runtime fields
        separate.
    - [ ] Audit and design a canonical release-artifact contract by product
      profile, taking the strongest existing patterns from sibling workflows.
      - Initial workflow signals: 13 files stage/copy `.mjs`, 14 stage/copy
        `.jar`, 15 refer to `sources*.tgz`, 10 refer to Skill bundle `.zip`, 3
        use Web asset staging, and 2 use `npm pack`. These categories can
        overlap and do not yet prove that the artifacts have the same role.
      - Only 3 release workflows currently upload `.zip.sha256` sidecars. Audit
        whether every user-downloadable custom asset should receive a SHA-256
        sidecar or whether a multi-file `SHA256SUMS` manifest is preferable.
      - Define distinct roles and required/optional sets for CLI module,
        standalone runtime module, curated source archive, executable Java jar,
        Java sources jar, library bundle, npm package tarball, Agent Skill zip,
        and Web assets. Do not confuse GitHub-generated source archives with a
        custom build-ready `*-sources.tgz`.
      - Define one staged-artifact lifecycle: build with repository scripts,
        verify contents and behavior, copy into a clean `release-assets/`
        directory using final release names, calculate and verify checksums
        from those final bytes, then upload only the declared files.
      - Decide filename grammar and the relationship among package/POM version,
        release tag version including accepted dot suffixes, artifact role,
        extension, and checksum filename.
      - Treat the Release page as a user-facing distribution surface and add a
        filename-UX review, not just a filesystem validity check.
        - Evaluate the preferred miku custom-asset grammar
          `<release-family>[-<role>][-<platform>-<arch>]-<release-version>.<ext>`.
          The release version omits the tag's leading `v` and normally appears
          immediately before the meaningful extension.
        - Keep lowercase kebab-case, one canonical public artifact identity,
          and a controlled role vocabulary such as `runtime`, `sources`,
          `index`, and `manifest`; prohibit accidental synonyms and internal
          directory terms such as `target`, `dist`, or `bundle` in public names.
        - Preserve full parent filenames for companions, for example
          `<asset>.sha256` and `<asset>.mjs.map`, unless one approved aggregate
          `SHA256SUMS` policy is selected.
        - Produce sorted sample Release asset lists for Node, Java, Web, Agent
          Skill, MCP/npm, and library profiles and review their readability as
          a set before adopting the grammar.
        - Compare custom miku naming with ecosystem-owned names from `npm pack`
          and Maven classifiers. Record narrow exceptions rather than making an
          npm or Maven artifact misleading merely for textual uniformity.
        - Scan producer scripts, Web runtime downloaders, Agent Skill runtime
          resolvers, documentation, published articles, and direct Release URLs
          before renaming. Existing `*-runtime-<version>.mjs` and
          `*-sources-<version>.*` patterns already have consumers.
        - Treat published historical asset names as immutable. Decide whether
          future-name migration requires consumer-first updates, a bounded dual
          publication release, or retention of the established grammar.
      - Evaluate a machine-readable release manifest recording source tag and
        commit, product/base/release versions, artifact role, filename, size,
        and SHA-256; avoid inventing it if sidecars and profile metadata already
        provide a simpler sufficient contract.
      - Require deterministic archive inputs, ordering, timestamps, metadata,
        and a repeated-build digest check for profiles claiming reproducible
        archives. Record that SHA-256 proves byte integrity, not publisher
        authenticity.
      - Compare broad `release-assets/*` upload globs with explicit paths or a
        verified manifest. A clean staged directory plus an exact expected-file
        check is required before a wildcard can be considered safe.
      - Use current implementations as focused exemplars: reproducible Skill
        zip/checksum/content tests, explicit Node CLI/runtime/source staging,
        Java build plus minimum-runtime smoke, npm pack surface verification,
        and Web staging. Extract the useful controls rather than copying one
        whole workflow into every repository.
      - Produce an artifact-role matrix, naming/checksum decision, exemplar
        map, sorted Release-page fixtures, consumer compatibility map,
        exceptions, and per-repository migration items before changing release
        assets.
      - Wave C confirmed producer/consumer constraints. In particular,
        miku-ms-office-core versioned .mjs/.map has at least seven direct
        vendor/import consumers, while its current verifier lists only three;
        no producer-only filename migration is safe.
    - [x] Run the read-only GitHub Actions audit in parallel subagent waves.
      - With four total execution slots, use one coordinator and up to three
        independent audit workers at a time.
      - Wave A: Node 20-to-22/24 role inventory; release-artifact and filename
        producer/consumer inventory; workflow event/ref/authority structure
        inventory.
      - Wave B: normalized structural and contract clustering; artifact
        profile/checksum/reproducibility proposal; Node profile and migration
        proposal.
      - Each worker reads sibling repositories only and writes a uniquely named
        report under `workplace/miku-soft-reference-audit/`; no two workers edit
        a central plan, state file, or product workflow concurrently.
      - The coordinator validates evidence, resolves cross-report conflicts,
        updates the shared audit matrix and state files, and decides whether a
        proposed finding is ready for user review.
      - After approval, pilot actual workflow changes one representative
        repository/profile at a time. Do not parallelize mutations that share
        templates, consumer contracts, release names, or external GitHub state.
      - [x] Wave A completed on 2026-07-31 with separate reports for Node
        baseline, artifact/name consumers, and workflow contracts:
        `wave-a-node-baseline.md`, `wave-a-artifact-naming.md`, and
        `wave-a-workflow-contracts.md` under
        `workplace/miku-soft-reference-audit/`.
      - [x] Wave B completed on 2026-07-31: normalized all 57 direct
        workflows into 11 Release and 4 CI profile proposals, prepared the
        Node 22/24 and artifact-contract proposals, and drafted the P0-P3
        backlog. The coordinator integration is
        `wave-b-integration.md`; the supporting reports are
        `wave-b-workflow-profiles.md`, `wave-b-node-migration.md`, and
        `wave-b-artifact-contract.md`.
      - [x] Wave C completed on 2026-07-31: W01–W57 workflow inventory,
        producer/consumer register, exception/control register, and the
        15-item developer reference/starter Node register are integrated in
        wave-c-integration.md. This was read-only evidence work.
      - [x] Promote the durable audit result into the shipped skill under
        `skills/igapyon-miku-soft-developer/docs/maintenance/`. Keep raw
        worker reports in ignored `workplace/`, while the tracked copy owns
        the decision packet, numbering plan, Actions profile plan, and backlog.
      - [x] Define routine maintenance adoption and the urgent/narrow skip
        path in `docs/maintenance/adoption-workflow.md`, then route the
        normative maintenance checklist and durable backlog to it.
      - [x] Add the no-specific-change maintenance branch: for a known target
        repository, select and complete a bounded slice of one or more
        compatible, approved, locally verifiable improvements instead of
        stopping because no defect was named.
    - [x] Produce a machine-readable row per workflow with repository revision,
      pre-existing worktree state, product/profile confidence, event and ref
      contract, permissions, toolchains, install/build/test commands, version
      checks, artifact roles, upload behavior, and verification gaps.
      - wave-c-workflow-inventory.md contains the 13-column W01–W57 TSV; the
        inventory's direct workflow list and row count were cross-checked.
    - [x] Cluster the inventory by exact content, normalized structure, and
      contract fingerprint so product literals do not masquerade as design
      differences and visually similar YAML does not hide semantic conflicts.
      - Wave B maps every direct workflow to one of 11 Release or 4 CI
        profile candidates and records contract conflicts, parameters,
        exceptions, and evidence gaps in
        `canonical-workflow-profiles.md` and
        `wave-b-workflow-profiles.md`.
    - [ ] Classify every material difference as intended profile, repository
      parameter, supported policy option, historical drift, contract conflict,
      missing control, explicit exception, or evidence-insufficient.
    - [ ] Validate a small canonical profile set for Node CI/CLI release, Web
      assets, Java runtime, Java Maven plugin, Agent Skill, MCP, and library
      workflows; keep product runtime, Action-internal runtime, and build
      runtime as separate concepts.
    - [ ] Define shared invariants for least authority, trigger/ref/version/tag
      alignment, reproducible dependency installation, staged and verified
      artifacts, smoke gates, rerun behavior, and release concurrency.
    - [ ] Compare copied templates, versioned reusable workflows, thin local
      wrappers, and generated local workflows only after structural clusters
      are known; record the chosen ownership and versioning model.
    - [ ] Create an exception registry and a P0-P3 per-repository migration
      backlog, then pilot one representative repository per approved profile
      before any family-wide rollout.
      - [x] The evidence-backed registry and proposed backlog are recorded in
        wave-c-exception-control-register.md and migration-backlog.md.
      - [ ] Obtain policy decisions and run only the first explicitly approved
        serial pilot; do not treat the backlog as a bulk-edit instruction.
    - Keep all sibling repositories read-only in this phase. Fetch, workflow
      dispatch, release, push, and sibling edits require separate authorization.
  - [x] Complete the first dated primary-source pass for supported Node.js
    versions, GitHub Actions majors, Maven/Java compiler assumptions, and MCP
    protocol guidance.
    - Checked 2026-07-31 against official Node.js lifecycle pages, official
      GitHub Action repositories, Apache Maven Compiler Plugin documentation,
      JUnit documentation, and MCP specification revision 2025-11-25.
    - Keep future rechecks in dated baseline documents rather than copying
      current versions into every layer document.
  - [ ] Classify each finding as valid, conditionally valid, target-state
    guidance, stale, conflicting, or evidence-insufficient.
    - Evaluate four axes independently before assigning the final verdict:
      internal consistency, implementation fit, design rationale/testability,
      and temporal currency.
    - Record sample coverage and counterevidence; absence of a layer is not a
      defect until the reference states that the layer is required for that
      product shape.
  - [x] Prepare a content revision proposal and a separate path-migration map;
    do not mix semantic edits and bulk moves into one unreviewable change.
    - Structure and typed identifier design:
      `workplace/miku-soft-reference-audit/target-structure.md`.
    - Decision gates, phased change sets, and verification matrix:
      `workplace/miku-soft-reference-audit/revision-plan.md`.
    - A read-only scan found 38 files across 25 sibling repositories naming
      current paths, so additive canonical paths and compatibility stubs are
      required; sibling link changes remain a separate authorized SCM phase.
  - [ ] Obtain product-owner decisions for release defaults, Node minimum,
    artifact roles/naming/checksums, Java compatibility mechanics, and the
    typed taxonomy before semantic edits.
  - [ ] Obtain user approval before broad document moves or compatibility-stub removal.
  - [ ] Apply approved changes, regenerate affected `index.json` files, run
    focused checks and the relevant Maven verification, then review Git status
    and the final diff for unrelated changes.
- [x] Initialize lightweight AI agent state files for this repository.
- [x] Fix installed Codex skill visibility issues found on 2026-06-23.
  - Affected source skills in this repository:
    - `skills/igapyon-agent-state-management/agents/openai.yaml`
    - `skills/igapyon-skill-compactor/agents/openai.yaml`
  - Current finding: installed copies exist under `/Users/igapyon/.codex/skills`,
    but these skills are absent from the session's available-skills list.
  - Likely cause: both affected skills contain
    `policy.allow_implicit_invocation: false`, while visible hard-trigger
    skills such as `igapyon-miku-prompt-lint` and `igapyon-ffmpeg-helper` do
    not use that policy field.
  - Proposed fix: remove `policy.allow_implicit_invocation: false` from these
    `agents/openai.yaml` files, relying on `SKILL.md` trigger wording to
    prevent accidental activation.
  - Changed in repository: removed `policy.allow_implicit_invocation: false`
    from both affected `agents/openai.yaml` files.
  - Installed copies updated under `/Users/igapyon/.codex/skills`.
  - Verified in fresh session: `igapyon-agent-state-management` and
    `igapyon-skill-compactor` appear in the loaded skill list.
- [x] Prevent template Agent Skill assets from being loaded as real skills.
  - Current symptom: `skills/igapyon-miku-soft-developer/assets/agent-skills/skills/__SKILL_NAME__/SKILL.md`
    appears in Codex's available-skills list as `__SKILL_NAME__`.
  - Proposed fix: move the template out of any directory shape matching
    `*/skills/*/SKILL.md`, rename the template file so it is not `SKILL.md`, or
    adjust the packaging/install process to exclude nested template skills from
    installed `.codex/skills` discovery.
  - Changed in repository: moved the skeleton from
    `assets/agent-skills/skills/__SKILL_NAME__/` to
    `assets/agent-skills/templates/skill/`, renamed template `SKILL.md` to
    `SKILL.md.template`, and updated workflow references.
  - Installed copy updated under `/Users/igapyon/.codex/skills`.
  - Verified in fresh session: `__SKILL_NAME__` no longer appears in the
    available-skills list.
- [x] Update bundled skills later.
  - User note on 2026-06-23: bundled skills will need to be updated later.
  - Before starting, identify which bundled skills are meant and whether the
    source of truth is this repository's `skills/` tree, installed
    `/Users/igapyon/.codex/skills`, or plugin/cache-provided skills.
  - After updating, refresh any generated indexes or package artifacts required
    by the affected skills and verify the loaded available-skills list if
    discovery behavior may change.
  - Completed on 2026-06-29 for release-bundled external skills in `pom.xml`.
    Checked upstream tags for all 9 external skill repositories; only
    `miku-ms-office-skills` had a newer tag than the pinned ref.
  - Changed release pin and README list from `miku-ms-office-skills` `v0.4.1`
    to `v0.4.2`.
  - Verified with `mvn package`; release staging and
    `target/igapyon-agent-skills-1.20260629.2.zip` were generated
    successfully.

### Blockers

- なし

### Retry Log

Use this section only when the same task or error is repeated.
If the same failure appears 3 times, stop and ask the user.

- なし

## 絶対パス残存の懸念

- [ ] リポジトリ内に残る実環境依存の絶対パスを相対パスまたは環境変数表記へ置き換える
  - [x] `skills/igapyon-skill-compactor/references/agent-skill/frontmatter-templates.md`
    - `$CODEX_HOME` 表記へ修正済み
    - `skills/igapyon-skill-compactor/index.json` は `miku-indexgen` で再生成済み
  - `skills/igapyon-mikuku-agent/references/graphic-recording.md`
  - `skills/igapyon-mikuku-agent/references/graphic-recording/*.md`
  - `skills/igapyon-mikuku-agent/references/graphic-recording/scripts/*.mjs`
    - `igapyon-agent-skills` 内の `workplace/` や `assets/` を絶対パス参照している
    - scripts は実行時に壊れる可能性があるため、相対パス化または `import.meta.url` 起点への修正を検討する
  - `skills/igapyon-ffmpeg-helper/references/decisions/youtube-output-policy.md`
    - sibling repo `local-html-tools` への参照を相対パス化できるか確認する
  - `skills/igapyon-miku-soft-developer/references/existing-miku-soft-repositories.md`
    - sibling checkout 置き場の説明が個人環境の絶対パスになっている
  - この `TODO.md` 内にも過去検証コマンドとして絶対パスが残っている
- [ ] 例示目的の `/Users/<name>/...`、`/home/<name>/...`、`/tmp/example` などは実パスではないため、置換対象から除外してよいか確認する

## igapyon-skill-compactor 次段階

### 実動作安定化（最優先）

以下は上から順に実施する。少なくとも 1 から 8 まで完了するまでは、現行の
prompt test が成功しても実動作が保証されたとは扱わず、肥大化した実 Skill への
本格適用を開始しない。

- [x] [High] 1. 現行実装の baseline と改善対象を固定する
  - 対象を `skills/igapyon-skill-compactor/` の source 版とし、テスト開始時に
    source 版と配備版の `SKILL.md` hash、Git commit、Codex CLI version、model、
    reasoning mode、sandbox、実行日時を記録する
  - source 版と配備版が一致しない場合はテストを開始せず、drift として失敗させる
  - 現行の制御ケースとして、発火条件、`config/deploy.yaml`、service ID、health URL、
    test、明示確認、deploy、health check、rollback、出力契約を含む小さな
    `deploy-helper` fixture を保存する
  - 現行再現値「入力 1,140 文字から 839 文字、約 26.4% 削減、実行全体
    24,927 tokens」を比較用 baseline として記録する。ただし total tokens は
    system/context/output を含むため、Skill 固有の純増値とは扱わない
  - baseline の raw log と結果は run ID ごとの別ディレクトリへ保存し、後続 run で
    同じ `${id}.json` や `summary.json` を上書きしない

- [x] [High] 2. activation と meta work の境界を一意にする
  - frontmatter `description` と本文の Activation Gate を同じ契約にそろえる
  - 単に `igapyon-skill-compactor` という名前を出しただけでは適用せず、
    「使う」「適用する」または具体的な Agent Skill compaction 依頼がある場合に発火する
  - 存在確認、説明、設計相談、この Skill 自体の review・監査・不具合診断・更新は
    compaction workflow を適用しない meta work として明記する
  - この Skill 自体を実際に compact する依頼だけは、明示的な apply intent があれば
    通常の compaction 対象として扱う
  - activation matrix に最低限、explicit apply、Agent Skill compaction without name、
    mention-only、existence question、self meta review、generic Markdown edit、
    new Skill creation を含める
  - should-trigger、should-not-trigger、mention-only の期待値が frontmatter、本文、
    test case の3箇所で矛盾しないことを確認する

- [x] [High] 3. `SKILL.md` に最小の実行契約を置く
  - conditional reference を読まなくても、次の core loop だけは毎回実行されるようにする
    1. 対象、最適化対象、mode、許容損失、変更可能範囲を確定する
    2. source contract と typed structured inventory を抽出する
    3. keep / move / rewrite / delete / split / no change の placement map を決める
    4. 許可された範囲だけを変更する
    5. 圧縮後から inventory を再抽出し、source inventory と比較する
    6. critical item の欠落を修正してから、測定値と検証結果を報告する
  - source contract には activation、non-activation、入力、出力、必須手順、順序、
    command、path、ID、URL、code example、条件、禁止、例外、fallback、安全境界、
    human confirmation、validation、reference route を含める
  - `conservative` では critical item の欠落を失敗とし、曖昧な項目は削除せず保持する
  - `structural` と `summary` で失ってよい情報を明記し、mode 名だけで許容損失を
    暗黙決定しない
  - architecture、split、toolization、MCP、意味が不明な共通化、critical item の削除だけを
    human-decision point とする。通常の保守的な局所圧縮は不要な確認質問で止めない
  - source が既に十分小さい、または削減効果が参照追加・保守コストを下回る場合は、
    `no change` を正常な完了結果として選べるようにする

- [x] [High] 4. compaction の成功条件を測定可能にする
  - 作業前に、最適化対象を次から明示する
    - always-loaded `SKILL.md`
    - 通常の1回の実行で読む Skill-local context
    - Skill directory 全体
    - end-to-end の input / cached input / output / reasoning / rerun cost
  - before / after で少なくとも UTF-8 bytes、line count、常時ロード対象、追加・削除した
    reference 数を記録する。利用可能なら同一 tokenizer または同一 runtime の token 数も記録する
  - token 測定方法が変わった結果を直接比較しない。model/runtime/tokenizer を結果へ含める
  - 削減量だけでなく、保持した critical inventory、意図的に許容した loss、追加した
    lookup step、通常実行で新たに必要になる reference read を報告する
  - 固定の削減率だけを成功条件にしない。削減が小さくても安全上必要なら保持し、
    将来の反復回数や runtime 経路から利益が見込めない場合は `no change` とする
  - default の最終報告は mode / treatment、before-after、preserved critical contract、
    moved/deleted、validation、remaining risk に絞る。該当しない system decision や
    checklist 項目を儀式的に水増ししない

- [x] [High] 5. reference routing を「必須」と「条件付き」に分離する
  - `SKILL.md` に core loop と critical safeguards を残し、詳細 inventory 候補、mode の
    長い説明、例、checklist、system-level techniques だけを conditional reference にする
  - `references/agent-skill/compaction-modes.md` の案内を「mode 選択」だけにせず、
    structured inventory、code preservation、round-trip の詳細が必要な時に読むことを明記する
  - `references/agent-skill/compaction-workflow.md` は substantial edit、split、tool/MCP、
    architecture などの大きな判断に限定し、小さな局所圧縮では読まない
  - `references/system/token-efficiency-techniques.md` から checklist selector を小さな入口へ
    分離し、既知の Agent Skill compaction で technique catalog 全体を読まない
  - 各 route に「読む条件」と「読まない条件」を書き、既知の direct route がある場合は
    discovery のためだけに `index.json` 全体を読まない
  - 単純な conservative fixture では `README.md`、`tests/`、全 technique catalog、
    無関係な checklist を読まないことを tool event で確認する
  - `index.json` を Skill 全体の file inventory と呼ぶなら `.jsonl`、`.mjs`、`.yaml` も
    生成対象へ含める。含めない場合は Markdown/JSON discovery index と明記し、runner、
    test cases、`agents/openai.yaml` の別導線を用意する

- [x] [High] 6. prompt test runner を raw execution と独立評価の二段に作り直す
  - SUT 実行には `testCase.prompt` だけを渡し、`expected`、`checks`、期待 `target`、
    既知の defect、修正案を渡さない
  - repository-local Skill だけを隔離した一時 Codex environment へ stage し、実行前に
    読み込む `SKILL.md` の locator と hash を検証する。隔離または同一性を証明できない場合は失敗する
  - activation と routing は `--sandbox read-only`、編集 behavior は disposable fixture
    だけを `workspace-write` にし、実 Skill や user workspace を変更しない
  - SUT の JSON events、tool calls、読んだ local file、最終応答、fixture の before/after diff、
    終了コードを run artifact として保存する
  - SUT 完了後にだけ、独立 evaluator へ raw artifact と hidden expectations を渡す
  - runner 自身が output file の存在、JSON parse、schema、`actual === expected`、target、
    各 assertion、diff、禁止された file read を検査する
  - output 欠落、invalid JSON、`pass: false`、wrong actual、wrong target、未評価 assertion、
    critical inventory 欠落のどれか1件でもあれば suite を非ゼロ終了にする
  - subprocess の終了コード 0 を semantic success と同一視しない
  - baseline と post-change は別 run directory に保存し、比較 command と summary を生成する
  - `expected-result-schema.json`、evaluator prompt、`tests/INDEX.md` の optional / required field、
    enum、例を同じ契約にそろえる

- [x] [High] 7. artifact を使う behavior test を追加する
  - classification enum だけでなく、入力 fixture、圧縮後 artifact、source inventory、
    output inventory、inventory diff、測定値を評価対象にする
  - 最低限、次の fixture を用意する
    - ID、URL、command、explicit confirmation、failure stop、rollback を含む deployment workflow
    - code fence、configuration、API shape を含む Skill
    - prose 内に command、path、禁止、fallback が埋め込まれた Skill
    - populated form value、log、test result、concrete evidence を含む Skill
    - tone、audience、禁止表現、output contract を含む writing Skill
    - branching / state transition / fallback を含み、Mermaid の要否を判断する Skill
    - 意味が異なる近似文と、同一 local context の単純重複を両方含む Skill
    - 既に十分小さく、`no change` が正しい Skill
  - 各 fixture で conservative / structural / summary の allowed loss を別々に定義する
  - conservative では command、path、ID、URL、code、禁止、fallback、confirmation、
    validation、activation、output contract の欠落を必ず失敗にする
  - routing test は「読むべき target の自己申告」ではなく、tool event に実際の file read が
    存在することと、不要な file read がないことを検査する

- [x] [High] 8. runner 自体の failure detection を先に検証する
  - `--codex-bin /usr/bin/true` のように終了コード 0 だが output を生成しない stub を使い、
    suite が必ず失敗することを確認する
  - valid JSON だが `pass: false`、wrong `actual`、wrong `target`、assertion 未評価の fixture を
    それぞれ与え、すべて非ゼロ終了になることを確認する
  - critical command、ID、URL、confirmation、rollback を1個ずつ意図的に落とした mutation を
    評価し、各 mutation が対応 assertion で検出されることを確認する
  - expected/checks を SUT input へ混入させた場合に harness validation が失敗する leakage check を追加する
  - read-only case で write event が発生した場合、または disposable root 外への write が
    試みられた場合に失敗する sandbox check を追加する

- [x] [High] 9. fresh session で安定性と context load を受け入れ確認する
  - activation / non-activation / mention-only / meta-work matrix を独立した fresh session で
    最低3回実行し、結果が一致することを確認する
  - conservative の critical preservation fixture と `no change` fixture を独立した fresh session で
    最低2回実行し、inventory diff と treatment が一致することを確認する
  - simple fixture の tool trace で、`SKILL.md` と高々1個の targeted reference だけで
    完了できることを目標とし、余分な `README.md`、tests、全 checklist、全 techniques の読込を
    regression として扱う
  - total tokens だけでなく、Skill-local read bytes、tool call 数、出力 tokens、再試行回数を
    baseline と比較する
  - model 依存で結果が揺れる case は成功扱いにせず、期待を狭める、契約を明確にする、
    deterministic assertion へ移す、または既知の不安定 case として隔離する

- [x] [Medium] 10. source 更新、生成物、配備版を同一 artifact として検証する
  - `SKILL.md`、必要な references、tests、runner、schema、README を更新する
  - `mvn generate-resources` を実行し、`skills/igapyon-skill-compactor/index.json` の差分が
    対象ファイルの追加・削除・size・metadata 変更だけであることを確認する
  - repository validator と新しい prompt test suite を source 版に対して実行する
  - `sh scripts/sync-codex-skill.sh igapyon-skill-compactor` で配備し、
    `sh scripts/sync-codex-skill.sh --check igapyon-skill-compactor` が終了コード 0 になることを確認する
  - fresh session で配備版 locator / hash を記録して acceptance suite を再実行する
  - source 版でテストした artifact と最終配備 artifact の hash が同一であることを確認する
  - 実行日、Codex/model/runtime、source/installed hash、baseline/post の測定値、
    activation matrix、mutation test、残余リスクをこの TODO 項目へ追記して完了にする

#### 完了証跡（2026-07-17、Asia/Tokyo）

- baseline は `tests/baseline-known.json` に固定した。旧 `SKILL.md` hash は
  `7e7d8897...eada`、既知の実行値は 1,140 文字から 839 文字（約 26.4%）、
  run total 24,927 tokens。total は Skill 固有値ではなく比較上の注意値とした。
- runtime は Codex CLI `0.144.5`、model `gpt-5.6-sol`、reasoning は主に `low`
  （baseline と最初の critical run は `medium`）。各 run の正確な metadata、raw event、
  stderr、trace、artifact diff、評価結果は Git 管理外の
  `workplace/skill-compactor-tests/<run-id>/` に保存した。
- activation / non-activation / mention-only / meta-work の 7 ケースを各3回、合計21 fresh
  session で実行し 21/21 成功した（run `20260717T010228707Z-38727`）。
- `deploy-helper` の critical preservation は独立 evaluator 込みで2回成功した。
  command、path、service ID、URL、test failure stop、明示確認、initial request 境界、
  health failure rollback、output contract を保持した。`no change` fixture も2/2成功し、
  両回とも artifact 無変更、Skill-local read は `SKILL.md` だけだった。
- routing 実トレースにより、reference を target workspace 相対で誤解決する欠陥を発見し、
  loaded `SKILL.md` の親 directory 相対へ固定した。6 route の必要 reference read は確認済み。
  route-001/003 は suite 中に CLI が exit 0 と最終応答を返しながら `turn.completed` event
  だけを欠く一過性失敗があり、runner は失敗として検出した。両ケースの独立再実行は成功した。
- runner unit test は15件成功。exit 0 / outputなし、invalid JSON、evaluator `pass:false`、
  wrong/missing assertion、oracle leakage、read-only write、root外 write、command / ID / URL /
  confirmation / rollback の個別 mutation、read detector の誤認を検出する。
- simple case の post 値は input 75,594、cached input 67,328、output 1,660、reasoning 290
  tokens。Skill-local read は `SKILL.md` のみ。旧 total 24,927とは計測境界が異なるため、
  直接の削減率比較はしていない。
- `mvn generate-resources`、repository validator、runner unit test、source prompt tests、
  `sync-codex-skill.sh` と `--check` を完了した。最終 source / installed `SKILL.md` hash は
  ともに `b8674992d2160eba1d1f6afca8cb221b6fd107b68d9926ab3030c07f61c7ef55`。
  hash gate を有効にした配備後 fresh acceptance も成功した
  （run `20260717T045557230Z-53170`）。
- 残余リスクは Codex CLI event stream の一過性 `turn.completed` 欠落と、model/runtime 更新時の
  token・routing 揺れ。runner はいずれも false green にせず、run artifact を残して非ゼロ終了する。

### 既存の改善履歴と候補

- [x] RAG-ready 的な前処理観点として、優先度の高い3件を `igapyon-skill-compactor` に反映した
  - [x] Typed Inventory Schema 相当
    - `Structured Inventory Rule` として、commands / paths / inputs / outputs / constraints / prohibitions / fallbacks / validation / risks / references に加え、tone rules / review criteria / style constraints なども型付き一覧として扱う方針を追加
    - 箇条書きだけでなく、文中に埋まったコマンド、パス、条件、禁止事項、例外、fallback、検証、生成物、文体規則、レビュー基準なども抽出して、近くの明示一覧と統合する方針を追加
  - [x] Importance / Criticality 相当
    - `summary` でも、まず structured inventory を抽出し、重要度を付け、代表要素を残してから要約する方針を追加
    - `conservative` / `structural` / `summary` それぞれで、structured inventory をどう維持・選別するかを明文化
    - Mermaid / 箇条書き / 表 / 短い文章はモードではなく対象構造に基づいて選ぶ、という representation 選択ルールを追加
    - source code examples / code fences / configuration snippets / API examples は structured inventory として扱い、conservative では削除・要約消去せず、保持または明示参照へ移動する方針を追加
  - [x] Round-Trip Check 相当
    - 圧縮後から structured inventory を再抽出し、元の一覧と比較する `Round-Trip Check Rule` を追加
    - `behavior-009` から `behavior-016` として、一覧維持、summary 前の一覧抽出、隣接近接重複の局所統合、文中埋め込み要素の一覧統合、round-trip inventory 比較、非技術の文章スタイル指示の structured inventory 抽出、Mermaid のモード非依存な表現形式選択、conservative でのコード例保持を `codex exec` 実評価で確認
- [ ] RAG-ready 的な前処理観点の残り候補は保留する
  - [ ] Canonical Facts
  - [ ] Provenance
  - [ ] Loss Budget
  - [ ] Retrieval Hints
  - [ ] Contradiction / Duplicate Check
  - [ ] Mode-Specific Golden Examples の拡充
- [ ] `igapyon-skill-compactor` を実際に肥大化した既存 Agent Skill へ適用し、運用上の違和感を確認する
  - 前提: 上記「実動作安定化」の 1 から 10 を完了し、現行 prompt test の
    self-classification ではなく raw execution と artifact diff で検証できる状態にする
  - 使いにくいチェック項目がないか
  - 過剰に読ませる参照がないか
  - `SKILL.md` から必要な参照へ迷わず辿れるか
  - `distilled/` で十分な場面と元資料へ戻る場面が分かれるか
  - 出力サマリが実務にちょうどよいか
- [ ] 実適用で見つかった違和感を、1件ずつ小さく改善する
- [ ] `distilled/`、`tests/`、`templates/`、`examples/`、`assets/` などのトップ層構造を、他の Agent Skills にも横展開できるか確認する
  - 蒸留済み資料が一級の runtime entry point なら top-level `distilled/` を検討する
  - activation / non-activation / behavior / reference-routing prompts などの検証資産は top-level `tests/` を検討する
  - 既存の `references/distilled/` や参照内テストプロンプトを移動する場合は、`SKILL.md`、`index.json`、参照リンク、README の導線も更新する
  - 小さなSkillやlegacy構造では、移動せず現状維持の方が軽い場合もある

## igapyon-ffmpeg-helper 作業メモ

- [x] `skills/igapyon-ffmpeg-helper/` を新規 Agent Skill として作成した
- [x] hard trigger 方針にした
  - 発火する例: `igapyon-ffmpeg-helper`, `igapyon FFmpeg helper`, `ffmpeg helper`, `FFmpeg helper workflow`, `FFmpeg helper runbook`, `ffmpeg runbook igapyon`, `igapyon ffmpeg runbook`
  - 通常の FFmpeg / H4essential / YouTube / loudnorm / gain / trim 相談では自動発火しない
- [x] `SKILL.md` は入口とガードレールに絞り、詳細は `references/` に分離した
- [x] first cut workflow を `references/workflows/h4essential-orchestra-youtube.md` に作成した
  - H4essential オーケストラ録音フォルダ
  - WAV トラック選択
  - VLC で人間が切れ目確認
  - cut memo を agent に戻す
  - trim
  - loudnorm JSON 測定
  - `volume=...dB` の単純ゲイン仕上げ
  - 必要なら結合
  - 静止画 + 音声で YouTube 用 MP4 作成
  - YouTube Studio で手動アップロード
- [x] process runbook を `references/process/` に分割した
  - `h4essential-input-discovery.md`
  - `workspace-and-command-log.md`
  - `audio-trim.md`
  - `peak-gain-normalize.md`
  - `audio-concat.md`
  - `still-image-youtube-video.md`
  - `youtube-manual-upload.md`
- [x] H4essential 入力仕様を記録した
  - 例: `/Volumes/ZOOM_H4E/260114_160901/260114_160901_TrMic.WAV`
  - 実処理は録音フォルダをローカルに複数コピーしてから開始
  - `TrMic`, `TrLR`, `Tr1`, `Tr2` を候補として扱う
  - `TrMic` と `TrLR` が両方ある場合などは勝手に選ばず確認する
- [x] trim 方針を記録した
  - first cut では切れ目・ファイル境界は人間判断
  - VLC 使用を強く推奨
  - cut memo 形式を定義
  - `01:23` は 1分23秒
  - `00:01:23.500`, `83.5` のような小数秒指定も許容
  - 前だけカット、後ろだけカット、両端カット、カットなしに対応
- [x] 音量調整方針を記録した
  - 参照元: `https://igapyon.github.io/local-html-tools/ffmpeg/ffmpeg-loudnorm-cmdline-gen.html`
  - 仕上げ処理としての loudnorm は使わない
  - 測定フェーズでは `loudnorm=print_format=json` で `input_tp` を得る
  - 仕上げフェーズでは `volume=...dB` のみ
  - target true peak は `-0.5 dBTP`
  - コンプなし、リミッターなし
  - hi-res / lo-res を選択可能
    - hi-res: `-ar 192000 -sample_fmt s32 -c:a pcm_s24le`
    - lo-res: `-ar 44100 -sample_fmt s16 -c:a pcm_s16le`
  - 仕上げ後に verification measurement を行う方針を追加した
- [x] 作業フォルダ方針を記録した
  - per-job directory: `workplace/h4essential-260114_160901/` など
  - `commands.log` に実行/提示コマンドを残す
  - 作業フォルダ内にログや測定出力を積極的に保存してよい
  - 例: `ffmpeg-version.txt`, `01_gain-meta.json`, `01_gain-verify-meta.json`, `01_trim.log`, `01_gain.log`, `youtube-video.log`
- [x] `ffmpeg -version` は必須にした
  - conversion command 実行前に必ず実行
  - `commands.log` に記録
  - `ffmpeg-version.txt` に保存
  - 失敗したら workflow を止める
- [x] YouTube 動画作成方針を記録した
  - 静止画 + 音声
  - MP4 / H.264 / yuv420p / AAC 48kHz 320kbps
  - 1920x1080, 画像全体を保持して padding
  - `-movflags +faststart`
  - YouTube API ではなく YouTube Studio から手動アップロード
- [x] 自己レビューして改善した
  - `ffmpeg -version` をログ化
  - 測定コマンドを `tee` ではなく redirection へ寄せた
  - `input_tp` が parse できない場合は次へ進まない
  - 仕上げ後の再測定を追加
  - no-trim 判定の文言を整理
- [x] 検証済み
  - `python3 /Users/igapyon/.codex/skills/.system/skill-creator/scripts/quick_validate.py /Users/igapyon/Documents/git/igapyon-agent-skills/skills/igapyon-ffmpeg-helper`
  - `mvn generate-resources`
- [ ] 再開時の確認候補
  - `commands.log` だけでなく各 ffmpeg 実行ログをどこまで標準化するか
  - `ffmpeg -version` のコマンド自体も `commands.log` に記録する現方針で十分か
  - hi-res / lo-res のデフォルトを決めるか、毎回聞くか
  - verification measurement の許容誤差を明文化するか
  - 無音検知を「VLC確認用の候補出し」として process 化するか
  - `README.md` の skill 一覧説明をさらに詳しくするか

## Note 記事 TODO

- [x] 新記事候補「GPT-5.5とQwen3では、最適なプロンプト / Agent Skills 像が異なる」は記事側リポジトリへ移動済み
  - 主題: コンテンツ型 Agent Skills は共通資産に保ち、GPT-5.5 / Qwen3-Thinking 併用時はモデルの思考特性に合わせて駆動方法や進め方を分ける
- [ ] 旧素材メモ `xxxxxxxx-general-content-agent-skills-token-context.md` から、3本の記事へ未展開だった補助論点を必要なら別記事または追補へ展開する
  - キャッシュやバッチ処理によるトークン消費量抑制
  - 用途に対して過剰に高価なモデルを使わない、というモデル選択の観点
  - 課金体系によっては Web UI のほうが有利な場合もある、という利用形態ごとの注意
  - 扱っているトークン自体の質が高まると、回答や作業の安定感も良くなる、という副産物の表現
  - いずれも `20260530-token-consumption-01-basics.md`、`20260531-token-consumption-02-reduction.md`、`20260531-token-consumption-03-agent-skills-reduction.md` の中心主題からはやや外れるため、現時点では TODO に留める
- [ ] `../mikuku-articles/2026/05/20260516/20260516-content-agent-skills.md` に、コンテンツ型 Agent Skill の中にも種類があることを短く追記する
- [ ] 既存記事では詳細分類まで踏み込まず、新記事への導線として扱う
- [x] 新記事「コンテンツ型 Agent Skill にはどんな種類があるか」を作成し、知識ベース型、テンプレート型、文体・キャラクター型、レビュー基準型、事例集型、索引・入口型などを整理する
- [x] 新記事では、各分類が排他的ではなく複合しうること、構成の分類と接続方法の分類を混ぜすぎないことを書く
- [x] 新記事では、知識ベース型 Agent Skill を、厳選型、蓄積型、照合型、まとめ育成型、索引付き知識ベースとして整理する
- [x] 蓄積型では、高品質少量 knowledge を待つと始められない現場があり、粒度や品質にばらつきのある中品質大量 knowledge を先にためる運用を書く
- [x] 照合型では、古い設計情報、更新が追いついていない設計メモ、機能強化の変更メモ、最新版ソースコードを併せて読むことで意味が出ることを書く
- [x] 古い設計情報には、ソースコードから読み取りにくい要求、思想、判断理由、当時の制約や優先順位が残っていることを書く
- [x] まとめ育成型では、中品質大量 knowledge をもとに、要約・観点整理によって高品質少量 knowledge を導出し、Agent Skill に戻す循環を書く
- [x] 知識ベース型 Agent Skill は、vector DB や embedding index を明示的に使わなくても、Codex や GitHub Copilot が repository 内の Markdown / source code を探索して RAG っぽく効くことを書く
- [x] 本格的な RAG 基盤ではなく、repo-native な知識ベース運用として説明し、最近の生成AI agent の能力向上によって成立していることを書く
- [x] 静的な Markdown 群でも、生成AI agent が読み、照合し、要約し、作業に反映すると、知性に似たものを感じさせることを書く
- [x] `../mikuku-articles/2026/05/20260523/20260523-content-agent-skill-types.md` の公開・内容確定後、`skills/igapyon-mikuku-agent/references/examples/articles/` に文体参考用コピーとして反映する

## 作成済みだが未公開候補の記事

- [x] `../mikuku-articles/2026/05/20260523/20260523-content-agent-skill-types.md`
  - `コンテンツ型 Agent Skill にはどんな種類があるか`
  - 公開済み、`mikuku-articles` 側へ移動済み
- [ ] `../mikuku-articles/2026/draft/20260523-miku-indexgen-spec-draft.md`
  - `[miku-indexgen] AI エージェントに読ませる前に、ディレクトリの索引を作る`
  - `URL: 未公開`、`状態: 下書き`
- [ ] `../mikuku-articles/2026/draft/202606xx-general-agile-thinking.md`
  - `アジャイルという考え方に入門する`
  - `URL: 未公開`、`状態: 下書き`
- [ ] `../mikuku-articles/2026/draft/202606xx-general-modern-agile-terms.md`
  - `現代のアジャイルは、周辺語が多すぎる`
  - `URL: 未公開`、`状態: 下書き`
- [ ] `../mikuku-articles/2026/draft/202606xx-general-object-oriented-thinking.md`
  - `オブジェクト指向という考え方に入門する`
  - `URL: 未公開`、`状態: 下書き`
- [ ] `../mikuku-articles/2026/draft/2026XXXX-mikuscore-skills-intro.md`
  - `[mikuscore] 譜面フォーマット変換の前提を、毎回説明しなくてよくしたかった話`
  - Note 側で `URL: （未記入）`
- [ ] `skills/igapyon-qiita-writer/references/mikuscore/2026XXXX-mikuscore-skills-intro.md`
  - `[mikuscore] Agent Skills で MusicXML / ABC / MIDI などの変換方針を会話で扱いやすくした`
  - Qiita 側で `URL: （未記入）`
- [ ] `skills/igapyon-qiita-writer/references/mikuproject/20260409-mikuproject-agent-skills-wbs-planning.md`
  - `[mikuproject] Agent Skills で WBS の叩き台作成とブラッシュアップ`
  - front matter はあるが `url` / `published_to` が未記入
- [ ] 素材メモ扱いか公開記事候補かを確認する
  - `skills/igapyon-qiita-writer/references/general/20260430-miku-soft-architecture-topic-bank.md` は `URL: N/A`
  - `skills/igapyon-qiita-writer/references/miku-xlsx2md/xlsx2md-feature-list-memo.md` は URL 行なし

## igapyon-miku-soft-developer review 整理

- [x] 2026-10-22: LUNA-00〜04とLUNA-06を実施した。
  - ルールの担当箇所・例外・workflow上の要約を一覧化し、overviewの文書一覧とAgent Skills workflow内のNode版説明を整理した。
  - Agent Skillsの隔離smokeを最終ZIPの展開後に変更し、ZIP内CLIのversionと小さな実操作を確認するfixtureを追加した。runtime欠落・空ファイル・2つ目のbackend欠落・壊れたCLI・欠落ZIP entry・名前変更後のZIPを検査した。
  - Release workflowに、Node 24で作成して最終名にstageしたZIPをNode 22で検査するstepと、正常・名前変更・破損ZIPを直接検証する共通scriptを追加した。
  - Node v26.12.0、OpenJDK 17.0.21、Maven 3.10.0で作業。ローカルのNode 22/24実行は必須にせず、GitHub Actionsを正式な確認先とする。Actions、Java 8 runtimeは未実行。
  - 検証：routing suite 16/16、skill policy/archive suite 78/78、skill-creator quick_validate成功、git diff --check成功。
  - D-NODEを反映し、最終artifact smokeをworkflowへ実装した。正式な確認先はNode 22/24のGitHub ActionsとRelease smokeであり、今回Actionsを起動していないため実結果は未確認。ローカルのNode 22/24実行は必須にしない。D-PATH、公開checksum・asset名、ローカル配備同期、独立モデル評価、GitHub操作は保留。詳細はdocs/maintenance/miku-soft-developer/2026-10-22-luna-execution-record.md。
- [x] Node.js 20 EOL後のスターター互換性方針を更新する
  - 最低対応版はNode.jsが保守中のLTSのうち製品が対応を約束する最古のラインとし、CIではその最低版と最新LTSを検証する。中間の保守中LTSは可能な範囲で含める
  - 2026-10-22時点のNode CLI / Agent Skillsスターターは `engines.node: ">=22"`、CI `[22, 24]`、Release build 24。Web starterはNodeをbuild-tool requirementとして扱い、現行検証host 24に合わせる
  - 新しいLTS指定や最低版のEOL前に、公式release scheduleを確認して数値・CI・文書を一緒に更新する
  - 最終staged artifactをNode 22で検査するRelease workflow stepとfixtureは実装済み。workflow未実行のためGitHub Actions上のmatrixとsmoke結果は未確認。ローカルのNode 22/24実行は不要とし、兄弟repository migrationは未完了
- [x] Java CLIの互換性下限と検証対象を定める
  - Java 8を標準の最低実行環境とし、実行対象はJava 8と選択したJDK配布元の最新LTS。中間の保守中LTSは必要性とCIコストに応じて追加する
  - ビルドJDKと製品の実行環境を分け、Java 8向けのコンパイル設定だけで実行互換性を証明した扱いにしない。配布元によってサポート期間が異なるため、必要な場合はJDK distributionを明記する
  - 2026-10-22時点の最新LTSはJava 25。TemurinはJava 8を少なくとも2030年12月まで提供予定。値と提供期間は各配布元の公式roadmapで更新する
  - Java設計とstraight-conversion workflowへ反映済み。この仕様記録の更新ではJava 8 / 25 runtime、製品ビルド、GitHub Actionsを実行していない
- [x] `skills/igapyon-miku-soft-developer/references/review/node-cli.md` に、他の review note と同じ `Severity Guidance` と `Review Output` を追加するか検討する
- [x] `skills/igapyon-miku-soft-developer/references/review/` の入口として、各 review note の使い分けを説明する `README.md` または index 的な案内を追加するか検討する
- [x] `skills/igapyon-miku-soft-developer/references/review/` 以下の review note 全体を整理し、ファイル粒度、見出し構成、分類条件、`Severity Guidance`、`Review Output` の揃い方を確認する
- [x] `node-cli.md` と `single-file-web-app.md` の UI / CLI alignment 観点が重複・補完関係として自然に読めるか確認する
- [x] `release-automation.md` と `node-cli.md` の single-file CLI runtime / source archive / npm pack の artifact role 用語をそろえる
- [x] `agent-skills.md` と `mcp-server.md` の backend / transport / HTTP fallback / network visibility の用語をそろえる
- [x] 全体レビュー観点として、リリース自動化まわりの実装漏れを重点的に確認できるようにする
- [x] バージョン番号は、基本的に出来立ての miku-soft repository では `0.5.0` にし、`-SNAPSHOT` を付けない状態をチェック観点に加える

## igapyon-mikuku-agent グラレコ作業ディレクトリ整理

- [x] グラレコ生成の保存先決定ルールを、原理原則として「カレントフォルダで処理する」に統一する
- [x] 対象が Git リポジトリでない場合、別の場所を探しに行かず、カレントフォルダ直下に `workplace/` を作成してその中で処理する
- [x] `skills/igapyon-mikuku-agent/references/graphic-recording.md` の `{{RUN_OUTPUT_DIR}}` 決定ルールを、カレントフォルダ優先・非Git時 `./workplace/` 作成に更新する
- [x] `skills/igapyon-mikuku-agent/references/graphic-recording/10-article-to-graphic-recording-text-prompt.md`、`20-graphic-recording-explainer-image-prompt.md`、`30-generate-graphic-recording-image-prompt.md`、`40-article-section-graphic-recording-batch-prompt.md` の保存先決定ルールを同じ方針にそろえる
- [x] Git リポジトリ内の場合も、記事や入力ファイルが属する別リポジトリへ移動せず、明示された `{{RUN_OUTPUT_DIR}}` または現在の作業カレント配下の `workplace/` を使う方針にする
- [x] `skills/igapyon-mikuku-agent/references/graphic-recording/scripts/split-article-sections.mjs` を追加し、記事 Markdown から `sections/001/section-source.md` 形式で一括分割できるようにする
- [x] `skills/igapyon-mikuku-agent/references/graphic-recording/scripts/copy-section-image.mjs` を追加し、生成画像を `sections/<NNN>/graphic-recording.png` へ明示コピーして `TODO.md` を更新できるようにする
- [x] `skills/igapyon-mikuku-agent/references/graphic-recording/scripts/validate-run-dir.mjs` を追加し、`TODO.md` と各セクションの4ファイル構成を検証できるようにする
- [x] `skills/igapyon-mikuku-agent/references/graphic-recording/scripts/compose-section-image-prompts.mjs` を追加し、LLM が作成した `section-text.md` とみくく描画プロンプト本文を合成して `image-prompt.md` を作れるようにする

## miku Agent Skills 同梱名の igapyon- prefix 移行

- [x] `miku-indexgen-skills` は同梱時の正式 skill 名、`SKILL.md` frontmatter `name`、展開後ディレクトリを `igapyon-miku-indexgen` にする方針へ移行済み
- [x] `miku-text-bundle-skills` は `v1.0.1` で同梱時の正式 skill 名、`SKILL.md` frontmatter `name`、展開後ディレクトリを `igapyon-miku-text-bundle` にする方針へ移行済み
- [x] `miku-repo-bundle-skills` は `v0.5.0.1` で release archive に同梱する
  - 同梱先: `skills/igapyon-miku-repo-bundle/`
  - status: experimental
- [x] `miku-grep-skills` は `v0.10.1.1` で同梱時の正式 skill 名、`SKILL.md` frontmatter `name`、展開後ディレクトリを `igapyon-miku-grep` にする方針へ移行済み
  - status: experimental
  - 互換 trigger として `miku-grep` は維持する
  - `miku-text-file-ops-skills`への同梱先変更に伴い、release archiveの外部skill同梱対象からは除外する
- [x] `miku-readfile-skills` は`miku-text-file-ops-skills`への同梱先変更に伴い、release archiveの外部skill同梱対象から除外する
- [x] `miku-text-file-ops-skills` `v0.3.5` をrelease archiveに同梱する
  - 同梱先: `skills/miku-text-file-ops/`
- [x] `miku-text-file-ops-skills` `v0.4.2` で正式 skill 名と同梱先を `igapyon-` prefix 付きへ移行する
  - 正式 skill 名: `igapyon-miku-text-file-ops`
  - 同梱先: `skills/igapyon-miku-text-file-ops/`
  - 互換 trigger: `miku-text-file-ops`, `miku-text-file-ops-skills`
- [x] `miku-project-skills` `v0.12.4` を、正式 skill 名 `igapyon-miku-project` として release archive に同梱する
  - 同梱先: `skills/igapyon-miku-project/`
- [x] `miku-score-skills` `v0.6.1` を、正式 skill 名 `igapyon-miku-score` として release archive に同梱する
  - 同梱先: `skills/igapyon-miku-score/`

## miku-soft アーキテクチャ考察メモ

- [x] 再開時はまず `README.md` とこの `TODO.md` を読む
- [x] その後、`workplace/miku-soft/miku-soft-*` を読み込んでから作業を再開する
  - 2026-05-25 時点では `workplace/miku-soft/` は存在しないため、`skills/igapyon-miku-soft-developer/references/miku-soft-basic/` を参照元として作業継続
- [x] 現在の記事シリーズ用ネタ貯蔵庫は `skills/igapyon-qiita-writer/references/general/20260430-miku-soft-architecture-topic-bank.md`
- [x] 今回は記事完成ではなく、Qiita 記事化する前の論点出しとして進めている
- [x] 現在の主題は `miku-soft` のソフトウェアアーキテクチャ
- [x] 中心論点は、`Web App` は人間向け確認 surface、それ以外の `CLI` / `Java runtime` / `Agent Skills` / `MCP` は生成AI・Agent・Automation 向け surface という整理
- [x] `Single-file Web App` を最初の成果物に置くため、基軸言語は TypeScript / JavaScript になる、という言語選択の論点を追記済み
- [x] TypeScript で開発し、JavaScript にトランスパイルし、外部ネットワーク遮断でも動く Single-file Web App として配布する、という方針を追記済み
- [x] 外部ネットワーク遮断と説明可能性のため、外部ライブラリ依存は極力減らし、core 近傍は原則スクラッチ開発とする論点を追記済み
- [x] ただし複雑性・安全性・既存エコシステム接続・描画などの理由がある場合は OSS ライブラリ利用可、という例外方針も追記済み
- [x] `20260430-miku-soft-architecture-topic-bank.md` に、Web UI は人間向け確認 surface、CLI は agent / script / CI 向け実行 surface という対比を追記済み
- [x] `20260430-miku-soft-architecture-topic-bank.md` に、エントリポイントごとの読者を混ぜない整理と、CLI 内包型 Agent Skills の分担を追記済み
- [x] `20260430-miku-soft-architecture-topic-bank.md` に、Single-file Web App 起点でも Web UI 中心主義にしない、という記事化候補を追記済み
- [x] `20260430-miku-soft-architecture-topic-bank.md` に、projection / patch / validate / apply の artifact pipeline 論点を追記済み
- [x] `20260430-miku-soft-architecture-topic-bank.md` に、CLI help を AI-era runtime contract として扱う記事化候補を追記済み
- [x] `20260430-miku-soft-architecture-topic-bank.md` に、MCP server は protocol adapter であり、HTTP 化では transport / server operation policy が増えるという論点を追記済み
- [ ] 次回以降、記事としてまとめる場合は、現在の `20260430-miku-soft-architecture-topic-bank.md` を完成稿ではなく素材メモとして扱い、必要に応じて複数記事へ分割する
- [ ] `生成AI駆動開発における README / docs / TODO / workplace` は `skills/igapyon-qiita-writer/references/general/20260430-general-ai-dev-docs-workplace.md` として執筆開始済み
- [x] 再開時は `20260430-general-ai-dev-docs-workplace.md` の初稿を読み、Qiita 記事としての構成、見出し、説明粒度、画像追加の要否を確認する
  - 公開済み URL は記事内に記録済み: https://qiita.com/igapyon/items/e2002183dcdadf00ec59
- [ ] `20260430-miku-soft-architecture-topic-bank.md` 側では、同テーマを「執筆開始」として更新済み

### miku-soft 候補プロダクト案

- [x] miku-soft 利用範囲限定の Office / OOXML 共通基盤を検討する
  - 名称: `miku-ms-office-core`
  - GitHub repository: https://github.com/igapyon/miku-ms-office-core
  - 状態: リポジトリ作成済み、着手済み
  - 目的: 汎用 Office ライブラリではなく、Microsoft Office 系ファイルについて miku-soft で実際に利用している範囲だけを共通化する
  - 命名理由: `miku-office-core` より Microsoft Office 対象であることが明確で、`miku-msoffice-core` より単語境界が読みやすい
  - 対象候補:
    - `miku-docx2md`
    - `miku-xlsx2md`
    - `miku-md2docx`
    - `miku-md2xlsx`
    - `mikuproject`
    - 将来候補の `miku-pptx2md`
    - 将来候補の `miku-md2pptx`
  - 初期共通化候補:
    - ZIP / OOXML package の読み書き
    - ZIP entry timestamp normalization
    - ZIP entry ordering
    - ZIP compression policy
    - relationships 解決
    - content types / part path の扱い
    - XML helper
    - media 抽出・格納
    - diagnostics 共通形式
    - miku-soft 共通の path normalization / UTF-16 sort 方針
  - 初期非目標:
    - 汎用 OOXML 実装
    - Microsoft Office 互換の完全実装
    - DOCX / XLSX / PPTX / MS Project の意味解釈をすべて一つにまとめること
    - 各プロダクト固有の Markdown 変換方針や出力判断を共通基盤へ押し込むこと
  - 判断メモ:
    - 既存 miku-soft Office 系プロダクトは、基本的にプロジェクト内で Office ファイルの入出力を自前実装してきた
    - PPTX 系列を追加する前に、重複している低層処理だけを miku-soft 内部向けに整理する段階に来ている
    - 共通化対象は「miku-soft が使う範囲」に限定し、汎用ライブラリ化でスコープを広げない
  - 設計エッセンス:
    - `miku-ms-office-core` は Office 文書の意味を知っている汎用ライブラリではなく、miku-soft 各プロダクトが自分の意味解釈に集中するための共通配管とする
    - 共通化する線は、ZIP container、ZIP entry timestamp / ordering / compression、OPC package、relationships、content types、part path、media、XML helper、diagnostics まで
    - ZIP 内ファイルのタイムスタンプ制御は、DOCX / XLSX / PPTX の意味解釈ではなく、再現性ある Microsoft Office 系 package 生成のための低層方針として扱う
    - DOCX の文書解釈、XLSX の表・セル解釈、PPTX のスライド解釈、Markdown 変換判断、Markdown から Office への組み立て判断は各プロダクトの価値として残す
    - この線を超えると既存の汎用 Office / OOXML ライブラリに近づき、miku-soft の小ささ、説明可能性、用途限定性が崩れやすい
- [x] 「次はなに」と問われたら、次の miku-soft 候補として PPTX 系列を進める
  - 第一候補: `miku-pptx2md`
  - 第二候補: `miku-md2pptx`
  - 理由: `miku-docx2md` / `miku-xlsx2md` / `miku-md2docx` / `miku-md2xlsx` と自然につながる Office 文書変換系列であり、AI-friendly Markdown / JSON への橋渡しとして価値が分かりやすい
  - 進め方: まず `miku-pptx2md` の名前確認、姉妹リポジトリ調査、最小仕様の確定から始める
- [x] `miku-pptx2md` の実現性を検討する
  - 位置づけ: `miku-docx2md` / `miku-xlsx2md` の姉妹となる 10 main application
  - 目的: PowerPoint `.pptx` をローカルで読み、スライド構造を AI-friendly / script-friendly / human-reviewable な Markdown と JSON に抽出する
  - 入力: `.pptx`
  - 出力候補:
    - `output.md`: スライド単位の Markdown
    - `output.json`: スライド、テキスト、画像、ノート、diagnostics の構造化データ
    - `media/`: 画像を書き出す場合の抽出先
  - 初期 CLI 案: `miku-pptx2md input.pptx output.md [options]`
  - 初期スコープ:
    - スライドごとに `## Slide N: <title>` を生成する
    - タイトル、本文、箇条書き、テキストボックスを抽出する
    - speaker notes を抽出できる場合は `### Notes` として出力する
    - 画像は `![alt](media/...)` として参照する
    - 表は可能なら Markdown table にする
    - 未対応要素、読み飛ばし、欠落、変換ロスは diagnostics に出す
  - 初期非目標:
    - PowerPoint の完全な視覚レイアウト再現
    - SmartArt、グラフ、埋め込みオブジェクト、アニメーション、複雑な重なり順の完全変換
  - 判断メモ:
    - PPTX は ZIP + OOXML なので実装可能性は高い
    - 見た目再現ではなく意味構造の抽出に絞ると miku-soft の方針と合う
    - 正式決定前に GitHub 上の `miku-pptx2md` 名の現況確認が必要
- [x] `miku-md2pptx` の実現性を検討する
  - 位置づけ: `miku-md2docx` / `miku-md2xlsx` の姉妹となる 10 main application
  - 目的: Markdown から実用的な PowerPoint `.pptx` をローカル生成し、AI や人間が作ったアウトラインをプレゼン資料の初稿へ橋渡しする
  - 入力: Markdown
  - 出力候補:
    - `output.pptx`: 生成した PowerPoint ファイル
    - `output.json`: Markdown から解釈した slide model と diagnostics
  - 初期 CLI 案: `miku-md2pptx input.md output.pptx [options]`
  - 初期スコープ:
    - `---` または見出しレベルでスライドを分割する
    - slide title、箇条書き、本文、画像、speaker notes を基本要素として扱う
    - テーマ、ページ比率、フォント、余白などは少数の安全な既定値から始める
    - 変換不能な Markdown 要素や、収まりきらないテキストは diagnostics に出す
    - 生成前の slide model JSON を保存できるようにする
  - 初期非目標:
    - 任意の Markdown を美しい商用スライドへ自動デザインすること
    - PowerPoint の全レイアウト機能、アニメーション、複雑な図形、SmartArt、グラフの完全生成
    - 入力 Markdown の曖昧な意図を過剰に推測すること
  - 判断メモ:
    - `miku-pptx2md` より「出力仕様をどう絞るか」が重要
    - OOXML の PPTX 生成を完全自前にするのは初期版では重いため、PPTX 書き出しライブラリ採用を検討する余地がある
    - ただし Markdown 解析、slide model、diagnostics、AI-facing 出力は miku 側の責務として持つのがよい
    - `miku-pptx2md` と対になるが、同一リポジトリにまとめず別アプリとして考える方が miku-soft の命名と責務に合う
    - 正式決定前に GitHub 上の `miku-md2pptx` 名の現況確認が必要

## miku-indexgen-java / miku-indexgen-java-maven 分離反映

- [x] `skills/igapyon-qiita-writer/references/miku-indexgen/20260509-miku-indexgen-usage.md` の差分を確認する
- [x] Qiita の `[miku-indexgen] CLI / Maven plugin リファレンス` をローカル差分どおりに更新する
- [x] `skills/igapyon-qiita-writer/references/general/20260515-general-miku-soft-repository-map.md` の `miku-indexgen-java-maven` 反映を確認する
- [x] Qiita の miku-soft リポジトリマップ記事を更新するか判断し、必要なら反映する
- [x] `skills/igapyon-qiita-writer/references/miku-indexgen/20260428-miku-indexgen-intro.md` の Java CLI / Maven plugin 分離説明を確認する
- [x] Qiita の miku-indexgen 紹介記事を更新するか判断し、必要なら反映する
- [x] `../mikuku-articles/2026/04/20260428/20260428-miku-indexgen-intro.md` の Note 向け差分を確認する
- [x] Note 記事は Qiita 側から上書きせず、文体と長さを見ながら差分を手動反映する
- [x] `skills/igapyon-miku-soft-developer/references/miku-soft-basic/miku-soft-20-javaapp-design.md` の分離後設計説明を確認する
- [x] 公開記事の反映後、必要なら URL や掲載メモをローカル Markdown に追記する
- [x] 最後に `mvn generate-resources` または `mvn clean package` を再実行し、`index.json` の再生成状態を確認する

## char1 SVG 化メモ

- [x] `workplace/char1-transparent-v09.svg` の作成手順を記録する
  - 目的:
    - `workplace/char1.png` の中央キャラクターを SVG 化する
    - 手描きのノイズ、水彩ムラ、線の微細なガタつきは落とす
    - ただし、顔の輪郭、顎のカーブ、前髪、ツインテールなど「線として認識できる形」は勝手に描き直さず、元画像の線を忠実に追う
  - 失敗した方向:
    - `v01` から `v08` までは、SVG の `path` / `ellipse` で手描き風に再構成した
    - 線はきれいになったが、顎のカーブ、顔の縦横比、前髪、リボン、ツインテールの部品配置が別絵になった
    - 教訓: 「クリーンなベジェで描き直す」のではなく、「元画像の主線を抽出して滑らかにトレースする」必要がある
  - `v09` の基本方針:
    - 色面と主線を分けて処理する
    - 主線は `potrace` で元線ベースに SVG 化する
    - 色面は `autotrace` で少数色に簡略化する
    - 最後に、色面の上に `potrace` の主線を濃い茶色で重ねる
  - 貴重な到達ステップ:
    - `v09` で初めて「似たキャラクターを描き直す」方向から、「元画像で線として認識できるものを忠実に拾う」方向へ切り替わった
    - 特に顔の輪郭と顎のカーブは、手作業のベジェ再構成では印象が大きく変わるため、主線抽出と `potrace` に任せるのが有効だった
    - このステップは今後の同種作業でも再利用価値が高い
    - 判断基準:
      - ノイズ、水彩ムラ、線の微細なガタつきは捨てる
      - ただし、主線として読める曲線、輪郭、接続関係は勝手に再解釈しない
      - 「きれいな SVG に描き直す」より「元絵の線を整理して SVG 化する」を優先する
  - 入力:
    - 元画像: `workplace/char1.png`
  - 中間ファイル:
    - `workplace/char1-character-tight-guide.png`
      - 元画像から中央キャラクター部分を切り出し、`1091x665` にリサイズしたガイド
    - `workplace/char1-trace-tight-clean.png`
      - 左右端の矢印や上端の不要線を白でマスクした色面用入力
    - `workplace/char1-line-mask.pbm`
      - 暗い主線だけを抽出した白黒マスク
    - `workplace/char1-line-mask-preview.png`
      - 主線マスク確認用 PNG
    - `workplace/char1-line-potrace.svg`
      - `potrace` で主線を SVG パス化したもの
    - `workplace/char1-color-autotrace-tight.svg`
      - `autotrace` で色面を少数色 SVG 化したもの
  - 実行した主なコマンド:
    - キャラ部分の切り出し:
      - `magick workplace/char1.png -crop 500x285+380+500 +repage -resize 1091x665! -background white -flatten workplace/char1-character-tight-guide.png`
    - 色面用の不要要素マスク:
      - `magick workplace/char1-character-tight-guide.png -fill white -draw 'rectangle 0,0 60,665 rectangle 1028,0 1091,665 rectangle 0,0 1091,35' workplace/char1-trace-tight-clean.png`
    - 主線マスク生成:
      - `magick workplace/char1-character-tight-guide.png -fill white -draw 'rectangle 0,0 60,665 rectangle 1028,0 1091,665 rectangle 0,0 1091,35' -colorspace Gray -blur 0x0.6 -threshold 48% workplace/char1-line-mask.pbm`
    - 主線マスク確認 PNG:
      - `magick workplace/char1-line-mask.pbm workplace/char1-line-mask-preview.png`
    - 主線の SVG 化:
      - `potrace workplace/char1-line-mask.pbm --svg --output workplace/char1-line-potrace.svg --turdsize 18 --alphamax 0.8 --opttolerance 0.3`
    - 色面の SVG 化:
      - `autotrace workplace/char1-trace-tight-clean.png -output-file workplace/char1-color-autotrace-tight.svg -output-format svg -color-count 10 -despeckle-level 10 -corner-threshold 100`
  - 合成処理:
    - `workplace/char1-color-autotrace-tight.svg` から白背景パス `fill:#fcf6ed` の全面矩形を削除する
    - `workplace/char1-line-potrace.svg` の `<g>` を取り出す
    - 主線の `fill="#000000"` を `fill="#4b3327"` に置換する
    - 色面 SVG の末尾 `</svg>` の直前に、主線 `<g id="linework" ...>` を挿入する
    - 出力: `workplace/char1-transparent-v09.svg`
  - 確認:
    - `rsvg-convert -w 1091 -h 665 workplace/char1-transparent-v09.svg -o /tmp/char1-v09-rsvg.png`
    - `magick /tmp/char1-v09-rsvg.png -background white -flatten workplace/char1-transparent-v09-preview-white.png`
    - `magick workplace/char1-character-tight-guide.png workplace/char1-transparent-v09-preview-white.png +append workplace/char1-compare-guide-v09.png`
  - 現時点の評価:
    - `v09` は、顎のカーブや前髪などの主線が元画像ベースになり、`v01` から `v08` より方向性が良い
    - 色面、リボンの赤線、頬の塗りはまだ粗い
    - 次に改善するなら、`v09` の `potrace` 主線は維持し、色面だけを整理する
- [x] SVG 化では白黒主線マスクの人間レビューを工程に入れる
  - 判断:
    - SVG 化の品質を大きく左右するのは、色面より先に主線マスクである
    - `potrace` 後に違和感を直すより、`potrace` 前の白黒マスク段階で人間レビューを挟む方が効率がよい
    - 今後は、いきなり最終 SVG を作らず、まず白黒主線マスクをレビュー対象として出す
  - 標準工程案:
    - 元画像から対象部分を切り出す
    - 不要な文字、矢印、背景線を白でマスクする
    - 主線だけを白黒化する
    - 白黒マスク PNG を人間レビューする
    - 必要なら、切り出し範囲、マスク範囲、ぼかし、しきい値を調整する
    - OK が出た白黒マスクを `potrace` する
    - その後で色面を作る
    - 色面と主線を合成する
  - レビュー対象ファイル例:
    - `workplace/char1-line-mask-v10-preview.png`
  - 白黒マスクで確認する観点:
    - 頭頂部が切れていないか
    - 顔の輪郭と顎のカーブが元絵どおりか
    - 前髪の線が欠けていないか
    - リボンやツインテールの輪郭が潰れていないか
    - 文字、矢印、青い装飾線など不要な線が混ざっていないか
    - 頬や水彩ムラなど、主線ではないものを拾いすぎていないか
  - 命名案:
    - 次版からは `v11-line-mask-preview.png` のように、まず白黒レビュー用ファイルを作る
    - 人間レビューで OK が出た白黒マスクをもとに、対応する `v11.svg` を生成する
- [x] `workplace/char1-linework-inferred-face-v27.svg` を推定顔輪郭補助線の到達版として記録する
  - 目的:
    - 髪で隠れている顔の輪郭を、後続のセマンティック分割や色面整理で使える補助線として保持する
    - 元画像に見えている主線とは区別し、`inferred` / `construction` 扱いの別レイヤーにする
  - 到達版:
    - `workplace/char1-linework-inferred-face-v27.svg`
    - 確認用: `workplace/char1-linework-inferred-face-v27-preview.png`
  - 元になった判断:
    - `workplace/char1-linework-inferred-face-v26b.svg` に人間が追加した青い楕円ガイドが、位置情報としてよかった
    - `v26b` の青い塗り楕円をそのまま残すのではなく、`v11` の主線 SVG に dashed stroke の補助線として載せ直した
  - 座標変換:
    - `v26b` は Pixelmator Pro 由来で `viewBox="0 0 1454 886"`、主線座標が展開済み
    - `v11` は `viewBox="0 0 1091 665"` で、`potrace` の元主線を保持している
    - `v26b` の大楕円は `cx=736.5, cy=488, rx=398.5, ry=289` 相当
    - `v11` 座標では概ね `cx=552.5, cy=366.2, rx=299.0, ry=216.9` として扱った
  - 実装:
    - `v11` をコピーして `v27` を作成
    - `</svg>` 直前に `<g id="face-outline" data-step="inferred-face-outline">` を追加
    - `face-outline-inferred` は塗りなし、青系 dashed stroke、`opacity="0.9"` の補助線にした
    - SVG 要素としては楕円そのものではなく、4本の cubic Bezier による閉じた楕円近似パスにした
  - 教訓:
    - 見える線は `potrace` で元線を忠実に拾う
    - 見えない輪郭を補完する場合は、元線と混ぜず、必ず `inferred` の別レイヤーにする
    - 補助線は「描き直し」ではなく、後工程で意味を保持するための construction guide として扱う
    - 人間が示した楕円・ガイド線は、そのまま採用するのではなく、座標と意図を読み取り、レビューしやすい補助線へ変換する
