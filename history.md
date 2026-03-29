# KnowledgeHub_2 変更履歴・判断理由ログ

## Phase 完了履歴

### 2026-03-29: Phase 0 完了 - 環境準備

- Node.js v24.14.1 確認
- npm 11.12.1 確認
- Git 2.48.1 確認
- PAC CLI 2.4.1 確認
- Power Platform 認証完了
- 環境: Iihoshi Yohei's Environment (4fcc3b0a-c809-edd9-a9f0-2a2c010aacbc)

### 2026-03-29: Phase 1 完了 - 公式 starter テンプレートデプロイ

- `npx degit microsoft/PowerAppsCodeApps/templates/starter#main` でテンプレート取得
- `npm install` 成功
- `pac code init` 成功
- `npm run dev` でローカル起動確認
- `npm run build` 成功
- `pac code push` 成功
- App ID: 3b101904-4a27-4c6a-8323-310be0a3cec8

### 2026-03-29: Phase 2 完了 - UI と mock 実装

- 3ペイン構成の UI 実装
- モデル定義 (knowledge.ts, category.ts, user.ts)
- Mock データ作成
- サービス層実装 (knowledgeService.ts, categoryService.ts)
- カスタムフック実装 (useKnowledgeItems.ts, useCategories.ts, useCurrentUser.ts)
- コンポーネント実装
  - AppHeader
  - KnowledgeFilters
  - KnowledgeList
  - KnowledgeDetail
  - KnowledgeEditor
  - CategoryManager
- KnowledgeHubPage 実装
- Power Apps へデプロイ完了

### 2026-03-29: Phase 3 準備 - Dataverse 統合スケルトン

- Dataverse 用サービス層のスケルトン作成
- テーブル作成待ち状態

### 2026-03-29: Phase 4 進行中 - ドキュメント整備

- README.md 作成
- history.md 作成

---

## 判断理由ログ

### Dataverse 採用理由

1. **Power Platform との統合**: Power Apps Code Apps は Power Platform の一部であり、Dataverse との統合が最もスムーズ
2. **セキュリティ**: Microsoft Entra ID 認証、行レベルセキュリティ、監査ログなどエンタープライズ機能が充実
3. **コネクタ**: 1,500+ のコネクタと連携可能
4. **Solution 管理**: ALM (Application Lifecycle Management) に対応

### SharePoint 案をやめた理由

1. Code Apps は SharePoint forms integration をサポートしない
2. Dataverse の方が構造化データの管理に適している
3. 検索・フィルタリングのパフォーマンスが Dataverse の方が優れている
4. 将来の拡張性（ワークフロー、Power Automate 連携など）を考慮

### starter テンプレート採用理由

1. **公式推奨**: Microsoft 公式 templates README で推奨
2. **充実した初期構成**: React, Vite, Tailwind, TanStack Query, React Router が含まれる
3. **shadcn/ui**: 高品質な UI コンポーネントが利用可能
4. **SDK 互換性**: 最新の Power Apps SDK との互換性が保証される

### `pac code ...` を正準コマンドにした理由

1. **公式ドキュメント**: Microsoft Learn で `pac code` が正式系として記載
2. **PAC CLI 統合**: Power Platform CLI の一部として統一的に管理
3. **将来の互換性**: npm ベースの CLI は将来非推奨になる可能性

### テーブル設計

#### knowledgehub_knowledgeitems

- `knowledgehub_` プレフィックス: 他のテーブルとの名前衝突を避けるため
- `bodyHtml` / `bodyPlain`: リッチテキスト表示と全文検索の両立
- `publishState`: Draft/Published/Hidden の 3 状態で柔軟な公開管理
- `hiddenReason`: 非公開理由を記録して監査対応

#### knowledgehub_categories

- シンプルな構造で開始
- `isActive`: 物理削除ではなく論理削除を採用
- `sortOrder`: 表示順序の制御

### PublishState 方針

- **Draft**: 下書き状態、投稿者のみ閲覧可能
- **Published**: 公開状態、全員閲覧可能
- **Hidden**: 非公開状態、管理者のみ閲覧可能

物理削除は行わず、Hidden による論理削除を基本とする理由:
1. 監査対応
2. 誤削除からの復旧
3. 履歴の保持

### 管理者権限方針

- **Phase 2**: UI の擬似フラグによる管理者モード（開発・テスト用）
- **Phase 3 以降**: Dataverse / Power Platform 側での権限制御

フロントエンドだけでの権限制御は本番運用では不十分。
Dataverse のセキュリティロール、行レベルセキュリティを活用する。

### 添付ファイル拡張方針

- **MVP**: 対象外
- **将来**: Dataverse の File / Image 列で拡張

---

## 今後の課題

1. **Dataverse テーブル作成**: make.powerapps.com で手動作成が必要
2. **Dataverse 接続実装**: `pac code add-data-source` 実行後にサービス層を完成
3. **認証連携**: Power Apps SDK の認証情報を活用
4. **権限制御**: Dataverse セキュリティロールの設定
5. **Solution 管理**: 本番環境への展開フロー確立
6. **パフォーマンス最適化**: ページネーション、仮想スクロール
7. **リッチテキストエディタ**: 本文編集の UX 向上
8. **添付ファイル対応**: 画像・ドキュメントの添付機能

---

## 参照資料

- [Power Apps Code Apps 公式ドキュメント](https://learn.microsoft.com/ja-jp/power-apps/developer/code-apps/)
- [geekfujiwara/CodeAppsDevelopmentStandard](https://github.com/geekfujiwara/CodeAppsDevelopmentStandard)
- [Microsoft/PowerAppsCodeApps テンプレート](https://github.com/microsoft/PowerAppsCodeApps)
