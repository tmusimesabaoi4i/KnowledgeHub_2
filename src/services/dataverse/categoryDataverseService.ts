/**
 * Dataverse 用 Category Service
 * 
 * このファイルは、Dataverse テーブル作成後に pac code add-data-source を実行し、
 * 生成されたコードを使って実装を完成させます。
 * 
 * 前提:
 * - knowledgehub_categories テーブルが Dataverse に存在すること
 * - pac code add-data-source -a dataverse -t knowledgehub_categories が実行済みであること
 * 
 * 実装手順:
 * 1. Dataverse でテーブルを作成
 * 2. pac code add-data-source -a dataverse -t knowledgehub_categories を実行
 * 3. generated/ 配下に生成されたコードを確認
 * 4. このファイルで生成されたコードをインポートして使用
 */

import type { Category, CategoryCreateInput, CategoryUpdateInput } from '@/models/category';

// TODO: pac code add-data-source 実行後に生成されるコードをインポート
// import { useDataverse } from '@/generated/dataverse';

export const categoryDataverseService = {
  async getAll(): Promise<Category[]> {
    // TODO: Dataverse からアクティブなカテゴリを取得
    throw new Error('Not implemented: Dataverse connection required');
  },

  async getAllIncludingInactive(): Promise<Category[]> {
    // TODO: Dataverse から全カテゴリを取得
    throw new Error('Not implemented: Dataverse connection required');
  },

  async getById(_id: string): Promise<Category | null> {
    // TODO: ID でカテゴリを取得
    throw new Error('Not implemented: Dataverse connection required');
  },

  async create(_input: CategoryCreateInput): Promise<Category> {
    // TODO: カテゴリを作成
    throw new Error('Not implemented: Dataverse connection required');
  },

  async update(_input: CategoryUpdateInput): Promise<Category> {
    // TODO: カテゴリを更新
    throw new Error('Not implemented: Dataverse connection required');
  },

  async delete(_id: string): Promise<void> {
    // TODO: カテゴリを無効化（isActive = false）
    throw new Error('Not implemented: Dataverse connection required');
  },
};
