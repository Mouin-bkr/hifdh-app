import { db } from '../Database';

export const SyncMetaRepo = {
  get(key: string): string | null {
    const r = db.getFirstSync<{ value: string }>(
      `SELECT value FROM sync_meta WHERE key = ?`,
      [key],
    );
    return r ? r.value : null;
  },

  set(key: string, value: string): void {
    db.runSync(
      `INSERT INTO sync_meta (key, value) VALUES (?, ?)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
      [key, value],
    );
  },
};
