import { create } from 'zustand';

import { changeAppLanguage, type AppLanguage } from '@/i18n';
import {
  clearStoredSettings,
  getDefaultSettings,
  loadSettings,
  saveSettings,
} from '@/lib/preferences';
import type { AppSettings, ThemePreference } from '@/types/settings.types';

interface SettingsState {
  settings: AppSettings;
  isHydrated: boolean;
  saveError: boolean;
  hydrateSettings: () => Promise<AppSettings>;
  updateSettings: (partial: Partial<AppSettings>) => Promise<void>;
  setLanguage: (language: AppLanguage) => Promise<void>;
  setTheme: (theme: ThemePreference) => Promise<void>;
  resetSettings: () => Promise<void>;
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
  settings: getDefaultSettings(),
  isHydrated: false,
  saveError: false,

  hydrateSettings: async () => {
    const loaded = await loadSettings();
    await changeAppLanguage(loaded.language);
    set({ settings: loaded, isHydrated: true, saveError: false });
    return loaded;
  },

  updateSettings: async (partial) => {
    const next: AppSettings = { ...get().settings, ...partial };
    set({ settings: next, saveError: false });

    try {
      await saveSettings(next);
    } catch {
      set({ saveError: true });
    }
  },

  setLanguage: async (language) => {
    await changeAppLanguage(language);
    await get().updateSettings({ language });
  },

  setTheme: async (theme) => {
    await get().updateSettings({ theme });
  },

  resetSettings: async () => {
    const defaults = getDefaultSettings();
    set({ settings: defaults, saveError: false });
    try {
      await clearStoredSettings();
      await changeAppLanguage(defaults.language);
    } catch {
      set({ saveError: true });
    }
  },
}));
