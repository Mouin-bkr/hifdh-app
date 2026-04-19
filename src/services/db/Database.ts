import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('hifz.db');

export function initDatabase(): void {
  db.execSync(`PRAGMA foreign_keys = ON;`);
  db.execSync(`PRAGMA journal_mode = WAL;`);

  db.execSync(`
    CREATE TABLE IF NOT EXISTS chunks (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      division_type TEXT NOT NULL,
      division_number INTEGER NOT NULL,
      initial_proficiency TEXT NOT NULL,
      created_at TEXT NOT NULL,
      synced_at TEXT
    );
  `);

  db.execSync(`
    CREATE TABLE IF NOT EXISTS review_events (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      chunk_id TEXT NOT NULL,
      grade INTEGER NOT NULL,
      reviewed_at TEXT NOT NULL,
      created_at TEXT NOT NULL,
      synced_at TEXT,
      source TEXT NOT NULL DEFAULT 'app',
      FOREIGN KEY (chunk_id) REFERENCES chunks(id)
    );
  `);

  db.execSync(
    `CREATE INDEX IF NOT EXISTS idx_events_unsynced ON review_events(synced_at) WHERE synced_at IS NULL;`,
  );
  db.execSync(
    `CREATE INDEX IF NOT EXISTS idx_events_chunk ON review_events(chunk_id, reviewed_at);`,
  );

  db.execSync(`
    CREATE TABLE IF NOT EXISTS chunk_states (
      chunk_id TEXT PRIMARY KEY,
      interval_days INTEGER NOT NULL,
      ease_factor REAL NOT NULL,
      proficiency TEXT NOT NULL,
      next_review_date TEXT NOT NULL,
      last_reviewed_at TEXT,
      total_reviews INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (chunk_id) REFERENCES chunks(id)
    );
  `);

  db.execSync(`CREATE INDEX IF NOT EXISTS idx_states_due ON chunk_states(next_review_date);`);

  db.execSync(`
    CREATE TABLE IF NOT EXISTS plans (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      division_type TEXT NOT NULL,
      daily_sessions INTEGER NOT NULL,
      plan_days INTEGER NOT NULL,
      created_at TEXT NOT NULL,
      is_active INTEGER NOT NULL DEFAULT 1
    );
  `);

  db.execSync(`
    CREATE TABLE IF NOT EXISTS plan_assignments (
      id TEXT PRIMARY KEY,
      plan_id TEXT NOT NULL,
      chunk_id TEXT NOT NULL,
      scheduled_day INTEGER NOT NULL,
      FOREIGN KEY (plan_id) REFERENCES plans(id),
      FOREIGN KEY (chunk_id) REFERENCES chunks(id)
    );
  `);

  db.execSync(`
    CREATE TABLE IF NOT EXISTS sync_meta (
      key TEXT PRIMARY KEY,
      value TEXT
    );
  `);

  db.execSync(`
    CREATE TABLE IF NOT EXISTS legacy_chunks_pending (
      id INTEGER PRIMARY KEY,
      division_type TEXT,
      division_number INTEGER,
      proficiency TEXT,
      interval_days INTEGER,
      ease_factor REAL,
      next_review_date TEXT,
      last_reviewed_at TEXT,
      original_scheduled_day INTEGER
    );
  `);
}

export { db };
