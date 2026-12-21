import {
  AndroidImportance,
  SchedulableTriggerInputTypes,
  cancelAllScheduledNotificationsAsync,
  getPermissionsAsync,
  requestPermissionsAsync,
  scheduleNotificationAsync,
  setNotificationChannelAsync,
  setNotificationHandler,
} from 'expo-notifications';
import { Platform } from 'react-native';

import type { AppLanguage } from '@/i18n';
import { localizeDigits } from '@/lib/format';
import type { ReminderSetting } from '@/types/settings.types';

const REMINDER_CHANNEL_ID = 'amal-reminders';
const IS_NATIVE = Platform.OS === 'ios' || Platform.OS === 'android';

export type ReminderTranslator = (key: string) => string;

let handlerConfigured = false;

export function configureNotificationHandler(): void {
  if (!IS_NATIVE || handlerConfigured) {
    return;
  }

  setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
  handlerConfigured = true;
}

export async function ensureNotificationChannel(): Promise<void> {
  if (Platform.OS !== 'android') {
    return;
  }

  await setNotificationChannelAsync(REMINDER_CHANNEL_ID, {
    name: 'Amal Reminders',
    importance: AndroidImportance.HIGH,
    sound: 'default',
  });
}

export async function requestNotificationPermission(): Promise<boolean> {
  if (!IS_NATIVE) {
    return false;
  }

  try {
    await ensureNotificationChannel();
    const current = await getPermissionsAsync();
    if (current.status === 'granted') {
      return true;
    }

    const requested = await requestPermissionsAsync();
    return requested.status === 'granted';
  } catch {
    return false;
  }
}

export async function syncReminderSchedules(
  reminders: ReminderSetting[],
  translate: ReminderTranslator
): Promise<boolean> {
  if (!IS_NATIVE) {
    return false;
  }

  try {
    await ensureNotificationChannel();
    await cancelAllScheduledNotificationsAsync();

    const active = reminders.filter((item) => item.enabled);
    if (active.length === 0) {
      return true;
    }

    const permission = await getPermissionsAsync();
    if (permission.status !== 'granted') {
      return false;
    }

    for (const reminder of active) {
      await scheduleNotificationAsync({
        content: {
          title: translate(`reminders.items.${reminder.id}.title`),
          body: translate(`reminders.items.${reminder.id}.body`),
          sound: 'default',
        },
        trigger: {
          type: SchedulableTriggerInputTypes.DAILY,
          hour: reminder.hour,
          minute: reminder.minute,
          channelId:
            Platform.OS === 'android' ? REMINDER_CHANNEL_ID : undefined,
        },
      });
    }

    return true;
  } catch {
    return false;
  }
}

export async function sendTestReminder(
  translate: ReminderTranslator
): Promise<boolean> {
  if (!IS_NATIVE) {
    return false;
  }

  const granted = await requestNotificationPermission();
  if (!granted) {
    return false;
  }

  try {
    await scheduleNotificationAsync({
      content: {
        title: translate('reminders.testTitle'),
        body: translate('reminders.testBody'),
        sound: 'default',
      },
      trigger: {
        type: SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: 2,
        channelId: Platform.OS === 'android' ? REMINDER_CHANNEL_ID : undefined,
      },
    });
    return true;
  } catch {
    return false;
  }
}

export function formatReminderTime(
  hour: number,
  minute: number,
  language: AppLanguage
): string {
  const period = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 === 0 ? 12 : hour % 12;
  const mm = String(minute).padStart(2, '0');
  return localizeDigits(`${displayHour}:${mm} ${period}`, language);
}
