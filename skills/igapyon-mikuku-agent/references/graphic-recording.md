# みくく担当グラレコ生成参照

この文書は、`igapyon-mikuku-agent` を使って、技術記事から `みくく` が説明するグラフィックレコーディング（グラレコ）向け素材を作るときの入口です。

この文書をワークフローの起点にし、必要に応じて `references/graphic-recording/` 配下の個別プロンプトを順番に使います。

生成済みのグラレコ画像を `mikuku-articles` の公開記事ディレクトリへ反映する依頼では、生成ワークフローではなく [graphic-recording/publish-generated-images-to-article.md](graphic-recording/publish-generated-images-to-article.md) を読んでください。

この文書では、次のパス変数を使います。

- `{{SKILL_DIR}}`: 選択された `igapyon-mikuku-agent` の `SKILL.md` があるディレクトリ。処理開始時のカレントフォルダではなく、実際に読み込んだ Skill の場所から解決します。
- `{{MIKUKU_PROMPT_PATH}}`: 既定では `{{SKILL_DIR}}/assets/mikuku/mikuku-portrait-short-prompt.md`

`{{SKILL_DIR}}` はインストール先に応じた実パスへ展開してください。リポジトリ名やユーザーのホームディレクトリを仮定してはいけません。

## 基本方針

記事本文を直接貼り付けるのではなく、記事 Markdown ファイルのパスを入力として扱います。

入力された記事 Markdown は、グラレコ生成のための読み取り専用ソースです。
このワークフローでは、ユーザーが明示的に「元記事を編集してよい」「記事本文に画像を挿入してよい」と依頼した場合を除き、`{{ARTICLE_PATH}}` のファイルを変更してはいけません。
画像リンク、alt text、Note 貼り付け用スニペット、校正案、差し込み案が必要な場合も、元記事へ直接書き込まず、必ず `{{RUN_OUTPUT_DIR}}` 配下の別ファイルとして保存してください。

入力された記事パスをもとに、次の順序で処理します。

1. このワークフロー文書を現在のターンで読む
2. 記事 Markdown を読む
3. 実行単位の出力ディレクトリを作る
4. 画像用プロンプト以降を依頼された場合は、みくく描画プロンプトファイルを読む
5. 画像生成を依頼された場合は、ツールがテキストプロンプト入力に対応するか確認する
6. 実行状態ファイル `run-state.md` を作る
7. グラレコ制作用整理テキストを作る
8. 画像生成AI用プロンプトを作る
9. みくく描画プロンプト本文を含む画像生成AI用プロンプトで画像生成を実行する、または未実行理由を記録する
10. 生成物をカレントフォルダ配下の作業場所へ保存する

画像生成結果は、現在の画像生成ツール呼び出しが返した正確な画像パスを使って保存してください。
`$CODEX_HOME/generated_images` 全体を更新日時で並べて「最新の PNG」を選んではいけません。別ターンや別セクションの画像を取り違えるためです。
画像パスが返らずセッション JSONL から復元する場合は、画像生成の直前に現在の最終行番号を記録し、その行番号より後の `image_generation_end` イベントだけを候補にしてください。
行番号は画像生成後に測定してはいけません。

## 画像種別の既定

ユーザーが記事 Markdown に対して「グラレコ画像を作成してください」と依頼し、記事全体 1 枚、`##` 見出しごと、代表画像のみ、章ごとの画像のみなどの画像種別を明示していない場合は、既定で `whole-article` として扱ってください。

この既定では、記事全体の代表グラレコ画像を 1 枚だけ作成します。

`sections` は章ごとの画像だけを作るよう明示された場合に選びます。
`whole-article-then-sections` は記事全体の代表画像と章ごとの画像の両方を作るよう明示された場合にだけ選びます。
画像種別が曖昧な依頼を、セクション一括生成へ自動的に広げてはいけません。

ユーザーが「代表画像だけ」「記事全体 1 枚だけ」「章ごとだけ」「`##` 見出しごとだけ」など、作成する画像種別を明示した場合は、その指定を優先してください。

明示的な `whole-article-then-sections` で、記事内に対象となる `##` 見出しが存在しない場合、または対象候補が末尾補足セクションだけの場合は、記事全体の代表グラレコ画像だけを作成し、章ごとの画像を作らなかった理由を報告してください。
明示的な `sections` で対象セクションがない場合は、未指定の全体画像へ置き換えず、生成対象がないことを報告してください。

## 使用するプロンプト

記事全体を 1 枚のグラレコ画像にする場合は、次の 3 つのプロンプトを順番に使います。

- [graphic-recording/10-article-to-graphic-recording-text-prompt.md](graphic-recording/10-article-to-graphic-recording-text-prompt.md)
- [graphic-recording/20-graphic-recording-explainer-image-prompt.md](graphic-recording/20-graphic-recording-explainer-image-prompt.md)
- [graphic-recording/30-generate-graphic-recording-image-prompt.md](graphic-recording/30-generate-graphic-recording-image-prompt.md)
- [graphic-recording/style-contract.md](graphic-recording/style-contract.md)
- [graphic-recording/model-comparison.md](graphic-recording/model-comparison.md)

ユーザーが記事全体と章ごとの両方を明示した場合は、30番で全体画像を採用したあと、追加の全体画像バリエーション生成を続けず、次の 40番、50番、60番へ進んでください。

記事内の `##` 見出しごとに複数のグラレコ画像を作る場合は、次のプロンプトを順番に使います。

- [graphic-recording/40-article-section-graphic-recording-batch-prompt.md](graphic-recording/40-article-section-graphic-recording-batch-prompt.md)
- [graphic-recording/50-generate-section-graphic-recording-images-prompt.md](graphic-recording/50-generate-section-graphic-recording-images-prompt.md)
- [graphic-recording/60-inspect-section-graphic-recording-images-prompt.md](graphic-recording/60-inspect-section-graphic-recording-images-prompt.md)

`##` 見出しごとの複数枚で作る場合は、40番の開始時に全対象セクション分の `sections/<NNN>/` ディレクトリと `section-source.md` を一括作成してください。
`section-source.md` は、元記事を `##` 見出しごとに分割した読み取りコピーです。
1 セクションずつ、ディレクトリ作成から `image-prompt.md` 作成までをまとめて進める処理順にはしないでください。
全セクションの `section-source.md` がそろってから、各セクションの `section-text.md` と `image-prompt.md` を作成し、その後で50番の画像生成へ進みます。

`##` 見出しごとの画像生成対象は、記事本文の理解を助けるセクションに限ります。
次の末尾補足セクションは、原則として画像生成対象外にしてください。

- `## 関連する記事`
- `## 執筆担当`
- `## 想定読者`
- `## 使用ツール`
- `## 関連リンク`

これらは読者向けの導線、著者情報、公開管理、補足情報であり、本文理解のためのグラレコ説明画像は作りません。

## 入力

ユーザーから、対象記事の Markdown ファイルパスを受け取ります。

```text
{{ARTICLE_PATH}}
```

記事パスが不明な場合は、推測で処理を始めず、対象記事のパスを確認してください。

## 出力

生成物は、原則として処理開始時のカレントフォルダ配下の作業ディレクトリへ保存します。
入力記事や中間ファイルが別の Git リポジトリに属していても、そのリポジトリのルートを探して移動しないでください。

出力ディレクトリ:

```text
{{RUN_OUTPUT_DIR}}
```

`{{RUN_OUTPUT_DIR}}` が未指定の場合は、次の順序で保存先を決めてください。

1. 処理開始時のカレントフォルダを保存先ベースにする
2. カレントフォルダ直下の `workplace/` を候補にする
3. `workplace/` が存在しない場合は作成する
4. カレントフォルダが Git リポジトリ内の場合だけ、`workplace/` が Git 管理外として扱われることを確認する
5. カレントフォルダが Git リポジトリでない場合は、別の場所を探さず、その `workplace/` を使う
6. 以下の形式の実行ディレクトリを作る

```text
<処理開始時のカレントフォルダ>/workplace/<YYYYMMDDHHmmss>-graphic-recording/
```

主な生成物は次のとおりです。

- `graphic-recording-text.md`: グラレコ制作用整理テキスト
- `image-prompt.md`: 画像生成AI用プロンプト
- `prompt-audit.md`: 整理テキストと最終プロンプトの保持・矛盾監査
- `model-comparison.md`: 同一プロンプトで画像生成モデルを比較する採点シート
- `copy-generated-image.md`: 生成画像を作業ディレクトリへコピーするための記録と手順
- `graphic-recording.png`: グラレコ説明画像
- `whole-article-source.json`: 生成前の記事識別情報と本文ハッシュ
- `whole-article-checked.json`: 内容検品後の採用画像ハッシュと生成元の対応

`##` 見出しごとの複数枚で作る場合の主な生成物は次のとおりです。

- `TODO.md`: セクション別画像生成の進行状況
- `sections/<NNN>/section-source.md`: 元記事から切り出したセクション本文。40番の初期化時に全セクション分を一括作成します。
- `sections/<NNN>/section-text.md`: セクション別グラレコ制作用整理テキスト
- `sections/<NNN>/image-prompt.md`: セクション別画像生成AI用プロンプト
- `sections/<NNN>/graphic-recording.png`: 50番で生成、保存するセクション別画像

記事へ反映する場合は、生成画像を `export-images/` に集約する必要はありません。記事全体画像は実行ディレクトリ直下、セクション画像は `sections/<NNN>/graphic-recording.png` に保存し、内容確認後に [graphic-recording/publish-generated-images-to-article.md](graphic-recording/publish-generated-images-to-article.md) の `apply-generated-images-to-article.mjs` で配置計画を作成してください。

保存先は原則として同じ `{{RUN_OUTPUT_DIR}}` 配下に揃えます。`workplace/` を使う場合、Git 管理外確認はカレントフォルダが Git リポジトリ内の場合だけ必要です。

カレントフォルダが Git リポジトリ内で、`workplace/` が Git 管理外であることを確認できない場合は、勝手に別の場所へ保存せず、本文出力にフォールバックします。
カレントフォルダが Git リポジトリでない場合は、Git 管理外確認を要求せず、カレントフォルダ直下の `workplace/` を作成して使います。

## 記事全体画像のバリエーション上限

記事全体 1 枚のグラレコ画像は、`whole-article` では最終成果物、明示的な `whole-article-then-sections` では章ごと画像生成へ進む前の代表画像フェーズとして扱います。

既定の候補数は 1 枚です。ユーザーが追加候補またはバリエーションを明示的に求めた場合だけ増やし、合計 3 枚を上限にしてください。
候補を生成したら、その時点で最も適した 1 枚を代表画像として採用します。`whole-article` ではそこで完了し、明示的な `whole-article-then-sections` の場合だけ `##` 見出しごとのセクション画像生成へ進んでください。

同一性崩れ、重大な破綻、保存失敗などで候補として使えない画像は失敗として記録してよいですが、その場合も無制限に再生成せず、初回を含む最大 3 回で一度停止し、未解決点を報告してください。

## 実行ゲート

依頼された成果物の段階まで進めます。必要条件は次のように分けます。

| 段階 | 必要な入力・確認 | 不足時 |
| --- | --- | --- |
| 整理テキスト | この workflow、対象記事、10番（セクションなら40番）、mode、出力先または本文出力の選択 | 読める記事を基にする。対象記事が不明なら確認する |
| 画像用プロンプト | 整理テキスト、20番、style-contract、みくく描画プロンプト本文 | 整理テキストまでを成果とし、不足を報告する |
| 画像生成 | 最終プロンプト、30番（セクションなら50番）、該当する監査、利用できる画像生成ツール | テキスト成果を保存・提示し、画像を未生成として報告する |

整理テキストだけの依頼では、描画プロンプトや画像ツールを調べません。
画像用プロンプトだけの依頼では画像ツールの利用可否を条件にしません。
`text-prompt-generation` は「画像ツールがテキスト入力を受け取れるか」を表し、
エージェント自身によるテキスト作成能力とは分けます。未使用の段階は `not-needed` と記録します。

保存時は `{{RUN_OUTPUT_DIR}}` をカレントフォルダ配下に決め、Git 内なら管理外を確認します。
保存できない場合は本文出力に切り替えます。保存できる場合は整理テキスト作成前に
[状態テンプレート](../templates/graphic-recording-run-state.md) を `run-state.md` へ複製し、
実際に読んだ資料と必要な段階だけを記録します。未読を既読にはしません。
各段階の完了時に `current-status` と関連項目を更新します。本文出力時は同等の短い状態メモを示します。

記事全体画像を生成する場合は、整理テキスト作成前に生成元を固定します。
この記録は生成後に現在の記事から作り直してはいけません。
テキストだけの依頼から後日画像生成へ進む場合、生成元記録がなければ、
新しい実行で記録を作り、現在の記事から整理テキストと画像用プロンプトを作成します。
以前のテキストを現在の記事の生成結果として無条件に引き継ぎません。

```bash
node "{{SKILL_DIR}}/references/graphic-recording/scripts/record-whole-article.mjs" \
  --run-dir "{{RUN_OUTPUT_DIR}}" --article "{{ARTICLE_PATH}}" --stage source
```

保存しない場合は生成元の本文と識別情報を本文メモに残します。その画像を後日
自動反映することはできません。自動反映には、生成前の source 記録を持つ実行を使います。

## みくく描画プロンプト

グラレコ説明画像のキャラクター描画には、次のテキストプロンプトを使います。

- `{{SKILL_DIR}}/assets/mikuku/mikuku-portrait-short-prompt.md`

このファイルを `{{MIKUKU_PROMPT_PATH}}` として扱います。

画像生成AI用プロンプトを作るときは、このファイルの本文を読み、最終プロンプトへそのまま、または意味を保ったまま埋め込んでください。パスだけを書いて済ませないでください。

## みくく同一性の維持

グラレコ画像では、`{{MIKUKU_PROMPT_PATH}}` の本文を、同一キャラクター `Mikuku` / `みくく` の正本描画プロンプトとして扱ってください。

新しい画像を生成するときも、キャラクターを再設計しないでください。変更してよいのは、場面、ポーズ、表情、構図、説明している内容だけです。

グラレコ描画では、記事内容や説明対象の配置に合わせて、生成前に顔の向きや視線方向を変更してよいです。たとえば、右側に配置したみくくが左側の図解を見る、中央の見出しを見上げる、吹き出し側へ視線を向ける、などは許容します。ただし、顔の輪郭、目の描き方、髪型、髪色、ツインテール、髪留めの印象は維持してください。

維持する要素:

- 顔の輪郭
- 髪型
- 髪色
- ツインテールと髪留めの印象
- 目の描き方
- 全体の性格印象
- 日本のアニメ調技術解説イラストの雰囲気
- やわらかく明るい光
- Note.com や技術記事に合う清潔なビジュアルブランド

画像生成AI用プロンプトには、`{{MIKUKU_PROMPT_PATH}}` の本文に加えて、`same character`, `do not redesign`, `preserve character identity`, `canonical character prompt` に相当する指示を含めてください。

髪留め、髪型、顔つきなどの細部が変わった場合は、同一性が崩れた生成として扱い、正式なグラレコ成果物ではなく再生成候補または下書きとして扱ってください。

## 手指表現の品質基準

グラレコ画像では、手指は原則として描写対象外にします。肩から上の構図や、両腕を下げて手元が画面外になる配置を優先します。手を組む、胸に添える、顎に触れる、指で示すなど、説明に不要なジェスチャーを追加しないでください。不要な持ち物も加えません。

ただし、説明やユーザーが求める表現に手指の描写がどうしても必要な場合は、それを妨げず、必要な範囲だけ描いてください。必要性は制作上の判断として扱い、整理テキストの `変更（deviation）` と最終プロンプトの `Deviation Record` に理由を短く記録します。その場合は画面外に隠す指定を外し、必要な描写を優先します。共通の基準は [graphic-recording/style-contract.md](graphic-recording/style-contract.md) に従います。

検品では、まず不要な手指が画面内に出ていないか確認します。形が自然でも、理由のない手指の表示は画面外に収める修正候補にしてください。例外として手指を描いた画像は、持ち物の有無にかかわらず形と本数を検品します。

次は問題として扱いません。

- 指がペン、マーカー、持ち物に隠れている
- 握り手のため一部の指が見えない
- 指が手の奥側、ペンの裏側、髪、袖、持ち物に隠れている
- 構図上、見えている指だけでは5本未満に見えるが、隠れている指として自然に説明できる

次はエラーとして扱います。

- 見えている指を数えると6本以上ある
- 親指とは別に余分な指が明確に描かれている
- 握りやペンの裏側では説明できない位置に余分な指がある
- 片手が複数の手に分裂して見える

エラーの場合は、公開用成果物として採用せず、旧画像を rejected backup として残し、再生成してください。

## 描画プロンプト本文の扱い

画像生成時は、`{{MIKUKU_PROMPT_PATH}}` のパスだけでなく、そのファイル本文を画像生成AI用プロンプトへ埋め込んでください。

次の場合は、描画プロンプト本文を使えていると扱えます。

- `{{MIKUKU_PROMPT_PATH}}` の本文を読んだ
- 画像生成AI用プロンプトに、みくく描画プロンプト本文または意味を保った短縮本文を含めた
- 画像生成ツールへ、その統合済みテキストプロンプトを渡せる

次の場合は、描画プロンプト本文を使えていると扱わないでください。

- `{{MIKUKU_PROMPT_PATH}}` のパスだけを書いた
- 以前の会話や別実行で使った描画プロンプトが暗黙に引き継がれることを期待した
- みくく描画プロンプト本文を読まず、一般的な「アニメ少女」説明だけで生成した

みくく描画プロンプト本文を読めない場合は、通常の画像生成を実行せず、画像生成AI用プロンプトのパス、みくく描画プロンプトのパス、推奨する画像出力パス、未実行理由を報告してください。

## 実施手順

### 0. ワークフローを読む

この作業を開始するたびに、まずこの `graphic-recording.md` を現在のターンで読み込んでください。

過去の会話で読んだ記憶だけで処理を始めないでください。

記事全体 1 枚で作る場合は、少なくとも次を読む必要があります。

- [graphic-recording/10-article-to-graphic-recording-text-prompt.md](graphic-recording/10-article-to-graphic-recording-text-prompt.md)
- [graphic-recording/20-graphic-recording-explainer-image-prompt.md](graphic-recording/20-graphic-recording-explainer-image-prompt.md)
- [graphic-recording/30-generate-graphic-recording-image-prompt.md](graphic-recording/30-generate-graphic-recording-image-prompt.md)

`##` 見出しごとの複数枚で作る場合は、少なくとも次を読む必要があります。

- [graphic-recording/40-article-section-graphic-recording-batch-prompt.md](graphic-recording/40-article-section-graphic-recording-batch-prompt.md)
- [graphic-recording/50-generate-section-graphic-recording-images-prompt.md](graphic-recording/50-generate-section-graphic-recording-images-prompt.md)
- [graphic-recording/60-inspect-section-graphic-recording-images-prompt.md](graphic-recording/60-inspect-section-graphic-recording-images-prompt.md)

画像種別の指定がない場合は、既定の `whole-article` として記事全体用の 10番、20番、30番だけを読んでください。
ユーザーが記事全体と章ごとの両方を明示した `whole-article-then-sections` の場合だけ、10番から60番までをすべて読んでください。

### 1. 記事を読む

まず、指定された記事パスの Markdown ファイルを読み込んでください。

読み込んだ記事内容を、この後の手順で扱う「記事本文」とします。
記事本文は読み取り専用入力として扱い、このワークフロー中に上書き、追記、画像リンク挿入、整形、校正を行ってはいけません。
元記事へ反映したい提案がある場合は、`{{RUN_OUTPUT_DIR}}` 配下に提案ファイルを作り、ユーザーの明示的な許可を待ってください。

記事パス:

```text
{{ARTICLE_PATH}}
```

### 2. 実行単位の出力ディレクトリを作る

上記の「出力」ルールに従い、`{{RUN_OUTPUT_DIR}}` を決めてください。

`{{RUN_OUTPUT_DIR}}` が未指定の場合は、処理開始時のカレントフォルダ直下に `workplace/` を作成し、現在日時を使って次の形式のディレクトリを作成します。
カレントフォルダが Git リポジトリ内の場合だけ、`workplace/` が Git 管理外であることを確認してください。
カレントフォルダが Git リポジトリでない場合は、別の場所を探しに行かず、この `workplace/` を使ってください。

```text
workplace/<YYYYMMDDHHmmss>-graphic-recording/
```

以降の生成物は、原則としてこのディレクトリに保存してください。

`{{RUN_OUTPUT_DIR}}` を作成したら、「実行ゲート」に従い、依頼された段階に必要な入力を確認し、`run-state.md` を作成してください。

### 3. 画像用プロンプト以降の場合、みくく描画プロンプトを読む

上記の「みくく描画プロンプト」のパスを `{{MIKUKU_PROMPT_PATH}}` として扱ってください。

`{{MIKUKU_PROMPT_PATH}}` が実在することを確認し、本文を読み込んでください。

### 4. 画像生成を行う場合、画像生成ツール仕様を確認する

画像生成ツールが、統合済みのテキストプロンプトを受け取れるか確認してください。

確認結果は `run-state.md` の `image-tool` と `text-prompt-generation` に記録します。

みくく描画プロンプト本文を読めない場合でも、グラレコ制作用整理テキストは作成してよいです。ただし、画像生成AI用プロンプトと画像生成へは進まず、未実行理由を記録してください。

### 5. 実行状態を確認する

「実行ゲート」の該当段階に必要な入力だけを確認します。整理テキストでは
`workflow-read`、`article-read`、mode、個別プロンプト、出力先を確認します。
描画プロンプトと画像ツールは、それぞれが必要になる段階で確認し、
不足があっても完了済みのテキスト成果は返します。

### 6. グラレコ制作用テキストを作る

記事全体 1 枚で作る場合は、この手順 6 から手順 9 までを実行します。
`##` 見出しごとの複数枚で作る場合は、この手順 6 から手順 9 ではなく、次の「6A. セクション別素材を一括初期化する」へ進んでください。

まず、[graphic-recording/10-article-to-graphic-recording-text-prompt.md](graphic-recording/10-article-to-graphic-recording-text-prompt.md) の方針に従って、記事本文をグラレコ制作用の整理テキストへ変換してください。

生成した整理テキストは、次のパスへ Markdown ファイルとして保存してください。

```text
{{RUN_OUTPUT_DIR}}/graphic-recording-text.md
```

重視する観点:

- 流れ
- 構造
- 対比
- 役割分担
- 入力、処理、出力
- レイヤー構造
- 分類軸
- 育つ構造
- 循環する構造

出力は、短文・箇条書き・見出し中心の Markdown にしてください。

保存したファイルのパスを、次の手順の `{{GRAPHIC_RECORDING_TEXT_PATH}}` として扱ってください。

### 7. 画像生成用プロンプトを作る

次に、手順 6 で保存したグラレコ制作用テキストのファイルパスと、手順 3 で選んだみくく描画プロンプトのファイルパスを入力として、[graphic-recording/20-graphic-recording-explainer-image-prompt.md](graphic-recording/20-graphic-recording-explainer-image-prompt.md) の方針に従い、画像生成AIへ渡すための最終プロンプトを作成してください。

作成した画像生成AI用プロンプトは、次のパスへ Markdown ファイルとして保存してください。

```text
{{RUN_OUTPUT_DIR}}/image-prompt.md
```

保存したファイルのパスを、次の手順の `{{IMAGE_PROMPT_PATH}}` として扱ってください。

最終プロンプトには、以下を含めてください。

- みくくが説明している構図
- みくく描画プロンプト本文
- 横長ポスター構図
- 手描きグラレコ風
- ホワイトボード解説風
- 図解、矢印、囲み、アイコン
- 吹き出し
- 技術記事の主要概念
- 対比や循環構造
- 避けたい表現

### 8. 生成前プロンプトを監査する

画像生成へ進む前に、10番で作った整理テキストと20番で作った最終プロンプトの対応を監査してください。
監査は、重要語句や吹き出しの欠落、共通スタイルの不足、手指を画面外に置く指定または例外理由の欠落、みくくの極端な縮小、吹き出しを外す指示などを確認します。

保存して自動反映する場合は生成前に次のスクリプトを使います。新しい状態テンプレートで開始した実行では、表紙の検品記録時と配置時に監査結果と現在の整理テキスト・プロンプトのハッシュを照合します。監査前に生成した候補は採用せず、監査を通した入力から生成してください。

```bash
node "{{SKILL_DIR}}/references/graphic-recording/scripts/audit-graphic-recording-prompt.mjs" \
  --run-dir "{{RUN_OUTPUT_DIR}}"
```

`prompt-audit.md` を `{{RUN_OUTPUT_DIR}}` に保存し、`run-state.md` の `prompt-audit-path`、
`prompt-audit-status`、`prompt-sha256`、`prompt-audit-omissions` を更新してください。
`fail` の場合は画像生成へ進まず、20番の最終プロンプトを修正してから再監査します。
`pass-with-warnings` の場合は、未出現キーワードや明示した deviation を確認し、妥当性を記録してから進めます。

Sol/Lunaなど画像生成モデルを比較する場合は、[graphic-recording/model-comparison.md](graphic-recording/model-comparison.md) を使います。
同じ記事・同じ `image-prompt.md` を使う比較を先に行い、プロンプトが異なる過去画像については、プロンプト差と画像モデル差を分けて記録してください。

### 9. 画像生成を実行する

次に、手順 7 で保存した画像生成AI用プロンプトのファイルパスと、手順 3 で選んだみくく描画プロンプトのファイルパスを入力として、[graphic-recording/30-generate-graphic-recording-image-prompt.md](graphic-recording/30-generate-graphic-recording-image-prompt.md) の方針に従い、グラレコ説明画像を生成してください。

画像生成ツールが利用可能で、かつ統合済みのテキストプロンプトを渡せる環境では、画像生成AI用プロンプト本文を渡して画像生成まで実行します。

生成した画像は、次のパスへ画像ファイルとして保存してください。

```text
{{RUN_OUTPUT_DIR}}/graphic-recording.png
```

画像生成ツールが使えない環境、または画像生成ツールがテキストプロンプトを受け取れない環境では、画像生成は実行せず、画像生成AI用プロンプトのパス、みくく描画プロンプトのパス、推奨する画像出力パス、未実行理由を報告してください。

### 6A. セクション別素材を一括初期化する

整理テキストだけなら共通画像の指定は不要です。画像用プロンプトの作成前に、同じ実行の `run-state.md` の `h2-character-reference` に参照画像のパス、`h2-outfit` に衣装の形・色・装飾を各1行で記入します。旧形式から再開して新規生成するときも両欄を補います。40番の合成 CLI は両欄を各プロンプトに埋め込みます。

`##` 見出しごとの複数枚が明示された場合、または明示的な `whole-article-then-sections` で記事全体の代表画像を採用した場合は、[graphic-recording/40-article-section-graphic-recording-batch-prompt.md](graphic-recording/40-article-section-graphic-recording-batch-prompt.md) を使います。

40番では、最初に次を全対象セクション分まとめて完了してください。

1. `##` 見出しを抽出する
2. `{{RUN_OUTPUT_DIR}}/sections/` を作成する
3. 各セクションの `sections/<NNN>/` を作成する
4. 各セクションの `section-source.md` を保存する
5. `TODO.md` に全対象セクションを `image-pending` として並べる

可能であれば、初期化フェーズでは次のスクリプトを使ってください。

```bash
node "{{SKILL_DIR}}/references/graphic-recording/scripts/split-article-sections.mjs" --article "{{ARTICLE_PATH}}" --out "{{RUN_OUTPUT_DIR}}" --mikuku-prompt "{{MIKUKU_PROMPT_PATH}}"
```

このスクリプトは、元記事を変更せず、全対象セクション分の `sections/<NNN>/section-source.md` と `TODO.md` を一括作成します。

この一括初期化が完了するまでは、`section-text.md`、`image-prompt.md`、画像生成へ進まないでください。
初期化完了後、既に作成済みの `section-source.md` を入力として、各セクションの `section-text.md` を作成します。
`section-text.md` 作成後の `image-prompt.md` 合成では、可能であれば次のスクリプトを使ってください。

```bash
node "{{SKILL_DIR}}/references/graphic-recording/scripts/compose-section-image-prompts.mjs" --run-dir "{{RUN_OUTPUT_DIR}}" --mikuku-prompt "{{MIKUKU_PROMPT_PATH}}"
```

### 7A. セクション別画像を生成する

生成のたびに保存済みプロンプトと両欄を照合し、同じ参照画像を画像ツールに渡します。参照を渡せない場合は制約を報告します。最初の1枚で画風、顔、衣装を確認してから後続へ進みます。共通条件を変えた場合は既存画像も再確認します。

全対象セクションの `section-source.md`、処理対象セクションの `section-text.md`、`image-prompt.md` がそろったら、[graphic-recording/50-generate-section-graphic-recording-images-prompt.md](graphic-recording/50-generate-section-graphic-recording-images-prompt.md) を使って画像生成へ進みます。

50番では、セクションディレクトリや `section-source.md` を新規作成しないでください。
不足がある場合は50番で補完せず、40番へ戻って初期化または素材作成を完了してください。

画像生成後のコピーと `TODO.md` 更新では、現在の画像生成ツール呼び出しが返した正確なパスを `--src` に渡し、次のスクリプトを使ってください。
生成画像ディレクトリ全体から最新ファイルを探索して `--src` に渡してはいけません。
このスクリプトは、コピー前にファイルが 0 バイトでなく PNG シグネチャを持つことを自動検証し、検証とコピーの両方に成功した場合だけ `TODO.md` を更新します。

```bash
node "{{SKILL_DIR}}/references/graphic-recording/scripts/copy-section-image.mjs" --run-dir "{{RUN_OUTPUT_DIR}}" --section "<NNN>" --src "<GENERATED_IMAGE_PATH>"
```

画像生成ツールから今回の生成画像パスが返らず、Codex セッション JSONL の `image_generation_end.payload.result` から復元する場合は、画像生成直前にセッション JSONL の最終行番号を記録してください。
復元専用スクリプトには、その生成前行番号を必須の `--after-line` として渡します。このスクリプトは指定行より後のイベントだけを検索し、画像ファイルの復元だけを行います。

画像生成前の行番号記録例:

```bash
SESSION_AFTER_LINE=$(awk 'END { print NR }' "$SESSION_JSONL")
# この行番号を記録した直後に、現在のセクション用 imagegen を 1 回実行する
```

復元と保存の例:

```bash
node "{{SKILL_DIR}}/references/graphic-recording/scripts/restore-generated-image-from-session.mjs" \
  --session-jsonl "$SESSION_JSONL" \
  --after-line "$SESSION_AFTER_LINE" \
  --out "{{RUN_OUTPUT_DIR}}/sections/<NNN>/generated-from-session.png"

node "{{SKILL_DIR}}/references/graphic-recording/scripts/copy-section-image.mjs" \
  --run-dir "{{RUN_OUTPUT_DIR}}" \
  --section "<NNN>" \
  --src "{{RUN_OUTPUT_DIR}}/sections/<NNN>/generated-from-session.png"
```

復元結果も `copy-section-image.mjs` の自動検証を通してください。検証に成功した場合だけ同スクリプトが対象セクションの `TODO.md` を `image-generated` に更新します。

作業ディレクトリの状態確認では、必要に応じて次のスクリプトを使ってください。

```bash
node "{{SKILL_DIR}}/references/graphic-recording/scripts/validate-run-dir.mjs" --run-dir "{{RUN_OUTPUT_DIR}}"
```

### 8A. セクション別画像を検品する

検品・記事反映時は [60番の検品手順](graphic-recording/60-inspect-section-graphic-recording-images-prompt.md) に従います。複数の H2 画像は横に並べ、共通の参照と衣装、目の形、グラレコ調を照合し、各画像の結果を検品レポートに残します。差し替えた画像は再検品してから `image-checked` にします。

「画像を入れて」と頼まれたら、検品後に [記事への反映手順](graphic-recording/publish-generated-images-to-article.md) へ進みます。検品だけの依頼は結果の記録と報告で終えます。

## 最終報告

処理後、保存したファイルのパスを短く報告してください。

- グラレコ制作用整理テキスト
- 選択したみくく描画プロンプト
- 画像生成AI用プロンプト
- グラレコ説明画像、または画像生成ツールへ渡すための入力情報
- 実行単位の出力ディレクトリ

カレントフォルダが Git リポジトリ内で Git 管理外の保存先を確認できない場合は、ファイル保存せず本文を出力してください。
カレントフォルダが Git リポジトリでない場合は、カレントフォルダ直下の `workplace/` を作成して保存してください。

## 注意点

- グラレコ生成は、記事執筆そのものとは別の後工程として扱います。
- 記事の文体調整が必要な場合は、先に [article-writing.md](article-writing.md) を参照します。
- グラレコ向け整理では、要約だけでなく、構造、対比、役割分担、流れ、循環を抽出します。
- 画像生成AI用プロンプトでは、みくく描画プロンプトパスを描画プロンプトとして明示します。
