export type PublishState = 'Draft' | 'Published' | 'Hidden';

export interface KnowledgeItem {
  id: string;
  title: string;
  summary: string;
  bodyHtml: string;
  bodyPlain: string;
  categoryId: string | null;
  categoryName?: string;
  tagsText: string;
  authorEmail: string;
  authorName: string;
  postedAt: Date;
  targetDateTime: Date | null;
  updatedAt: Date | null;
  updatedByEmail: string | null;
  publishState: PublishState;
  hiddenReason: string | null;
}

export interface KnowledgeItemCreateInput {
  title: string;
  summary: string;
  bodyHtml: string;
  bodyPlain: string;
  categoryId: string | null;
  tagsText: string;
  authorEmail: string;
  authorName: string;
  targetDateTime: Date | null;
  publishState: PublishState;
}

export interface KnowledgeItemUpdateInput {
  id: string;
  title?: string;
  summary?: string;
  bodyHtml?: string;
  bodyPlain?: string;
  categoryId?: string | null;
  tagsText?: string;
  targetDateTime?: Date | null;
  publishState?: PublishState;
  hiddenReason?: string | null;
  updatedByEmail: string;
}

export interface KnowledgeFilter {
  keyword?: string;
  categoryId?: string | null;
  tags?: string[];
  publishStates?: PublishState[];
  dateFrom?: Date | null;
  dateTo?: Date | null;
  authorEmail?: string | null;
}
