export interface Favorite {
  id: number;
  userId: number;
  toolId?: number;
  agentId?: number;
  item?: Tool | Agent;
  createdAt?: string;
}
