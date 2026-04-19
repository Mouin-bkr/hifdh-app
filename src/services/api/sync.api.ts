import { api } from './client';
import type { ChunkState, ReviewEvent } from '@Mouin-bkr/hifdh-core';

export type SerializedEvent = Omit<ReviewEvent, 'reviewedAt' | 'createdAt' | 'syncedAt'> & {
  reviewedAt: string;
  createdAt: string;
  syncedAt: string | null;
};

export type SerializedState = Omit<ChunkState, 'nextReviewDate' | 'lastReviewedAt'> & {
  nextReviewDate: string;
  lastReviewedAt: string | null;
};

export interface SyncRequest {
  events: SerializedEvent[];
  lastSyncAt: string | null;
}

export interface SyncResponse {
  acceptedEventIds: string[];
  serverEvents: SerializedEvent[];
  chunkStates: SerializedState[];
  syncedAt: string;
}

export const SyncApi = {
  sync: (body: SyncRequest) =>
    api.post<SyncResponse>('/api/sync', body).then((r) => r.data),
};
