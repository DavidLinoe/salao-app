// Envelopes genéricos de resposta da API, reaproveitados pelas features.
export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface Page<T> {
  items: T[];
  total: number;
}
