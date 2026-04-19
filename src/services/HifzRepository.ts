// src/services/HifzRepository.ts
import { Grade, HifzChunk } from "../lib/types";
import { DivisionType } from "../lib/quranDivisions";
import { db } from "./Database";

const rowToChunk = (row: any): HifzChunk => ({
  id: row.id.toString(),
  divisionType: row.division_type as DivisionType,
  divisionNumber: row.division_number,
  proficiency: row.proficiency,
  intervalDays: row.interval_days,
  easeFactor: row.ease_factor,
  nextReviewDate: new Date(row.next_review_date),
  lastReviewedAt: row.last_reviewed_at ? new Date(row.last_reviewed_at) : null,
  originalScheduledDay: row.original_scheduled_day ?? undefined,
});

export const HifzRepository = {
  addChunk: (
    divisionType: DivisionType,
    divisionNumber: number,
    proficiency: string,
    originalScheduledDay?: number,
  ) => {
    try {
      const now = new Date().toISOString();

      const result = db.runSync(
        `INSERT INTO hifz_chunks (division_type, division_number, proficiency, interval_days, ease_factor, next_review_date, last_reviewed_at, original_scheduled_day)
         VALUES (?, ?, ?, 0, 2.5, ?, NULL, ?)`,
        [divisionType, divisionNumber, proficiency, now, originalScheduledDay ?? null],
      );

      const lastInsertRowId = result.lastInsertRowId;
      console.log(`✅ Added chunk ID: ${lastInsertRowId}`);
      return lastInsertRowId;
    } catch (e) {
      console.error("Failed to add chunk", e);
      return null;
    }
  },

  getAllChunks: (): HifzChunk[] => {
    try {
      const rows = db.getAllSync("SELECT * FROM hifz_chunks");
      return rows.map(rowToChunk);
    } catch (e) {
      console.error("Failed to fetch chunks", e);
      return [];
    }
  },

  updateChunk: (id: string, updates: Partial<HifzChunk>) => {
    try {
      const current = db.getFirstSync(
        "SELECT * FROM hifz_chunks WHERE id = ?",
        [id],
      ) as any;

      if (!current) {
        console.warn(`Chunk not found for update: ${id}`);
        return;
      }

      db.runSync(
        `UPDATE hifz_chunks
         SET interval_days = ?, ease_factor = ?, next_review_date = ?, last_reviewed_at = ?
         WHERE id = ?`,
        [
          updates.intervalDays ?? current.interval_days,
          updates.easeFactor ?? current.ease_factor,
          updates.nextReviewDate
            ? updates.nextReviewDate.toISOString()
            : current.next_review_date,
          updates.lastReviewedAt
            ? updates.lastReviewedAt.toISOString()
            : current.last_reviewed_at,
          id,
        ],
      );

      console.log(`✅ Updated chunk ID: ${id}`);
    } catch (e) {
      console.error("Failed to update chunk", e);
    }
  },

  insertReview: async (chunkId: number, grade: Grade): Promise<void> => {
    try {
      db.runSync(
        `INSERT INTO review_history (chunk_id, grade, reviewed_at)
         VALUES (?, ?, ?)`,
        [chunkId, grade, new Date().toISOString()],
      );
    } catch (e) {
      console.error("Failed to insert review", e);
    }
  },

  getDueChunks: async (date: Date = new Date()): Promise<HifzChunk[]> => {
    try {
      const rows = db.getAllSync(
        `SELECT * FROM hifz_chunks
         WHERE next_review_date IS NOT NULL
           AND next_review_date <= ?
         ORDER BY next_review_date ASC`,
        [date.toISOString()],
      );
      return rows.map(rowToChunk);
    } catch (e) {
      console.error("Failed to fetch due chunks", e);
      return [];
    }
  },

  getChunksForDay: (date: Date): HifzChunk[] => {
    try {
      const dayStart = new Date(date);
      dayStart.setHours(0, 0, 0, 0);
      const dayEnd = new Date(date);
      dayEnd.setHours(23, 59, 59, 999);

      const rows = db.getAllSync(
        `SELECT * FROM hifz_chunks
         WHERE next_review_date IS NOT NULL
           AND next_review_date >= ?
           AND next_review_date <= ?
         ORDER BY next_review_date ASC`,
        [dayStart.toISOString(), dayEnd.toISOString()],
      );
      return rows.map(rowToChunk);
    } catch (e) {
      console.error("Failed to fetch chunks for day", e);
      return [];
    }
  },

  getChunksForOriginalDay: (dayIndex: number): HifzChunk[] => {
    try {
      const rows = db.getAllSync(
        `SELECT * FROM hifz_chunks WHERE original_scheduled_day = ? ORDER BY id ASC`,
        [dayIndex],
      );
      return rows.map(rowToChunk);
    } catch (e) {
      console.error("Failed to fetch chunks for original day", e);
      return [];
    }
  },

  clearAllChunks: async (): Promise<void> => {
    try {
      db.runSync("DELETE FROM hifz_chunks");
      db.runSync("DELETE FROM review_history");
      db.runSync(
        "DELETE FROM sqlite_sequence WHERE name IN ('hifz_chunks', 'review_history')",
      );
      console.log("✅ Cleared all chunks and review history");
    } catch (e) {
      console.error("Failed to clear all chunks", e);
    }
  },

  clearReviewHistory: async (): Promise<void> => {
    try {
      db.runSync("DELETE FROM review_history");
      db.runSync("DELETE FROM sqlite_sequence WHERE name = 'review_history'");
      console.log("✅ Cleared review history");
    } catch (e) {
      console.error("Failed to clear review history", e);
    }
  },
};
