export interface Category {
  id: string;
  name: string;
  sortOrder: number;
  isActive: boolean;
  notes: string | null;
}

export interface CategoryCreateInput {
  name: string;
  sortOrder?: number;
  isActive?: boolean;
  notes?: string | null;
}

export interface CategoryUpdateInput {
  id: string;
  name?: string;
  sortOrder?: number;
  isActive?: boolean;
  notes?: string | null;
}
