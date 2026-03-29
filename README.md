# KnowledgeHub_2

社内ナレッジ共有のための Power Apps Code Apps アプリケーション。

## システム概要

KnowledgeHub は、社内のナレッジ（技術情報、業務手順、FAQ、お知らせなど）を一元管理・共有するためのアプリケーションです。

### 主な機能

- **一覧表示**: カテゴリ、タグ、日付、公開状態でフィルタリング可能
- **詳細表示**: リッチテキスト形式の本文表示
- **新規投稿**: タイトル、要約、本文、カテゴリ、タグを設定して投稿
- **編集**: 自分の投稿を編集（管理者は全件編集可）
- **非公開化**: 記事を非公開にする（理由を記録）
- **管理者機能**: 非公開記事の閲覧・再公開、カテゴリ管理

## アーキテクチャ

```
┌─────────────────────────────────────────────────────────┐
│                    Power Apps Code Apps                  │
│  ┌─────────────────────────────────────────────────────┐│
│  │                   React + Vite                       ││
│  │  ┌─────────┐  ┌─────────┐  ┌─────────────────────┐ ││
│  │  │  Pages  │  │Components│  │      Hooks          │ ││
│  │  └────┬────┘  └────┬────┘  └──────────┬──────────┘ ││
│  │       │            │                   │            ││
│  │       └────────────┼───────────────────┘            ││
│  │                    │                                ││
│  │            ┌───────▼───────┐                        ││
│  │            │   Services    │                        ││
│  │            │  (Mock/DV)    │                        ││
│  │            └───────┬───────┘                        ││
│  └────────────────────┼────────────────────────────────┘│
│                       │                                  │
│              ┌────────▼────────┐                        │
│              │    Dataverse    │                        │
│              │ (Phase 3 以降)  │                        │
│              └─────────────────┘                        │
└─────────────────────────────────────────────────────────┘
```

## 採用技術

| カテゴリ | 技術 |
|---------|------|
| フレームワーク | React 19 |
| ビルドツール | Vite 7 |
| 言語 | TypeScript |
| スタイリング | Tailwind CSS 4 |
| UIコンポーネント | shadcn/ui (Radix UI) |
| 状態管理 | TanStack Query, Zustand |
| ルーティング | React Router 7 |
| データ基盤 | Dataverse |
| プラットフォーム | Power Apps Code Apps |

## 前提条件

### 環境要件

- Node.js LTS (v20 以上推奨)
- npm
- Git
- Power Platform CLI (PAC CLI) 1.46 以上

### Power Platform 要件

- Code Apps が有効な Power Platform 環境
- Dataverse が有効な環境
- Power Apps を利用できる権限

### 制約事項

- Code Apps は **Power Apps mobile app** をサポートしません
- Code Apps は **Power Apps for Windows** をサポートしません
- Code Apps は **Power Platform Git integration** をサポートしません
- Code Apps は **SharePoint forms integration** をサポートしません

## 初回セットアップ

### 1. ツール確認

```bash
node -v
npm -v
git --version
pac help
```

### 2. Power Platform 認証

```bash
pac auth create
pac auth list
pac env select --environment <environmentId>
```

### 3. 依存関係インストール

```bash
npm install
```

### 4. ローカル起動

```bash
npm run dev
```

Local Play URL をブラウザで開いて動作確認します。

## Dataverse テーブル

### knowledgehub_knowledgeitems

| 論理名 | 表示名 | 型 | 必須 | 説明 |
|--------|--------|-----|:----:|------|
| knowledgehub_title | Title | Single line text | ○ | タイトル |
| knowledgehub_summary | Summary | Multiline text | | 要約 |
| knowledgehub_bodyhtml | BodyHtml | Multiline text | ○ | 本文HTML |
| knowledgehub_bodyplain | BodyPlain | Multiline text | | 本文プレーン |
| knowledgehub_categoryid | Category | Lookup | | categories 参照 |
| knowledgehub_tagstext | TagsText | Multiline text | | カンマ区切りタグ |
| knowledgehub_authoremail | AuthorEmail | Single line text | ○ | 投稿者メール |
| knowledgehub_authorname | AuthorName | Single line text | ○ | 投稿者名 |
| knowledgehub_postedat | PostedAt | DateTime | ○ | 投稿日時 |
| knowledgehub_targetdatetime | TargetDateTime | DateTime | | 対象日時 |
| knowledgehub_updatedat | UpdatedAt | DateTime | | 更新日時 |
| knowledgehub_updatedbyemail | UpdatedByEmail | Single line text | | 更新者メール |
| knowledgehub_publishstate | PublishState | Choice | ○ | Draft/Published/Hidden |
| knowledgehub_hiddenreason | HiddenReason | Multiline text | | 非公開理由 |

### knowledgehub_categories

| 論理名 | 表示名 | 型 | 必須 | 説明 |
|--------|--------|-----|:----:|------|
| knowledgehub_name | Name | Single line text | ○ | カテゴリ名 |
| knowledgehub_sortorder | SortOrder | Whole number | | 並び順 |
| knowledgehub_isactive | IsActive | Yes/No | ○ | 有効フラグ |
| knowledgehub_notes | Notes | Multiline text | | 備考 |

## Dataverse 接続手順

テーブル作成後、以下のコマンドを実行します。

```bash
pac code add-data-source -a dataverse -t knowledgehub_knowledgeitems
pac code add-data-source -a dataverse -t knowledgehub_categories
```

## ビルド・デプロイ

### ビルド

```bash
npm run build
```

### Power Apps へデプロイ

```bash
pac code push
```

### ビルドとデプロイを一括実行

```bash
npm run build && pac code push
```

## Solution 運用

### 既存 Solution に追加

1. Power Apps を開く
2. Solutions に移動
3. 対象 Solution を開く
4. Add existing > App > Code app を選択

### 特定 Solution に紐づけてデプロイ

```bash
pac code push --solutionName <solutionName>
```

## 利用者共有方法

1. Power Apps を開く
2. Apps から KnowledgeHub_2 を選択
3. Share をクリック
4. 共有先ユーザー/グループを選択

## 別環境展開方法

1. Solution をエクスポート
2. 対象環境で Solution をインポート
3. 接続参照を設定

## トラブルシュート

### ローカル表示できない

1. `npm install` を実行
2. `npm run dev` を実行
3. Power Platform と同じブラウザープロファイルで開く
4. Chrome/Edge のローカルネットワーク制限を確認

### pac code add-data-source が失敗する

1. `pac auth list` で認証状態を確認
2. 対象環境が正しいか確認
3. テーブル logical name が正しいか確認
4. PAC CLI バージョンが 1.46 以上か確認

### デプロイ後に動かない

1. `npm run build` を実行
2. `pac code push` を実行
3. Power Apps 上のアプリ URL を確認
4. ブラウザのキャッシュをクリア

## 修正して再公開する方法

```bash
# コード修正後
npm run build
pac code push
```

## ライセンス

MIT License
