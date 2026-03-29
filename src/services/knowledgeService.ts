import type {
  KnowledgeItem,
  KnowledgeItemCreateInput,
  KnowledgeItemUpdateInput,
  KnowledgeFilter,
} from '@/models/knowledge';
import { mockKnowledgeItems } from '@/mocks/knowledgeMock';
import { mockCategories } from '@/mocks/categoryMock';

let knowledgeItems = [...mockKnowledgeItems];

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function matchesFilter(item: KnowledgeItem, filter: KnowledgeFilter): boolean {
  if (filter.keyword) {
    const keyword = filter.keyword.toLowerCase();
    const matchesKeyword =
      item.title.toLowerCase().includes(keyword) ||
      item.summary.toLowerCase().includes(keyword) ||
      item.bodyPlain.toLowerCase().includes(keyword) ||
      item.tagsText.toLowerCase().includes(keyword);
    if (!matchesKeyword) return false;
  }

  if (filter.categoryId !== undefined) {
    if (filter.categoryId === null) {
      if (item.categoryId !== null) return false;
    } else {
      if (item.categoryId !== filter.categoryId) return false;
    }
  }

  if (filter.tags && filter.tags.length > 0) {
    const itemTags = item.tagsText.toLowerCase().split(',').map((t) => t.trim());
    const hasMatchingTag = filter.tags.some((tag) =>
      itemTags.some((itemTag) => itemTag.includes(tag.toLowerCase()))
    );
    if (!hasMatchingTag) return false;
  }

  if (filter.publishStates && filter.publishStates.length > 0) {
    if (!filter.publishStates.includes(item.publishState)) return false;
  }

  if (filter.dateFrom) {
    if (item.postedAt < filter.dateFrom) return false;
  }

  if (filter.dateTo) {
    if (item.postedAt > filter.dateTo) return false;
  }

  if (filter.authorEmail) {
    if (item.authorEmail !== filter.authorEmail) return false;
  }

  return true;
}

export const knowledgeService = {
  async getAll(filter?: KnowledgeFilter): Promise<KnowledgeItem[]> {
    await delay(150);
    let items = [...knowledgeItems];

    if (filter) {
      items = items.filter((item) => matchesFilter(item, filter));
    }

    return items.sort((a, b) => b.postedAt.getTime() - a.postedAt.getTime());
  },

  async getPublished(filter?: KnowledgeFilter): Promise<KnowledgeItem[]> {
    const baseFilter: KnowledgeFilter = {
      ...filter,
      publishStates: ['Published'],
    };
    return this.getAll(baseFilter);
  },

  async getById(id: string): Promise<KnowledgeItem | null> {
    await delay(50);
    return knowledgeItems.find((item) => item.id === id) ?? null;
  },

  async create(input: KnowledgeItemCreateInput): Promise<KnowledgeItem> {
    await delay(200);
    const category = mockCategories.find((c) => c.id === input.categoryId);
    const newItem: KnowledgeItem = {
      id: `know-${Date.now()}`,
      title: input.title,
      summary: input.summary,
      bodyHtml: input.bodyHtml,
      bodyPlain: input.bodyPlain,
      categoryId: input.categoryId,
      categoryName: category?.name,
      tagsText: input.tagsText,
      authorEmail: input.authorEmail,
      authorName: input.authorName,
      postedAt: new Date(),
      targetDateTime: input.targetDateTime,
      updatedAt: null,
      updatedByEmail: null,
      publishState: input.publishState,
      hiddenReason: null,
    };
    knowledgeItems.push(newItem);
    return newItem;
  },

  async update(input: KnowledgeItemUpdateInput): Promise<KnowledgeItem> {
    await delay(200);
    const index = knowledgeItems.findIndex((item) => item.id === input.id);
    if (index === -1) {
      throw new Error(`Knowledge item not found: ${input.id}`);
    }

    const category =
      input.categoryId !== undefined
        ? mockCategories.find((c) => c.id === input.categoryId)
        : undefined;

    const updated: KnowledgeItem = {
      ...knowledgeItems[index],
      ...(input.title !== undefined && { title: input.title }),
      ...(input.summary !== undefined && { summary: input.summary }),
      ...(input.bodyHtml !== undefined && { bodyHtml: input.bodyHtml }),
      ...(input.bodyPlain !== undefined && { bodyPlain: input.bodyPlain }),
      ...(input.categoryId !== undefined && {
        categoryId: input.categoryId,
        categoryName: category?.name,
      }),
      ...(input.tagsText !== undefined && { tagsText: input.tagsText }),
      ...(input.targetDateTime !== undefined && { targetDateTime: input.targetDateTime }),
      ...(input.publishState !== undefined && { publishState: input.publishState }),
      ...(input.hiddenReason !== undefined && { hiddenReason: input.hiddenReason }),
      updatedAt: new Date(),
      updatedByEmail: input.updatedByEmail,
    };
    knowledgeItems[index] = updated;
    return updated;
  },

  async hide(id: string, reason: string, updatedByEmail: string): Promise<KnowledgeItem> {
    return this.update({
      id,
      publishState: 'Hidden',
      hiddenReason: reason,
      updatedByEmail,
    });
  },

  async publish(id: string, updatedByEmail: string): Promise<KnowledgeItem> {
    return this.update({
      id,
      publishState: 'Published',
      hiddenReason: null,
      updatedByEmail,
    });
  },

  async saveDraft(id: string, updatedByEmail: string): Promise<KnowledgeItem> {
    return this.update({
      id,
      publishState: 'Draft',
      updatedByEmail,
    });
  },
};
