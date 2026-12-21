import { z } from 'zod';

import { getDatabase } from '@/db/client';
import {
  amalLogSchema,
  amalSchema,
  salahLogSchema,
  tasbihItemSchema,
  tasbihLogSchema,
  type Amal,
  type AmalLog,
  type SalahLog,
  type TasbihItem,
  type TasbihLog,
} from '@/types/amal.types';
import { backupDataSchema, type BackupData } from '@/types/backup.types';

const salahRowSchema = z.object({
  date: z.string(),
  prayer: z.string(),
  status: z.string(),
  updated_at: z.string(),
});

const amalRowSchema = z.object({
  id: z.string(),
  title_en: z.string(),
  title_bn: z.string(),
  category: z.string(),
  tracking_type: z.string(),
  target_value: z.number(),
  unit_en: z.string().nullable(),
  unit_bn: z.string().nullable(),
  is_default: z.number(),
  is_archived: z.number(),
  sort_order: z.number(),
  created_at: z.string(),
});

const amalLogRowSchema = z.object({
  date: z.string(),
  amal_id: z.string(),
  value: z.number(),
  is_completed: z.number(),
  updated_at: z.string(),
});

const tasbihItemRowSchema = z.object({
  id: z.string(),
  title_ar: z.string().nullable(),
  title_en: z.string(),
  title_bn: z.string(),
  target_count: z.number(),
  is_default: z.number(),
  is_archived: z.number(),
  sort_order: z.number(),
  created_at: z.string(),
});

const tasbihLogRowSchema = z.object({
  date: z.string(),
  tasbih_id: z.string(),
  count: z.number(),
  completed_rounds: z.number(),
  updated_at: z.string(),
});

export interface DatabaseBackupPayload {
  salahLogs: SalahLog[];
  amals: Amal[];
  amalLogs: AmalLog[];
  tasbihItems: TasbihItem[];
  tasbihLogs: TasbihLog[];
}

export async function exportDatabaseTables(): Promise<DatabaseBackupPayload> {
  const db = await getDatabase();
  const [salahRows, amalRows, amalLogRows, tasbihRows, tasbihLogRows] =
    await Promise.all([
      db.getAllAsync('SELECT date, prayer, status, updated_at FROM salah_logs;'),
      db.getAllAsync('SELECT * FROM amals ORDER BY sort_order ASC, created_at ASC;'),
      db.getAllAsync('SELECT date, amal_id, value, is_completed, updated_at FROM amal_logs;'),
      db.getAllAsync('SELECT * FROM tasbih_items ORDER BY sort_order ASC, created_at ASC;'),
      db.getAllAsync(
        'SELECT date, tasbih_id, count, completed_rounds, updated_at FROM tasbih_logs;'
      ),
    ]);

  return {
    salahLogs: salahRows.map((raw) => {
      const row = salahRowSchema.parse(raw);
      return salahLogSchema.parse({
        date: row.date,
        prayer: row.prayer,
        status: row.status,
        updatedAt: row.updated_at,
      });
    }),
    amals: amalRows.map((raw) => {
      const row = amalRowSchema.parse(raw);
      return amalSchema.parse({
        id: row.id,
        titleEn: row.title_en,
        titleBn: row.title_bn,
        category: row.category,
        trackingType: row.tracking_type,
        targetValue: row.target_value,
        unitEn: row.unit_en,
        unitBn: row.unit_bn,
        isDefault: row.is_default === 1,
        isArchived: row.is_archived === 1,
        sortOrder: row.sort_order,
        createdAt: row.created_at,
      });
    }),
    amalLogs: amalLogRows.map((raw) => {
      const row = amalLogRowSchema.parse(raw);
      return amalLogSchema.parse({
        date: row.date,
        amalId: row.amal_id,
        value: row.value,
        isCompleted: row.is_completed === 1,
        updatedAt: row.updated_at,
      });
    }),
    tasbihItems: tasbihRows.map((raw) => {
      const row = tasbihItemRowSchema.parse(raw);
      return tasbihItemSchema.parse({
        id: row.id,
        titleAr: row.title_ar,
        titleEn: row.title_en,
        titleBn: row.title_bn,
        targetCount: row.target_count,
        isDefault: row.is_default === 1,
        isArchived: row.is_archived === 1,
        sortOrder: row.sort_order,
        createdAt: row.created_at,
      });
    }),
    tasbihLogs: tasbihLogRows.map((raw) => {
      const row = tasbihLogRowSchema.parse(raw);
      return tasbihLogSchema.parse({
        date: row.date,
        tasbihId: row.tasbih_id,
        count: row.count,
        completedRounds: row.completed_rounds,
        updatedAt: row.updated_at,
      });
    }),
  };
}

export async function restoreDatabaseTables(data: BackupData): Promise<void> {
  const valid = backupDataSchema.parse(data);
  const db = await getDatabase();

  // Atomic transaction: if any insert fails (including FK violations), SQLite rolls back completely.
  await db.withTransactionAsync(async () => {
    await db.execAsync(`
      DELETE FROM salah_logs;
      DELETE FROM amal_logs;
      DELETE FROM tasbih_logs;
      DELETE FROM amals;
      DELETE FROM tasbih_items;
    `);

    for (const amal of valid.amals) {
      await db.runAsync(
        `INSERT INTO amals (
          id, title_en, title_bn, category, tracking_type,
          target_value, unit_en, unit_bn, is_default, is_archived,
          sort_order, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);`,
        [
          amal.id,
          amal.titleEn,
          amal.titleBn,
          amal.category,
          amal.trackingType,
          amal.targetValue,
          amal.unitEn,
          amal.unitBn,
          amal.isDefault ? 1 : 0,
          amal.isArchived ? 1 : 0,
          amal.sortOrder,
          amal.createdAt,
        ]
      );
    }

    for (const item of valid.tasbihItems) {
      await db.runAsync(
        `INSERT INTO tasbih_items (
          id, title_ar, title_en, title_bn, target_count,
          is_default, is_archived, sort_order, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);`,
        [
          item.id,
          item.titleAr,
          item.titleEn,
          item.titleBn,
          item.targetCount,
          item.isDefault ? 1 : 0,
          item.isArchived ? 1 : 0,
          item.sortOrder,
          item.createdAt,
        ]
      );
    }

    for (const log of valid.salahLogs) {
      await db.runAsync(
        'INSERT INTO salah_logs (date, prayer, status, updated_at) VALUES (?, ?, ?, ?);',
        [log.date, log.prayer, log.status, log.updatedAt]
      );
    }

    for (const log of valid.amalLogs) {
      await db.runAsync(
        'INSERT INTO amal_logs (date, amal_id, value, is_completed, updated_at) VALUES (?, ?, ?, ?, ?);',
        [
          log.date,
          log.amalId,
          log.value,
          log.isCompleted ? 1 : 0,
          log.updatedAt,
        ]
      );
    }

    for (const log of valid.tasbihLogs) {
      await db.runAsync(
        'INSERT INTO tasbih_logs (date, tasbih_id, count, completed_rounds, updated_at) VALUES (?, ?, ?, ?, ?);',
        [log.date, log.tasbihId, log.count, log.completedRounds, log.updatedAt]
      );
    }
  });
}
