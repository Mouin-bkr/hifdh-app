import { v4 as uuid } from 'uuid';
import { db } from './Database';
import { ChunkRepo } from './repositories/ChunkRepo';
import { EventRepo } from './repositories/EventRepo';
import { StateRepo } from './repositories/StateRepo';
import {
  replayEvents,
  PROFICIENCY_GRADE_MAP,
  type Proficiency,
  type Grade,
} from '@Mouin-bkr/hifdh-core';

export function detectAndStashLegacy(): void {
  const tables = db.getAllSync<{ name: string }>(
    `SELECT name FROM sqlite_master WHERE type='table' AND name='hifz_chunks'`,
  );
  if (tables.length === 0) return;

  db.execSync(
    `INSERT INTO legacy_chunks_pending
       (id, division_type, division_number, proficiency, interval_days,
        ease_factor, next_review_date, last_reviewed_at, original_scheduled_day)
     SELECT id, division_type, division_number, proficiency, interval_days,
            ease_factor, next_review_date, last_reviewed_at, original_scheduled_day
     FROM hifz_chunks`,
  );
  db.execSync(`DROP TABLE IF EXISTS review_history`);
  db.execSync(`DROP TABLE hifz_chunks`);
}

export function hasPendingLegacy(): boolean {
  const r = db.getFirstSync<{ n: number }>(`SELECT COUNT(*) as n FROM legacy_chunks_pending`);
  return !!r && r.n > 0;
}

export function flushLegacyOnLogin(userId: string): void {
  const rows = db.getAllSync<any>(`SELECT * FROM legacy_chunks_pending`);
  for (const row of rows) {
    const chunkId = uuid();
    const initialProficiency = (row.proficiency ?? 'New') as Proficiency;
    ChunkRepo.insert({
      id: chunkId,
      userId,
      divisionType: row.division_type,
      divisionNumber: row.division_number,
      initialProficiency,
      createdAt: new Date().toISOString(),
    });

    if (initialProficiency !== 'New') {
      const grade = PROFICIENCY_GRADE_MAP[initialProficiency] as Grade;
      EventRepo.insert({
        id: uuid(),
        userId,
        chunkId,
        grade,
        reviewedAt: new Date(row.last_reviewed_at ?? new Date().toISOString()),
        createdAt: new Date(),
        source: 'app',
      });
      const events = EventRepo.getForChunk(chunkId);
      const state = replayEvents(initialProficiency, chunkId, events);
      StateRepo.upsert(state);
    }
  }
  db.execSync(`DELETE FROM legacy_chunks_pending`);
}
