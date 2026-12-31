# みくく記事グラレコ画像の草稿・公開記事への反映手順

対象は `mikuku-articles` の草稿または公開記事です。以下の公開記事用の配置例は草稿でも記事のディレクトリを基準に読み替えます。

対象は、生成済みの `workplace/<YYYYMMDDHHmmss>-graphic-recording/` 配下にある画像と生成元テキストを、記事側の次の構造へ整理する作業です。生成結果の実行ディレクトリから記事へ画像を反映する場合は、同梱の `apply-generated-images-to-article.mjs` を使い、まず配置計画を dry-run で確認してください。

```text
YYYY/MM/YYYYMMDD/
  YYYYMMDD-article-slug.md
  images/
    000.png
    001.png
    ...
    src/
      graphic-recording-text.md
      image-prompt.md
      sections/
        001/
          image-prompt.md
          section-text.md
        ...
```

## 前提

- 草稿は正本の現在位置で扱います。公開日が未確定なら日付と公開日ディレクトリの作成を保留します。複数の草稿が同じ画像パスを使う場合は既存画像への上書きを避けます。
- 公開済み記事は公開日ディレクトリ、`YYYYMMDD-...md`、`release_date: YYYY-MM-DD` を確認します。
- 新しい H2 制作では [検品手順](60-inspect-section-graphic-recording-images-prompt.md) の `review.sha256` が必要です。旧形式で検品対象が不明な場合も再検品します。
- グラレコ生成結果は `workplace/<RUN_ID>-graphic-recording/` 配下にある
- 記事全体画像は実行ディレクトリ直下の `graphic-recording.png`、セクション画像は `sections/<NNN>/graphic-recording.png` にある（存在する種類だけを反映する）
- セクション画像を記事へ反映する場合、対応する `TODO.md` の状態が `image-checked` である
- 記事全体画像を記事へ反映する場合、生成前の `whole-article-source.json` と、目視検品後の `whole-article-checked.json` があり、現在の記事と採用画像に一致する

## 基本方針

生成作業ディレクトリ側の記録と、公開記事側の完成形は別物として扱います。

`HANDOFF.md` や `article-image-placement-plan.md` に「元記事へ挿入済み」と書かれていても、実際のリポジトリの記事 Markdown を必ず確認してください。

記事本文や画像配置を変更してよいか曖昧な場合は、推測で反映せず、ユーザーに対象記事と反映範囲を確認してください。

`mikuku-articles` で新規代表画像を最初のH1より前へ配置するときは、
dry-run と反映の両方で `--cover-before-h1` を指定します。配置済みの代表画像は
管理記録が示す位置を維持します。H2画像の追加には `--mode sections` を使います。

## 画像コピー規則

記事で参照する画像は、記事ディレクトリ直下の `images/` に置きます。

画像ファイル名は説明付きではなく、数字のみの連番にします。

```text
images/000.png
images/001.png
images/002.png
...
```

対応は次の通りです。

- `000.png`: 記事全体の代表画像
- `001.png`: `## はじめに` の画像
- `002.png` 以降: `## はじめに` の後に続く本文セクション画像

`## はじめに` が存在しない記事では、最初の本文 `##` セクションを `001.png` とします。

補足セクションは採番対象外です。生成作業側に説明付きの候補ファイル名があっても、記事側では `images/000.png` などの対応表で決めた相対パスだけを使います。

## 記事への画像リンク挿入規則

記事本文には、実際に採用して内容確認を終えた画像だけを、対応する見出しの直後へ画像リンクとして挿入します。生成結果に画像がないセクション、`image-generated` のままのセクション、採用されていない候補は、リンクを作らず本文をそのままにします。

`mikuku-articles` の新規代表画像は、front matter の後、最初の H1 の前に置きます。
配置ヘルパーでは dry-run と反映の両方に `--cover-before-h1` を指定してください。
管理記録がある代表画像を更新するときは、その記録の位置を保ちます。セクション画像は
対応する `##` 見出しの直後に置きます。

例:

```markdown
---
title: 記事タイトル
---

![記事全体の説明画像](images/000.png)

# 記事タイトル

## はじめに

![はじめに](images/001.png)
```

各セクション画像は、対応する `##` 見出し直後に置きます。

例:

```markdown
## まずは大きく7つに分ける

![まずは大きく7つに分ける](images/002.png)
```

補足セクションには原則として画像を入れません。既存のフッター画像や記事固有の画像は、生成画像の検証対象・削除対象に含めず、そのまま保持します。

画像を入れない代表例:

- `## 執筆担当`
- `## 想定読者`
- `## 使用ツール`
- `## 参考`
- `## 関連する記事`
- `## 関連リンク`

## alt text 方針

alt text は長くしすぎません。

基本は見出し名、または見出しを少し説明した短い文にします。

よい例:

```markdown
![モデル名は、見えるものと見えないものがある](images/003.png)
```

長い説明文を alt text に詰め込みすぎないでください。

## 自動配置ヘルパー

次のコマンドは既定で dry-run し、`article-image-placement-plan.md` だけを作成します。記事と生成結果の対応、既存画像の扱い、`image-checked` 状態を確認してから `--apply` を付けてください。

```bash
node "{{SKILL_DIR}}/references/graphic-recording/scripts/apply-generated-images-to-article.mjs" \
  --run-dir "{{RUN_OUTPUT_DIR}}" \
  --article "{{ARTICLE_PATH}}" \
  --mode whole-article-then-sections \
  --cover-before-h1
```

利用できるモードは `whole-article`、`sections`、`whole-article-then-sections`（または `both`）です。特定セクションだけを反映する場合は `--section 002` のように指定してください。このヘルパーが配置した画像を置き換える場合だけ `--overwrite` を追加します。`--apply` なしでは元記事も画像ファイルも変更しません。

ヘルパーは、生成時点の `section-source.md` と現在の記事のセクション本文を照合します。本文変更で一致しない場合は自動反映せず、新しい実行ディレクトリで再生成してください。見出しを並べ替えても本文が一致すれば照合できますが、既存の配置記録と衝突する場合は停止します。

### 生成元と既存画像の保護

記事全体画像は記事の実パスと本文 SHA-256、検品した画像の SHA-256 を照合します。
生成前に `record-whole-article.mjs --stage source`、保存画像の目視検品後に
`--stage checked` を実行します。詳細は [生成手順](30-generate-graphic-recording-image-prompt.md) を参照します。
従来の Markdown の `image-checked` 表記だけでは、自動反映しません。
古い実行に生成元記録がない場合は、現在の記事に結び付け直さず新しい実行で再生成します。

配置済み画像は記事の隣の `<記事ファイル名>.graphic-recording.json` に記録します。
記事と画像を移動する場合は、この記録も一緒に保持します。生成画像リンクとして
ヘルパーが挿入したブロックだけを本文比較から除外し、再実行でも同じ生成元と照合します。
セクション分割もこの記録を使い、配置済み画像リンクを生成元本文に混ぜません。

見出し直後にあっても、記録のない画像は既存の構成図・スクリーンショットとして保持します。
既定の `images/NNN.png` が記録のない画像や外部編集済み画像と衝突したら、dry-run の時点で停止します。
`--overwrite` でもこの保護は解除しません。既存画像を上書きせず、配置先を整理してから再実行します。
管理されたリンク自体を変更・複製した場合も、自動で所有記録を作り直さず不一致を報告します。

## images/src のコピー規則

`images/src/` は、生成元を確認するための最小限のテキストだけを置きます。

直下に置くファイル:

```text
images/src/
  graphic-recording-text.md
  image-prompt.md
```

各セクションには次の 2 ファイルだけを置きます。

```text
images/src/sections/001/
  image-prompt.md
  section-text.md
```

コピーしないファイル:

- `TODO.md`
- `manifest.json`
- `image-index.md`
- `image-inspection-report.md`
- `image-generation-report.md`
- `article-image-placement-plan.md`
- `article-image-snippets.md`
- `note-upload-checklist.md`
- `note-image-url-replacement-table.md`
- `article-link-validation-report.md`
- `checksums.sha256`
- `README.md`
- `section-source.md`

`section-source.md` は `images/src` には入れません。

## 元画像の扱い

`workplace/.../sections/NNN/graphic-recording.png` は、生成作業ディレクトリ側の元画像です。

公開記事側では、本文参照用の画像は `images/NNN.png` として置きます。

必要なら `images/src/sections/NNN/` に `graphic-recording.png` を残す運用もあり得ますが、現在の公開記事反映では必須ではありません。模倣先に合わせる場合は、ユーザーの指示を優先してください。

## 検証

反映後は、次の観点を確認します。

- 記事内の画像リンクが `images/000.png` 形式になっている
- リンク先画像がすべて存在する
- 反映した生成画像が PNG として構造的に読み取れる
- 反映したセクションの `TODO.md` が `image-checked` になっている
- `images/src` に余分なファイルがない
- `section-source.md` が入っていない
- 補足セクションに画像を入れていない

確認コマンド例:

```text
rg -n '^!\[' YYYY/MM/YYYYMMDD/YYYYMMDD-article-slug.md
find YYYY/MM/YYYYMMDD/images -maxdepth 1 -type f | sort
find YYYY/MM/YYYYMMDD/images/src -maxdepth 3 -type f | sort
```

コマンドは例です。環境や対象記事に合わせて、同じ確認観点を満たす方法で検証してください。

## コミット前チェック

コミット前には、変更対象と差分の概要を確認します。

確認コマンド例:

```text
git status --short --untracked-files=all
git diff --stat
```

画像ファイル名変更は、`git mv` が使えない環境では通常の `mv` でよいです。その場合、最後に `git add` すれば Git 側で rename として認識されることがあります。
