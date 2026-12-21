import { z } from 'zod';

import { getDatabase } from '@/db/client';
import { getNowIsoTimestamp } from '@/lib/date';
import { createLocalId } from '@/lib/id';
import {
  amalInputSchema,
  amalLogSchema,
  amalSchema,
  localDateKeySchema,
  type Amal,
  type AmalInput,
  type AmalLog,
} from '@/types/amal.types';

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

function mapAmalRow(raw: unknown): Amal {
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
}

function mapAmalLogRow(raw: unknown): AmalLog {
  const row = amalLogRowSchema.parse(raw);
  return amalLogSchema.parse({
    date: row.date,
    amalId: row.amal_id,
    value: row.value,
    isCompleted: row.is_completed === 1,
    updatedAt: row.updated_at,
  });
}

export async function listActiveAmals(): Promise<Amal[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync(
    `SELECT * FROM amals
     WHERE is_archived = 0
     ORDER BY sort_order ASC, created_at ASC;`
  );
  return rows.map(mapAmalRow);
}

export async function listAllAmals(): Promise<Amal[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync(
    'SELECT * FROM amals ORDER BY sort_order ASC, created_at ASC;'
  );
  return rows.map(mapAmalRow);
}

export async function createAmal(input: AmalInput): Promise<Amal> {
  const valid = amalInputSchema.parse(input);
  const db = await getDatabase();
  const maxOrderRow = await db.getFirstAsync<{ max_order: number | null }>(
    'SELECT MAX(sort_order) AS max_order FROM amals;'
  );
  const sortOrder = (maxOrderRow?.max_order ?? 0) + 1;
  const id = createLocalId('amal');
  const createdAt = getNowIsoTimestamp();
  const unitEn = valid.unitEn ?? null;
  const unitBn = valid.unitBn ?? null;

  await db.runAsync(
    `INSERT INTO amals (
      id, title_en, title_bn, category, tracking_type,
      target_value, unit_en, unit_bn, is_default, is_archived,
      sort_order, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, 0, ?, ?);`,
    [
      id,
      valid.titleEn,
      valid.titleBn,
      valid.category,
      valid.trackingType,
      valid.targetValue,
      unitEn,
      unitBn,
      sortOrder,
      createdAt,
    ]
  );

  return {
    id,
    titleEn: valid.titleEn,
    titleBn: valid.titleBn,
    category: valid.category,
    trackingType: valid.trackingType,
    targetValue: valid.targetValue,
    unitEn,
    unitBn,
    isDefault: false,
    isArchived: false,
    sortOrder,
    createdAt,
  };
}

export async function updateAmal(id: string, input: AmalInput): Promise<void> {
  const valid = amalInputSchema.parse(input);
  const validId = z.string().min(1).max(120).parse(id);
  const db = await getDatabase();

  await db.runAsync(
    `UPDATE amals
     SET title_en = ?, title_bn = ?, category = ?, tracking_type = ?,
         target_value = ?, unit_en = ?, unit_bn = ?
     WHERE id = ?;`,
    [
      valid.titleEn,
      valid.titleBn,
      valid.category,
      valid.trackingType,
      valid.targetValue,
      valid.unitEn ?? null,
      valid.unitBn ?? null,
      validId,
    ]
  );
}

export async function archiveAmal(id: string): Promise<void> {
  const validId = z.string().min(1).max(120).parse(id);
  const db = await getDatabase();
  await db.runAsync('UPDATE amals SET is_archived = 1 WHERE id = ?;', [validId]);
}

export async function getAmalLogsByDate(date: string): Promise<AmalLog[]> {
  const validDate = localDateKeySchema.parse(date);
  const db = await getDatabase();
  const rows = await db.getAllAsync(
    'SELECT date, amal_id, value, is_completed, updated_at FROM amal_logs WHERE date = ?;',
    [validDate]
  );
  return rows.map(mapAmalLogRow);
}

export async function getAmalLogsInRange(
  startDate: string,
  endDate: string
): Promise<AmalLog[]> {
  const validStart = localDateKeySchema.parse(startDate);
  const validEnd = localDateKeySchema.parse(endDate);
  const db = await getDatabase();
  const rows = await db.getAllAsync(
    `SELECT date, amal_id, value, is_completed, updated_at
     FROM amal_logs
     WHERE date >= ? AND date <= ?
     ORDER BY date ASC;`,
    [validStart, validEnd]
  );
  return rows.map(mapAmalLogRow);
}

export async function upsertAmalLog(
  date: string,
  amalId: string,
  value: number,
  targetValue: number
): Promise<AmalLog> {
  const validDate = localDateKeySchema.parse(date);
  const validAmalId = z.string().min(1).max(120).parse(amalId);
  const safeValue = Math.max(0, Math.floor(value));
  const safeTarget = Math.max(1, Math.floor(targetValue));
  const isCompleted = safeValue >= safeTarget;
  const updatedAt = getNowIsoTimestamp();
  const db = await getDatabase();

  await db.runAsync(
    `INSERT INTO amal_logs (date, amal_id, value, is_completed, updated_at)
     VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(date, amal_id) DO UPDATE SET
       value = excluded.value,
       is_completed = excluded.is_completed,
       updated_at = excluded.updated_at;`,
    [validDate, validAmalId, safeValue, isCompleted ? 1 : 0, updatedAt]
  );

  return {
    date: validDate,
    amalId: validAmalId,
    value: safeValue,
    isCompleted,
    updatedAt,
  };
}
