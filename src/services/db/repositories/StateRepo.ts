import { db } from '../Database';
import type { ChunkState } from '@Mouin-bkr/hifdh-core';

const rowToState = (r: any): ChunkState => ({
  chunkId: r.chunk_id,
  intervalDays: r.interval_days,
  easeFactor: r.ease_factor,
  proficiency: r.proficiency,
  nextReviewDate: new Date(r.next_review_date),
  lastReviewedAt: r.last_reviewed_at ? new Date(r.last_reviewed_at) : null,
  totalReviews: r.total_reviews,
});

export const StateRepo = {
  upsert(s: ChunkState): void {
    db.runSync(
      `INSERT INTO chunk_states (chunk_id, interval_days, ease_factor, proficiency,
                                 next_review_date, last_reviewed_at, total_reviews, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(chunk_id) DO UPDATE SET
         interval_days = excluded.interval_days,
         ease_factor = excluded.ease_factor,
         proficiency = excluded.proficiency,
         next_review_date = excluded.next_review_date,
         last_reviewed_at = excluded.last_reviewed_at,
         total_reviews = excluded.total_reviews,
         updated_at = excluded.updated_at`,
      [
        s.chunkId,
        s.intervalDays,
        s.easeFactor,
        s.proficiency,
        s.nextReviewDate.toISOString(),
        s.lastReviewedAt ? s.lastReviewedAt.toISOString() : null,
        s.totalReviews,
        new Date().toISOString(),
      ],
    );
  },

  getById(chunkId: string): ChunkState | null {
    const r = db.getFirstSync<any>(
      `SELECT * FROM chunk_states WHERE chunk_id = ?`,
      [chunkId],
    );
    return r ? rowToState(r) : null;
  },

  getDue(asOf: Date = new Date()): ChunkState[] {
    return db
      .getAllSync<any>(
        `SELECT * FROM chunk_states WHERE next_review_date <= ? ORDER BY next_review_date ASC`,
        [asOf.toISOString()],
      )
      .map(rowToState);
  },

  getAll(): ChunkState[] {
    return db
      .getAllSync<any>(`SELECT * FROM chunk_states ORDER BY next_review_date ASC`)
      .map(rowToState);
  },
};
