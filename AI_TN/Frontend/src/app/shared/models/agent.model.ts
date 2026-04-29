export interface Agent {
  id: number;
  name: string;
  description: string;
  categoryId: number;
  category?: Category;
  tags: Tag[];
  createdAt?: string;
  updatedAt?: string;
}
