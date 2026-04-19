// src/services/Database.ts
import * as SQLite from 'expo-sqlite';

// 1. Open the DB for React Native/Expo
const db = SQLite.openDatabaseSync('hifz.db');

export const initDatabase = () => {
  // One-time migration: if old schema (surah_name column) exists, drop and recreate.
  try {
    const cols = db.getAllSync(`PRAGMA table_info(hifz_chunks)`) as Array<{ name: string }>;
    const hasOldSchema = cols.some((c) => c.name === 'surah_name');
    if (hasOldSchema) {
      db.execSync(`DROP TABLE IF EXISTS review_history;`);
      db.execSync(`DROP TABLE IF EXISTS hifz_chunks;`);
    }
  } catch {
    // Table doesn't exist yet — fine, CREATE below handles it.
  }

  db.execSync(`
    CREATE TABLE IF NOT EXISTS hifz_chunks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      division_type TEXT NOT NULL,
      division_number INTEGER NOT NULL,
      proficiency TEXT,
      interval_days INTEGER DEFAULT 0,
      ease_factor REAL DEFAULT 2.5,
      next_review_date TEXT,
      last_reviewed_at TEXT,
      original_scheduled_day INTEGER
    );
  `);

  db.execSync(`
    CREATE TABLE IF NOT EXISTS review_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      chunk_id INTEGER,
      grade INTEGER,
      reviewed_at TEXT,
      FOREIGN KEY (chunk_id) REFERENCES hifz_chunks(id)
    );
  `);

  console.log("✅ Database initialized successfully (Expo SQLite)");
};

// Export the db instance so you can use it elsewhere
export { db };
