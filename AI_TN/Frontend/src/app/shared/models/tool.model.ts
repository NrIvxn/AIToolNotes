export interface Tool {
  id: number;
  name: string;
  description: string;
  categoryId: number;
  category?: Category;
  tags: Tag[];
  pricing: string;
  website: string;
  createdAt?: string;
  updatedAt?: string;
}
