import { Download, Trash2, Upload } from 'lucide-react-native';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { useAppTheme } from '@/hooks/use-app-theme';
import { changeAppLanguage, normalizeLanguage } from '@/i18n';
import {
  exportBackupFile,
  pickAndValidateBackup,
  type BackupPickError,
} from '@/lib/backup';
import { getNowIsoTimestamp } from '@/lib/date';
import { formatNumber } from '@/lib/format';
import { syncReminderSchedules } from '@/lib/notifications';
import { useAppDataStore } from '@/store/use-app-data-store';
import { useSettingsStore } from '@/store/use-settings-store';
import {
  BACKUP_APP_ID,
  BACKUP_SCHEMA_VERSION,
  type BackupEnvelope,
} from '@/types/backup.types';

interface PendingRestore {
  backup: BackupEnvelope;
  fileName: string;
}

type FeedbackState =
  | { kind: 'success'; message: string }
  | { kind: 'error'; message: string }
  | null;

export function BackupDataCard() {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(i18n.language);
  const { setColorScheme } = useAppTheme();

  const settings = useSettingsStore((state) => state.settings);
  const updateSettings = useSettingsStore((state) => state.updateSettings);
  const resetSettings = useSettingsStore((state) => state.resetSettings);

  const exportBackupData = useAppDataStore((state) => state.exportBackupData);
  const restoreBackupData = useAppDataStore((state) => state.restoreBackupData);
  const resetAllData = useAppDataStore((state) => state.resetAllData);

  const [busy, setBusy] = React.useState(false);
  const [feedback, setFeedback] = React.useState<FeedbackState>(null);
  const [pendingRestore, setPendingRestore] =
    React.useState<PendingRestore | null>(null);
  const [confirmReset, setConfirmReset] = React.useState(false);

  function mapPickError(reason: BackupPickError): string {
    switch (reason) {
      case 'too_large':
        return t('backup.errorTooLarge');
      case 'unsupported_version':
        return t('backup.errorUnsupportedVersion');
      case 'invalid_format':
        return t('backup.errorInvalidFormat');
      case 'read_failed':
      default:
        return t('backup.errorReadFailed');
    }
  }

  async function handleExport() {
    setBusy(true);
    setFeedback(null);
    setConfirmReset(false);
    setPendingRestore(null);

    try {
      const dbPayload = await exportBackupData();
      const envelope: BackupEnvelope = {
        app: BACKUP_APP_ID,
        schemaVersion: BACKUP_SCHEMA_VERSION,
        exportedAt: getNowIsoTimestamp(),
        data: {
          settings,
          ...dbPayload,
        },
      };

      const result = await exportBackupFile(envelope, t('backup.shareTitle'));
      if (result.status === 'shared') {
        setFeedback({ kind: 'success', message: t('backup.exportSuccess') });
      } else if (result.status === 'unavailable') {
        setFeedback({
          kind: 'error',
          message: t('backup.sharingUnavailable'),
        });
      } else {
        setFeedback({ kind: 'error', message: t('backup.exportError') });
      }
    } catch {
      setFeedback({ kind: 'error', message: t('backup.exportError') });
    } finally {
      setBusy(false);
    }
  }

  async function handlePickRestore() {
    setBusy(true);
    setFeedback(null);
    setConfirmReset(false);

    try {
      const picked = await pickAndValidateBackup();
      if (picked.status === 'canceled') {
        return;
      }
      if (picked.status === 'error') {
        setFeedback({ kind: 'error', message: mapPickError(picked.reason) });
        return;
      }
      setPendingRestore({
        backup: picked.backup,
        fileName: picked.fileName,
      });
    } finally {
      setBusy(false);
    }
  }

  async function handleConfirmRestore() {
    if (!pendingRestore) {
      return;
    }

    setBusy(true);
    setFeedback(null);

    try {
      const { data } = pendingRestore.backup;
      await restoreBackupData(data);
      await updateSettings(data.settings);
      await changeAppLanguage(data.settings.language);
      setColorScheme(data.settings.theme);
      await syncReminderSchedules(data.settings.reminders, (key) => t(key));

      setPendingRestore(null);
      setFeedback({ kind: 'success', message: t('backup.restoreSuccess') });
    } catch {
      setFeedback({ kind: 'error', message: t('backup.restoreError') });
    } finally {
      setBusy(false);
    }
  }

  async function handleConfirmResetAll() {
    setBusy(true);
    setFeedback(null);

    try {
      await resetAllData();
      await resetSettings();
      await syncReminderSchedules([], (key) => t(key));
      setColorScheme('system');
      setConfirmReset(false);
      setPendingRestore(null);
      setFeedback({ kind: 'success', message: t('backup.resetSuccess') });
    } catch {
      setFeedback({ kind: 'error', message: t('backup.resetError') });
    } finally {
      setBusy(false);
    }
  }

  return (
    <View className="gap-row-gap">
      <Card className="gap-4">
        <View className="gap-0.5">
          <CardTitle>{t('backup.cardTitle')}</CardTitle>
          <CardDescription>{t('backup.cardDescription')}</CardDescription>
        </View>

        <View className="gap-3">
          <Button
            variant="default"
            disabled={busy}
            onPress={() => {
              void handleExport();
            }}
          >
            <Icon as={Download} size="sm" color="primaryForeground" />
            <Text>{t('backup.exportButton')}</Text>
          </Button>
          <Button
            variant="outline"
            disabled={busy}
            onPress={() => {
              void handlePickRestore();
            }}
          >
            <Icon as={Upload} size="sm" color="foreground" />
            <Text>{t('backup.importButton')}</Text>
          </Button>
        </View>

        {feedback ? (
          <View
            className={
              feedback.kind === 'success'
                ? 'rounded-control border border-primary/30 bg-accent px-3.5 py-2.5'
                : 'rounded-control border border-destructive/35 bg-destructive/10 px-3.5 py-2.5'
            }
          >
            <Text
              className={
                feedback.kind === 'success'
                  ? 'text-caption text-accent-foreground'
                  : 'text-caption text-destructive'
              }
            >
              {feedback.message}
            </Text>
          </View>
        ) : null}

        {pendingRestore ? (
          <Card className="border-primary/35 bg-accent/40">
            <CardHeader>
              <CardTitle>{t('backup.restoreConfirmTitle')}</CardTitle>
              <CardDescription>
                {t('backup.restoreConfirmSummary', {
                  file: pendingRestore.fileName,
                  salah: formatNumber(
                    pendingRestore.backup.data.salahLogs.length,
                    language
                  ),
                  amals: formatNumber(
                    pendingRestore.backup.data.amals.length,
                    language
                  ),
                  tasbih: formatNumber(
                    pendingRestore.backup.data.tasbihLogs.length,
                    language
                  ),
                })}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-row gap-3">
              <Button
                variant="outline"
                className="flex-1"
                disabled={busy}
                onPress={() => setPendingRestore(null)}
              >
                <Text>{t('backup.cancel')}</Text>
              </Button>
              <Button
                variant="default"
                className="flex-1"
                disabled={busy}
                onPress={() => {
                  void handleConfirmRestore();
                }}
              >
                <Text>{t('backup.restoreConfirmAction')}</Text>
              </Button>
            </CardContent>
          </Card>
        ) : null}
      </Card>

      {confirmReset ? (
        <Card className="border-destructive/35 bg-destructive/10">
          <CardHeader>
            <CardTitle>{t('backup.resetConfirmTitle')}</CardTitle>
            <CardDescription>
              {t('backup.resetConfirmDescription')}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-row gap-3">
            <Button
              variant="outline"
              className="flex-1"
              disabled={busy}
              onPress={() => setConfirmReset(false)}
            >
              <Text>{t('backup.cancel')}</Text>
            </Button>
            <Button
              variant="destructive"
              className="flex-1"
              disabled={busy}
              onPress={() => {
                void handleConfirmResetAll();
              }}
            >
              <Text>{t('backup.resetConfirmAction')}</Text>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Button
          variant="outline"
          disabled={busy}
          onPress={() => {
            setConfirmReset(true);
            setPendingRestore(null);
            setFeedback(null);
          }}
        >
          <Icon as={Trash2} size="sm" color="destructive" />
          <Text className="text-destructive">{t('backup.resetButton')}</Text>
        </Button>
      )}
    </View>
  );
}
