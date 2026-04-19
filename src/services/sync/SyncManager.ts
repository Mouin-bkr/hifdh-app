import NetInfo from '@react-native-community/netinfo';
import { replayEvents, type Proficiency } from '@Mouin-bkr/hifdh-core';
import { SyncApi, type SerializedEvent } from '../api/sync.api';
import { EventRepo } from '../db/repositories/EventRepo';
import { StateRepo } from '../db/repositories/StateRepo';
import { ChunkRepo } from '../db/repositories/ChunkRepo';
import { SyncMetaRepo } from '../db/repositories/SyncMetaRepo';

let inFlight = false;

export const SyncManager = {
  async sync(): Promise<{ ok: boolean; reason?: string }> {
    if (inFlight) return { ok: false, reason: 'in-flight' };
    const net = await NetInfo.fetch();
    if (!net.isConnected) return { ok: false, reason: 'offline' };

    inFlight = true;
    try {
      const unsynced = EventRepo.getUnsynced();
      const lastSyncAt = SyncMetaRepo.get('last_sync_at');

      const payload = {
        events: unsynced.map<SerializedEvent>((e) => ({
          id: e.id,
          userId: e.userId,
          chunkId: e.chunkId,
          grade: e.grade,
          source: e.source,
          reviewedAt: e.reviewedAt.toISOString(),
          createdAt: e.createdAt.toISOString(),
          syncedAt: null,
        })),
        lastSyncAt,
      };

      const res = await SyncApi.sync(payload);

      EventRepo.markSynced(res.acceptedEventIds);

      const affectedChunks = new Set<string>();
      for (const se of res.serverEvents) {
        EventRepo.insert({
          id: se.id,
          userId: se.userId,
          chunkId: se.chunkId,
          grade: se.grade,
          source: se.source,
          reviewedAt: new Date(se.reviewedAt),
          createdAt: new Date(se.createdAt),
        });
        affectedChunks.add(se.chunkId);
      }

      for (const s of res.chunkStates) {
        StateRepo.upsert({
          chunkId: s.chunkId,
          intervalDays: s.intervalDays,
          easeFactor: s.easeFactor,
          proficiency: s.proficiency,
          totalReviews: s.totalReviews,
          nextReviewDate: new Date(s.nextReviewDate),
          lastReviewedAt: s.lastReviewedAt ? new Date(s.lastReviewedAt) : null,
        });
        affectedChunks.delete(s.chunkId);
      }

      for (const chunkId of affectedChunks) {
        const chunk = ChunkRepo.getById(chunkId);
        if (!chunk) continue;
        const events = EventRepo.getForChunk(chunkId);
        const state = replayEvents(
          chunk.initialProficiency as Proficiency,
          chunkId,
          events,
        );
        StateRepo.upsert(state);
      }

      SyncMetaRepo.set('last_sync_at', res.syncedAt);
      return { ok: true };
    } catch (err) {
      console.warn('[Sync] failed', err);
      return { ok: false, reason: 'error' };
    } finally {
      inFlight = false;
    }
  },
};
