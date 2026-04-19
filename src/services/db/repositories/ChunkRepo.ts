import { db } from '../Database';
import type { DivisionType, Proficiency } from '@Mouin-bkr/hifdh-core';

export interface ChunkRow {
  id: string;
  userId: string;
  divisionType: DivisionType;
  divisionNumber: number;
  initialProficiency: Proficiency;
  createdAt: string;
  syncedAt: string | null;
}

const rowToChunk = (r: any): ChunkRow => ({
  id: r.id,
  userId: r.user_id,
  divisionType: r.division_type,
  divisionNumber: r.division_number,
  initialProficiency: r.initial_proficiency,
  createdAt: r.created_at,
  syncedAt: r.synced_at,
});

export const ChunkRepo = {
  insert(row: Omit<ChunkRow, 'syncedAt'>): void {
    db.runSync(
      `INSERT OR IGNORE INTO chunks (id, user_id, division_type, division_number,
                                     initial_proficiency, created_at)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        row.id,
        row.userId,
        row.divisionType,
        row.divisionNumber,
        row.initialProficiency,
        row.createdAt,
      ],
    );
  },

  getById(id: string): ChunkRow | null {
    const r = db.getFirstSync<any>(`SELECT * FROM chunks WHERE id = ?`, [id]);
    return r ? rowToChunk(r) : null;
  },

  getAllForUser(userId: string): ChunkRow[] {
    return db
      .getAllSync<any>(`SELECT * FROM chunks WHERE user_id = ?`, [userId])
      .map(rowToChunk);
  },

  markSynced(ids: string[]): void {
    if (ids.length === 0) return;
    const placeholders = ids.map(() => '?').join(',');
    db.runSync(
      `UPDATE chunks SET synced_at = ? WHERE id IN (${placeholders})`,
      [new Date().toISOString(), ...ids],
    );
  },
};
