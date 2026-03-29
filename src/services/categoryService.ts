import type { Category, CategoryCreateInput, CategoryUpdateInput } from '@/models/category';
import { mockCategories } from '@/mocks/categoryMock';

let categories = [...mockCategories];

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const categoryService = {
  async getAll(): Promise<Category[]> {
    await delay(100);
    return categories.filter((c) => c.isActive).sort((a, b) => a.sortOrder - b.sortOrder);
  },

  async getAllIncludingInactive(): Promise<Category[]> {
    await delay(100);
    return [...categories].sort((a, b) => a.sortOrder - b.sortOrder);
  },

  async getById(id: string): Promise<Category | null> {
    await delay(50);
    return categories.find((c) => c.id === id) ?? null;
  },

  async create(input: CategoryCreateInput): Promise<Category> {
    await delay(100);
    const newCategory: Category = {
      id: `cat-${Date.now()}`,
      name: input.name,
      sortOrder: input.sortOrder ?? categories.length + 1,
      isActive: input.isActive ?? true,
      notes: input.notes ?? null,
    };
    categories.push(newCategory);
    return newCategory;
  },

  async update(input: CategoryUpdateInput): Promise<Category> {
    await delay(100);
    const index = categories.findIndex((c) => c.id === input.id);
    if (index === -1) {
      throw new Error(`Category not found: ${input.id}`);
    }
    const updated: Category = {
      ...categories[index],
      ...(input.name !== undefined && { name: input.name }),
      ...(input.sortOrder !== undefined && { sortOrder: input.sortOrder }),
      ...(input.isActive !== undefined && { isActive: input.isActive }),
      ...(input.notes !== undefined && { notes: input.notes }),
    };
    categories[index] = updated;
    return updated;
  },

  async delete(id: string): Promise<void> {
    await delay(100);
    const index = categories.findIndex((c) => c.id === id);
    if (index === -1) {
      throw new Error(`Category not found: ${id}`);
    }
    categories[index] = { ...categories[index], isActive: false };
  },
};
