import { getDocumentAsync } from 'expo-document-picker';
import { File, Paths } from 'expo-file-system';
import { isAvailableAsync, shareAsync } from 'expo-sharing';

import { getTodayDateKey } from '@/lib/date';
import {
  BACKUP_APP_ID,
  BACKUP_SCHEMA_VERSION,
  MAX_BACKUP_FILE_BYTES,
  backupEnvelopeSchema,
  type BackupEnvelope,
} from '@/types/backup.types';

export type BackupPickError =
  | 'too_large'
  | 'invalid_format'
  | 'unsupported_version'
  | 'read_failed';

export type BackupPickResult =
  | { status: 'canceled' }
  | { status: 'error'; reason: BackupPickError }
  | { status: 'ready'; backup: BackupEnvelope; fileName: string };

export type BackupExportResult =
  | { status: 'shared' }
  | { status: 'unavailable' }
  | { status: 'error' };

export async function exportBackupFile(
  envelope: BackupEnvelope,
  dialogTitle: string
): Promise<BackupExportResult> {
  try {
    const canShare = await isAvailableAsync();
    if (!canShare) {
      return { status: 'unavailable' };
    }

    const validEnvelope = backupEnvelopeSchema.parse(envelope);
    const fileName = `amal-tracker-backup-${getTodayDateKey()}.json`;
    const file = new File(Paths.cache, fileName);

    if (file.exists) {
      file.delete();
    }
    file.create();
    await file.write(JSON.stringify(validEnvelope, null, 2));

    await shareAsync(file.uri, {
      mimeType: 'application/json',
      dialogTitle,
      UTI: 'public.json',
    });

    return { status: 'shared' };
  } catch {
    return { status: 'error' };
  }
}

export async function pickAndValidateBackup(): Promise<BackupPickResult> {
  try {
    const picked = await getDocumentAsync({
      type: ['application/json', 'text/plain'],
      copyToCacheDirectory: true,
      multiple: false,
    });

    if (picked.canceled || !picked.assets || picked.assets.length === 0) {
      return { status: 'canceled' };
    }

    const asset = picked.assets[0];
    if (
      typeof asset.size === 'number' &&
      asset.size > MAX_BACKUP_FILE_BYTES
    ) {
      return { status: 'error', reason: 'too_large' };
    }

    const file = new File(asset.uri);
    if (!file.exists) {
      return { status: 'error', reason: 'read_failed' };
    }
    if (file.size > MAX_BACKUP_FILE_BYTES) {
      return { status: 'error', reason: 'too_large' };
    }

    const rawText = await file.text();
    if (rawText.length > MAX_BACKUP_FILE_BYTES) {
      return { status: 'error', reason: 'too_large' };
    }

    let parsedJson: unknown;
    try {
      parsedJson = JSON.parse(rawText);
    } catch {
      return { status: 'error', reason: 'invalid_format' };
    }

    if (
      typeof parsedJson === 'object' &&
      parsedJson !== null &&
      'app' in parsedJson &&
      parsedJson.app === BACKUP_APP_ID &&
      'schemaVersion' in parsedJson &&
      parsedJson.schemaVersion !== BACKUP_SCHEMA_VERSION
    ) {
      return { status: 'error', reason: 'unsupported_version' };
    }

    const validation = backupEnvelopeSchema.safeParse(parsedJson);
    if (!validation.success) {
      return { status: 'error', reason: 'invalid_format' };
    }

    return {
      status: 'ready',
      backup: validation.data,
      fileName: asset.name || 'backup.json',
    };
  } catch {
    return { status: 'error', reason: 'read_failed' };
  }
}
