import { api } from './client';
import type { DivisionType, Proficiency } from '@Mouin-bkr/hifdh-core';

export interface ServerChunk {
  id: string;
  divisionType: DivisionType;
  divisionNumber: number;
  initialProficiency: Proficiency;
  createdAt: string;
}

export const ChunkApi = {
  list: () => api.get<ServerChunk[]>('/api/chunks').then((r) => r.data),

  create: (body: {
    id: string;
    divisionType: DivisionType;
    divisionNumber: number;
    initialProficiency: Proficiency;
  }) => api.post<ServerChunk>('/api/chunks', body).then((r) => r.data),
};
