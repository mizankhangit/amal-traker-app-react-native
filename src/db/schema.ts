import type * as SQLite from 'expo-sqlite';

import { DEFAULT_AMALS, DEFAULT_TASBIH_ITEMS } from '@/constants/defaults';
import { getNowIsoTimestamp } from '@/lib/date';

export const SCHEMA_VERSION = 1;

const CREATE_TABLES_SQL = `
  CREATE TABLE IF NOT EXISTS salah_logs (
    date TEXT NOT NULL,
    prayer TEXT NOT NULL,
    status TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    PRIMARY KEY (date, prayer)
  );

  CREATE TABLE IF NOT EXISTS amals (
    id TEXT PRIMARY KEY NOT NULL,
    title_en TEXT NOT NULL,
    title_bn TEXT NOT NULL,
    category TEXT NOT NULL,
    tracking_type TEXT NOT NULL,
    target_value INTEGER NOT NULL DEFAULT 1,
    unit_en TEXT,
    unit_bn TEXT,
    is_default INTEGER NOT NULL DEFAULT 0,
    is_archived INTEGER NOT NULL DEFAULT 0,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS amal_logs (
    date TEXT NOT NULL,
    amal_id TEXT NOT NULL,
    value INTEGER NOT NULL DEFAULT 0,
    is_completed INTEGER NOT NULL DEFAULT 0,
    updated_at TEXT NOT NULL,
    PRIMARY KEY (date, amal_id),
    FOREIGN KEY (amal_id) REFERENCES amals(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS tasbih_items (
    id TEXT PRIMARY KEY NOT NULL,
    title_ar TEXT,
    title_en TEXT NOT NULL,
    title_bn TEXT NOT NULL,
    target_count INTEGER NOT NULL DEFAULT 33,
    is_default INTEGER NOT NULL DEFAULT 0,
    is_archived INTEGER NOT NULL DEFAULT 0,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS tasbih_logs (
    date TEXT NOT NULL,
    tasbih_id TEXT NOT NULL,
    count INTEGER NOT NULL DEFAULT 0,
    completed_rounds INTEGER NOT NULL DEFAULT 0,
    updated_at TEXT NOT NULL,
    PRIMARY KEY (date, tasbih_id),
    FOREIGN KEY (tasbih_id) REFERENCES tasbih_items(id) ON DELETE CASCADE
  );
`;

export async function seedDefaults(db: SQLite.SQLiteDatabase): Promise<void> {
  const now = getNowIsoTimestamp();

  for (const amal of DEFAULT_AMALS) {
    await db.runAsync(
      `INSERT OR IGNORE INTO amals (
        id, title_en, title_bn, category, tracking_type,
        target_value, unit_en, unit_bn, is_default, is_archived,
        sort_order, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, 0, ?, ?);`,
      [
        amal.id,
        amal.titleEn,
        amal.titleBn,
        amal.category,
        amal.trackingType,
        amal.targetValue,
        amal.unitEn,
        amal.unitBn,
        amal.sortOrder,
        now,
      ]
    );
  }

  for (const item of DEFAULT_TASBIH_ITEMS) {
    await db.runAsync(
      `INSERT OR IGNORE INTO tasbih_items (
        id, title_ar, title_en, title_bn, target_count,
        is_default, is_archived, sort_order, created_at
      ) VALUES (?, ?, ?, ?, ?, 1, 0, ?, ?);`,
      [
        item.id,
        item.titleAr,
        item.titleEn,
        item.titleBn,
        item.targetCount,
        item.sortOrder,
        now,
      ]
    );
  }
}

export async function migrateAndSeedDatabase(
  db: SQLite.SQLiteDatabase
): Promise<void> {
  const versionRow = await db.getFirstAsync<{ user_version: number }>(
    'PRAGMA user_version;'
  );
  const currentVersion = versionRow?.user_version ?? 0;

  if (currentVersion < 1) {
    await db.withTransactionAsync(async () => {
      await db.execAsync(CREATE_TABLES_SQL);
      await seedDefaults(db);
      await db.execAsync(`PRAGMA user_version = ${SCHEMA_VERSION};`);
    });
    return;
  }

  // Ensures default rows exist if tables were previously cleared without migration bump.
  await seedDefaults(db);
}
