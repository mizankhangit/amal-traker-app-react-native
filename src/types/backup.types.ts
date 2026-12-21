import { z } from 'zod';

import {
  amalLogSchema,
  amalSchema,
  salahLogSchema,
  tasbihItemSchema,
  tasbihLogSchema,
} from '@/types/amal.types';
import { appSettingsSchema } from '@/types/settings.types';

export const BACKUP_APP_ID = 'amal-tracker' as const;
export const BACKUP_SCHEMA_VERSION = 1 as const;
export const MAX_BACKUP_FILE_BYTES = 5 * 1024 * 1024; // 5 MB safety cap

export const backupDataSchema = z.object({
  settings: appSettingsSchema,
  salahLogs: z.array(salahLogSchema).max(50000),
  amals: z.array(amalSchema).max(500),
  amalLogs: z.array(amalLogSchema).max(100000),
  tasbihItems: z.array(tasbihItemSchema).max(500),
  tasbihLogs: z.array(tasbihLogSchema).max(100000),
});

export const backupEnvelopeSchema = z.object({
  app: z.literal(BACKUP_APP_ID),
  schemaVersion: z.literal(BACKUP_SCHEMA_VERSION),
  exportedAt: z.string().min(1).max(60),
  data: backupDataSchema,
});

export type BackupData = z.infer<typeof backupDataSchema>;
export type BackupEnvelope = z.infer<typeof backupEnvelopeSchema>;
