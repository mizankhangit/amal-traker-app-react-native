import AsyncStorage from '@react-native-async-storage/async-storage';

import { detectDeviceLanguage } from '@/i18n';
import { appSettingsSchema, type AppSettings } from '@/types/settings.types';

export const SETTINGS_STORAGE_KEY = '@amal_tracker/settings';

export function getDefaultSettings(): AppSettings {
  return {
    language: detectDeviceLanguage(),
    theme: 'system',
    cityId: 'dhaka',
    calculationMethod: 'karachi',
    madhab: 'hanafi',
    hijriOffset: 0,
    showOptionalPrayers: true,
    hapticsEnabled: true,
    appLockEnabled: false,
    reminders: [],
  };
}

export async function loadSettings(): Promise<AppSettings> {
  const defaults = getDefaultSettings();

  try {
    const raw = await AsyncStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) {
      return defaults;
    }

    const parsedJson: unknown = JSON.parse(raw);
    const merged =
      typeof parsedJson === 'object' && parsedJson !== null
        ? { ...defaults, ...parsedJson }
        : defaults;

    const result = appSettingsSchema.safeParse(merged);
    return result.success ? result.data : defaults;
  } catch {
    return defaults;
  }
}

export async function saveSettings(settings: AppSettings): Promise<void> {
  const valid = appSettingsSchema.parse(settings);
  await AsyncStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(valid));
}

export async function clearStoredSettings(): Promise<void> {
  await AsyncStorage.removeItem(SETTINGS_STORAGE_KEY);
}
