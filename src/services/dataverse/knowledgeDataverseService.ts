/**
 * Dataverse 用 Knowledge Service
 * 
 * このファイルは、Dataverse テーブル作成後に pac code add-data-source を実行し、
 * 生成されたコードを使って実装を完成させます。
 * 
 * 前提:
 * - knowledgehub_knowledgeitems テーブルが Dataverse に存在すること
 * - pac code add-data-source -a dataverse -t knowledgehub_knowledgeitems が実行済みであること
 * 
 * 実装手順:
 * 1. Dataverse でテーブルを作成
 * 2. pac code add-data-source -a dataverse -t knowledgehub_knowledgeitems を実行
 * 3. generated/ 配下に生成されたコードを確認
 * 4. このファイルで生成されたコードをインポートして使用
 */

import type {
  KnowledgeItem,
  KnowledgeItemCreateInput,
  KnowledgeItemUpdateInput,
  KnowledgeFilter,
} from '@/models/knowledge';

// TODO: pac code add-data-source 実行後に生成されるコードをインポート
// import { useDataverse } from '@/generated/dataverse';

export const knowledgeDataverseService = {
  async getAll(_filter?: KnowledgeFilter): Promise<KnowledgeItem[]> {
    // TODO: Dataverse からデータを取得
    throw new Error('Not implemented: Dataverse connection required');
  },

  async getPublished(_filter?: KnowledgeFilter): Promise<KnowledgeItem[]> {
    // TODO: PublishState = 'Published' のデータを取得
    throw new Error('Not implemented: Dataverse connection required');
  },

  async getById(_id: string): Promise<KnowledgeItem | null> {
    // TODO: ID でデータを取得
    throw new Error('Not implemented: Dataverse connection required');
  },

  async create(_input: KnowledgeItemCreateInput): Promise<KnowledgeItem> {
    // TODO: データを作成
    throw new Error('Not implemented: Dataverse connection required');
  },

  async update(_input: KnowledgeItemUpdateInput): Promise<KnowledgeItem> {
    // TODO: データを更新
    throw new Error('Not implemented: Dataverse connection required');
  },

  async hide(_id: string, _reason: string, _updatedByEmail: string): Promise<KnowledgeItem> {
    // TODO: PublishState を Hidden に更新
    throw new Error('Not implemented: Dataverse connection required');
  },

  async publish(_id: string, _updatedByEmail: string): Promise<KnowledgeItem> {
    // TODO: PublishState を Published に更新
    throw new Error('Not implemented: Dataverse connection required');
  },
};
