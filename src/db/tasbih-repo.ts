import { z } from 'zod';

import { getDatabase } from '@/db/client';
import { getNowIsoTimestamp } from '@/lib/date';
import { createLocalId } from '@/lib/id';
import {
  localDateKeySchema,
  tasbihInputSchema,
  tasbihItemSchema,
  tasbihLogSchema,
  type TasbihInput,
  type TasbihItem,
  type TasbihLog,
} from '@/types/amal.types';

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

function mapTasbihItemRow(raw: unknown): TasbihItem {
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
}

function mapTasbihLogRow(raw: unknown): TasbihLog {
  const row = tasbihLogRowSchema.parse(raw);
  return tasbihLogSchema.parse({
    date: row.date,
    tasbihId: row.tasbih_id,
    count: row.count,
    completedRounds: row.completed_rounds,
    updatedAt: row.updated_at,
  });
}

export async function listActiveTasbihItems(): Promise<TasbihItem[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync(
    `SELECT * FROM tasbih_items
     WHERE is_archived = 0
     ORDER BY sort_order ASC, created_at ASC;`
  );
  return rows.map(mapTasbihItemRow);
}

export async function createTasbihItem(input: TasbihInput): Promise<TasbihItem> {
  const valid = tasbihInputSchema.parse(input);
  const db = await getDatabase();
  const maxOrderRow = await db.getFirstAsync<{ max_order: number | null }>(
    'SELECT MAX(sort_order) AS max_order FROM tasbih_items;'
  );
  const sortOrder = (maxOrderRow?.max_order ?? 0) + 1;
  const id = createLocalId('tasbih');
  const createdAt = getNowIsoTimestamp();
  const titleAr = valid.titleAr ?? null;

  await db.runAsync(
    `INSERT INTO tasbih_items (
      id, title_ar, title_en, title_bn, target_count,
      is_default, is_archived, sort_order, created_at
    ) VALUES (?, ?, ?, ?, ?, 0, 0, ?, ?);`,
    [
      id,
      titleAr,
      valid.titleEn,
      valid.titleBn,
      valid.targetCount,
      sortOrder,
      createdAt,
    ]
  );

  return {
    id,
    titleAr,
    titleEn: valid.titleEn,
    titleBn: valid.titleBn,
    targetCount: valid.targetCount,
    isDefault: false,
    isArchived: false,
    sortOrder,
    createdAt,
  };
}

export async function archiveTasbihItem(id: string): Promise<void> {
  const validId = z.string().min(1).max(120).parse(id);
  const db = await getDatabase();
  await db.runAsync(
    'UPDATE tasbih_items SET is_archived = 1 WHERE id = ?;',
    [validId]
  );
}

export async function getTasbihLogsByDate(date: string): Promise<TasbihLog[]> {
  const validDate = localDateKeySchema.parse(date);
  const db = await getDatabase();
  const rows = await db.getAllAsync(
    `SELECT date, tasbih_id, count, completed_rounds, updated_at
     FROM tasbih_logs
     WHERE date = ?;`,
    [validDate]
  );
  return rows.map(mapTasbihLogRow);
}

export async function getTasbihLogsInRange(
  startDate: string,
  endDate: string
): Promise<TasbihLog[]> {
  const validStart = localDateKeySchema.parse(startDate);
  const validEnd = localDateKeySchema.parse(endDate);
  const db = await getDatabase();
  const rows = await db.getAllAsync(
    `SELECT date, tasbih_id, count, completed_rounds, updated_at
     FROM tasbih_logs
     WHERE date >= ? AND date <= ?
     ORDER BY date ASC;`,
    [validStart, validEnd]
  );
  return rows.map(mapTasbihLogRow);
}

export async function upsertTasbihLog(
  date: string,
  tasbihId: string,
  count: number,
  completedRounds: number
): Promise<TasbihLog> {
  const validDate = localDateKeySchema.parse(date);
  const validTasbihId = z.string().min(1).max(120).parse(tasbihId);
  const safeCount = Math.max(0, Math.floor(count));
  const safeRounds = Math.max(0, Math.floor(completedRounds));
  const updatedAt = getNowIsoTimestamp();
  const db = await getDatabase();

  await db.runAsync(
    `INSERT INTO tasbih_logs (date, tasbih_id, count, completed_rounds, updated_at)
     VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(date, tasbih_id) DO UPDATE SET
       count = excluded.count,
       completed_rounds = excluded.completed_rounds,
       updated_at = excluded.updated_at;`,
    [validDate, validTasbihId, safeCount, safeRounds, updatedAt]
  );

  return {
    date: validDate,
    tasbihId: validTasbihId,
    count: safeCount,
    completedRounds: safeRounds,
    updatedAt,
  };
}
