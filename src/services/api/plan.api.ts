import { api } from './client';
import type { DivisionType, Proficiency } from '@Mouin-bkr/hifdh-core';

export interface GeneratePlanRequest {
  divisions: {
    divisionType: DivisionType;
    divisionNumber: number;
    proficiency: Proficiency;
  }[];
  dailySessions: number;
  planDays: number;
}

export interface GeneratePlanResponse {
  plan: {
    id: string;
    divisionType: DivisionType;
    dailySessions: number;
    planDays: number;
    createdAt: string;
  };
  assignments: { id: string; chunkId: string; scheduledDay: number }[];
  chunks: {
    id: string;
    divisionType: DivisionType;
    divisionNumber: number;
    initialProficiency: Proficiency;
  }[];
  recommendation?: { recommended: DivisionType; reason: string };
}

export const PlanApi = {
  generate: (body: GeneratePlanRequest) =>
    api.post<GeneratePlanResponse>('/api/plans/generate', body).then((r) => r.data),

  getCurrent: () => api.get('/api/plans/current').then((r) => r.data),

  redistribute: () => api.post('/api/plans/redistribute').then((r) => r.data),
};
