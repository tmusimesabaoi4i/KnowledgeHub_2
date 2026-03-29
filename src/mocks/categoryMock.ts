import type { Category } from '@/models/category';

export const mockCategories: Category[] = [
  {
    id: 'cat-1',
    name: '技術情報',
    sortOrder: 1,
    isActive: true,
    notes: '技術的なナレッジ',
  },
  {
    id: 'cat-2',
    name: '業務手順',
    sortOrder: 2,
    isActive: true,
    notes: '業務プロセスに関するナレッジ',
  },
  {
    id: 'cat-3',
    name: 'FAQ',
    sortOrder: 3,
    isActive: true,
    notes: 'よくある質問と回答',
  },
  {
    id: 'cat-4',
    name: 'お知らせ',
    sortOrder: 4,
    isActive: true,
    notes: '社内連絡事項',
  },
  {
    id: 'cat-5',
    name: 'アーカイブ',
    sortOrder: 99,
    isActive: false,
    notes: '非アクティブカテゴリ',
  },
];
