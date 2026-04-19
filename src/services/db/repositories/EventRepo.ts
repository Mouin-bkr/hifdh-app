import { db } from '../Database';
import type { Grade, ReviewEvent } from '@Mouin-bkr/hifdh-core';

const rowToEvent = (r: any): ReviewEvent => ({
  id: r.id,
  userId: r.user_id,
  chunkId: r.chunk_id,
  grade: r.grade as Grade,
  reviewedAt: new Date(r.reviewed_at),
  createdAt: new Date(r.created_at),
  syncedAt: r.synced_at ? new Date(r.synced_at) : null,
  source: r.source,
});

export const EventRepo = {
  insert(e: Omit<ReviewEvent, 'syncedAt'>): void {
    db.runSync(
      `INSERT OR IGNORE INTO review_events (id, user_id, chunk_id, grade,
                                            reviewed_at, created_at, source)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        e.id,
        e.userId,
        e.chunkId,
        e.grade,
        e.reviewedAt.toISOString(),
        e.createdAt.toISOString(),
        e.source,
      ],
    );
  },

  getForChunk(chunkId: string): ReviewEvent[] {
    return db
      .getAllSync<any>(
        `SELECT * FROM review_events WHERE chunk_id = ? ORDER BY reviewed_at ASC`,
        [chunkId],
      )
      .map(rowToEvent);
  },

  getUnsynced(): ReviewEvent[] {
    return db
      .getAllSync<any>(
        `SELECT * FROM review_events WHERE synced_at IS NULL ORDER BY created_at ASC`,
      )
      .map(rowToEvent);
  },

  markSynced(ids: string[]): void {
    if (ids.length === 0) return;
    const placeholders = ids.map(() => '?').join(',');
    db.runSync(
      `UPDATE review_events SET synced_at = ? WHERE id IN (${placeholders})`,
      [new Date().toISOString(), ...ids],
    );
  },
};
