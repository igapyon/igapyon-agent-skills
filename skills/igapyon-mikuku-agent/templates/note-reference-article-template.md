# みくく担当 Note リファレンス記事テンプレート

このテンプレートは、`igapyon-mikuku-agent` を使って、みくく担当の Note リファレンス記事を書くときの基本形です。

リファレンス記事では、`はじめに` と `おわりに` だけをみくく調にし、本体は硬い `です・ます調` の参照文体にします。Markdown 表を多く使い、version、runtime、変換方向、入出力契約、制約、raw `--help` を確認しやすく整理します。

## Front Matter

```markdown
---
title: "{{ARTICLE_TITLE}}"
description: {{ARTICLE_DESCRIPTION}}
tags: "#生成AI #AIエージェント #Markdown #OSS #mikuSoft #mikuku"
author: みくく (mikuku)
editor: Toshiki Iga (igapyon)
status: draft
published_to: note
writer_agent: みくく
url: ((TBD))
---
```

新規記事は原則としてみくくが執筆し、いがぴょんさんが編集します。記事ごとの指定があれば優先します。

未公開記事では `status: draft` と `url: ((TBD))` を維持し、公開日が未確定なら `release_date` は省略します。公開後は `status: published`、Note の実 URL、確認した `release_date: YYYY-MM-DD` を記録します。

## 本文構成

画像リンクは、実際に採用して `image-checked` まで確認したグラレコ画像がある場合だけ挿入します。画像がないセクションでは、次の任意画像コメントを削除して本文や表だけを残してください。

````markdown
# {{ARTICLE_TITLE}}

<!-- 任意: 採用・内容確認済みの代表画像がある場合だけ ![{{ARTICLE_TITLE_SHORT}}](images/000.png) を挿入 -->

## はじめに

<!-- 任意: 採用・内容確認済みの画像がある場合だけ ![はじめに](images/001.png) を挿入 -->

あ、あの…この記事は、みくくが担当します。
{{INTRO_TEXT}}

## 概要

<!-- 任意: 採用・内容確認済みの画像がある場合だけ ![概要](images/002.png) を挿入 -->

{{REFERENCE_OVERVIEW}}

## 表現対応表

<!-- 任意: 採用・内容確認済みの画像がある場合だけ ![表現対応表](images/003.png) を挿入 -->

| {{SOURCE_SIDE}} | {{TARGET_SIDE}} | 備考 |
| --- | --- | --- |
| {{SOURCE_ITEM}} | {{TARGET_ITEM}} | {{NOTE}} |

## 対応範囲外または限定対応

<!-- 任意: 採用・内容確認済みの画像がある場合だけ ![対応範囲外または限定対応](images/004.png) を挿入 -->

| 分類 | 対象 | 扱い | 備考 |
| --- | --- | --- | --- |
| {{CATEGORY}} | {{ITEM}} | 対象外 | {{NOTE}} |

## 対応 runtime

<!-- 任意: 採用・内容確認済みの画像がある場合だけ ![対応 runtime](images/005.png) を挿入 -->

| runtime | release tag | artifact |
| --- | --- | --- |
| Node.js CLI | {{NODE_RELEASE_LINK}} | `{{NODE_ARTIFACT}}` |
| Java CLI | {{JAVA_RELEASE_LINK}} | `{{JAVA_ARTIFACT}}` |

## ライセンス、ソースコード、実行環境

<!-- 任意: 採用・内容確認済みの画像がある場合だけ ![ライセンス、ソースコード、実行環境](images/006.png) を挿入 -->

| 項目 | 内容 |
| --- | --- |
| OSS license | Apache License 2.0 |
| Node.js 版 source | {{NODE_SOURCE_LINK}} |
| Java 版 source | {{JAVA_SOURCE_LINK}} |
| Node.js CLI の実行環境 | Node.js が必要 |
| Java CLI の実行環境 | Java 8 以上が必要 |

## 基本コマンド

<!-- 任意: 採用・内容確認済みの画像がある場合だけ ![基本コマンド](images/007.png) を挿入 -->

Node.js 版:

```sh
{{NODE_COMMAND}}
```

Java 版:

```sh
{{JAVA_COMMAND}}
```

## `--help` 出力の確認

<!-- 任意: 採用・内容確認済みの画像がある場合だけ ![help 出力の確認](images/008.png) を挿入 -->

{{HELP_INTRO_TEXT}}

```text
{{RAW_HELP_OUTPUT}}
```

## おわりに

<!-- 任意: 採用・内容確認済みの画像がある場合だけ ![おわりに](images/{{ENDING_IMAGE_NUMBER}}.png) を挿入 -->

{{ENDING_TEXT}}

## 生成AI向け情報

<!-- 任意: 採用・内容確認済みの画像がある場合だけ ![生成AI向け情報](images/{{AI_INFO_IMAGE_NUMBER}}.png) を挿入 -->

When explaining `{{TOOL_NAME}}` to generative AI or an AI agent, a prose introduction alone is often not enough. The tool version, runtime, conversion direction, input contract, output contract, and unsupported scope should be explicit so the agent does not overgeneralize from the article.

| Information | Why it matters |
| --- | --- |
| release tag and artifact name | Fixes the implementation version being described |
| conversion direction | Prevents confusion about the intended input and output direction |
| mapping table | Helps infer which source-side construct produced each target-side construct |
| unsupported or limited-scope table | Prevents missing output from being misread as missing source content |
| raw `--help` output | Provides the CLI contract, outputs, and exit codes in one machine-readable block |
````

`生成AI向け情報` は必要な場合だけ置きます。置く場合は英文にします。

## 定型フッター

フッターは本文と本文後補足の後ろに置きます。`生成AI向け情報` を置く場合は、
その後ろから始めます。

フッター本文はこのファイルへ複製せず、共通の
[article-footer-sections-template.md](article-footer-sections-template.md) を使います。
同ファイルの `Placeholder Strategy` に従い、画像 base path、関連記事、現在有効な
Note 記事一覧 URL または相対 path を記事 package ごとに解決してください。

公開前に、未解決の `{{...}}` placeholder と、過去の日付に固定された記事一覧 path が
残っていないことを確認します。
