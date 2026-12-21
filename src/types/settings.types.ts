import { z } from 'zod';

export const APP_LANGUAGES = ['bn', 'en'] as const;
export const THEME_PREFERENCES = ['system', 'light', 'dark'] as const;
export const CALCULATION_METHODS = [
  'karachi',
  'mwl',
  'isna',
  'egypt',
  'umm_al_qura',
] as const;
export const MADHABS = ['hanafi', 'shafi'] as const;

export const reminderSettingSchema = z.object({
  id: z.string().min(1).max(60),
  enabled: z.boolean(),
  hour: z.number().int().min(0).max(23),
  minute: z.number().int().min(0).max(59),
});

export const appSettingsSchema = z.object({
  language: z.enum(APP_LANGUAGES),
  theme: z.enum(THEME_PREFERENCES),
  cityId: z.string().min(1).max(60),
  calculationMethod: z.enum(CALCULATION_METHODS),
  madhab: z.enum(MADHABS),
  hijriOffset: z.number().int().min(-2).max(2),
  showOptionalPrayers: z.boolean(),
  hapticsEnabled: z.boolean(),
  appLockEnabled: z.boolean(),
  reminders: z.array(reminderSettingSchema).max(20),
});

export type ThemePreference = AppSettings['theme'];
export type AppSettings = z.infer<typeof appSettingsSchema>;
export type ReminderSetting = z.infer<typeof reminderSettingSchema>;
export type CalculationMethodId = AppSettings['calculationMethod'];
export type MadhabId = AppSettings['madhab'];
export type HijriOffset = -2 | -1 | 0 | 1 | 2;
