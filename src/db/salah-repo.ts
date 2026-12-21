import { z } from 'zod';

import { getDatabase } from '@/db/client';
import { getNowIsoTimestamp } from '@/lib/date';
import {
  localDateKeySchema,
  salahLogSchema,
  salahPrayerSchema,
  salahStatusSchema,
  type SalahLog,
  type SalahPrayer,
  type SalahStatus,
} from '@/types/amal.types';

const salahRowSchema = z.object({
  date: z.string(),
  prayer: z.string(),
  status: z.string(),
  updated_at: z.string(),
});

function mapSalahRow(raw: unknown): SalahLog {
  const row = salahRowSchema.parse(raw);
  return salahLogSchema.parse({
    date: row.date,
    prayer: row.prayer,
    status: row.status,
    updatedAt: row.updated_at,
  });
}

export async function getSalahLogsByDate(date: string): Promise<SalahLog[]> {
  const validDate = localDateKeySchema.parse(date);
  const db = await getDatabase();
  const rows = await db.getAllAsync(
    'SELECT date, prayer, status, updated_at FROM salah_logs WHERE date = ?;',
    [validDate]
  );
  return rows.map(mapSalahRow);
}

export async function getSalahLogsInRange(
  startDate: string,
  endDate: string
): Promise<SalahLog[]> {
  const validStart = localDateKeySchema.parse(startDate);
  const validEnd = localDateKeySchema.parse(endDate);
  const db = await getDatabase();
  const rows = await db.getAllAsync(
    `SELECT date, prayer, status, updated_at
     FROM salah_logs
     WHERE date >= ? AND date <= ?
     ORDER BY date ASC;`,
    [validStart, validEnd]
  );
  return rows.map(mapSalahRow);
}

export async function upsertSalahLog(
  date: string,
  prayer: SalahPrayer,
  status: SalahStatus
): Promise<SalahLog> {
  const validDate = localDateKeySchema.parse(date);
  const validPrayer = salahPrayerSchema.parse(prayer);
  const validStatus = salahStatusSchema.parse(status);
  const updatedAt = getNowIsoTimestamp();
  const db = await getDatabase();

  await db.runAsync(
    `INSERT INTO salah_logs (date, prayer, status, updated_at)
     VALUES (?, ?, ?, ?)
     ON CONFLICT(date, prayer) DO UPDATE SET
       status = excluded.status,
       updated_at = excluded.updated_at;`,
    [validDate, validPrayer, validStatus, updatedAt]
  );

  return {
    date: validDate,
    prayer: validPrayer,
    status: validStatus,
    updatedAt,
  };
}

export async function deleteSalahLog(
  date: string,
  prayer: SalahPrayer
): Promise<void> {
  const validDate = localDateKeySchema.parse(date);
  const validPrayer = salahPrayerSchema.parse(prayer);
  const db = await getDatabase();

  await db.runAsync(
    'DELETE FROM salah_logs WHERE date = ? AND prayer = ?;',
    [validDate, validPrayer]
  );
}
