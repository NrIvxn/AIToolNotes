export interface Rating {
  id: number;
  userId: number;
  toolId?: number;
  agentId?: number;
  value: number;
  createdAt?: string;
}
