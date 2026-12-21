import { getLocales } from 'expo-localization';
import { createInstance } from 'i18next';
import { initReactI18next } from 'react-i18next';

import bn from '@/i18n/bn.json';
import en from '@/i18n/en.json';

export type AppLanguage = 'bn' | 'en';

export const resources = {
  en: { translation: en },
  bn: { translation: bn },
} as const;

export function detectDeviceLanguage(): AppLanguage {
  const locale = getLocales()[0];
  return locale?.languageCode === 'bn' ? 'bn' : 'en';
}

export function normalizeLanguage(language?: string): AppLanguage {
  return language?.startsWith('bn') ? 'bn' : 'en';
}

const i18n = createInstance();

// Language persistence across restarts connects in Step 5 via AsyncStorage.
void i18n.use(initReactI18next).init({
  resources,
  lng: detectDeviceLanguage(),
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export async function changeAppLanguage(language: AppLanguage): Promise<void> {
  if (i18n.language !== language) {
    await i18n.changeLanguage(language);
  }
}

export default i18n;
