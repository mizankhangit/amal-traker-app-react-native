import type { ReminderSetting } from '@/types/settings.types';

export type ReminderPresetId =
  | 'morning_zikr'
  | 'quran'
  | 'evening_zikr'
  | 'muhasabah';

export interface ReminderPreset {
  id: ReminderPresetId;
  defaultHour: number;
  defaultMinute: number;
}

export const REMINDER_PRESETS: readonly ReminderPreset[] = [
  { id: 'morning_zikr', defaultHour: 6, defaultMinute: 30 },
  { id: 'quran', defaultHour: 7, defaultMinute: 30 },
  { id: 'evening_zikr', defaultHour: 17, defaultMinute: 30 },
  { id: 'muhasabah', defaultHour: 21, defaultMinute: 30 },
] as const;

export function resolveReminderSettings(
  stored: ReminderSetting[]
): ReminderSetting[] {
  const byId = new Map<string, ReminderSetting>(
    stored.map((item) => [item.id, item])
  );

  return REMINDER_PRESETS.map((preset) => {
    const existing = byId.get(preset.id);
    if (existing) {
      return existing;
    }
    return {
      id: preset.id,
      enabled: false,
      hour: preset.defaultHour,
      minute: preset.defaultMinute,
    };
  });
}

export function shiftReminderTime(
  hour: number,
  minute: number,
  deltaMinutes: number
): { hour: number; minute: number } {
  const total = (hour * 60 + minute + deltaMinutes + 1440) % 1440;
  return {
    hour: Math.floor(total / 60),
    minute: total % 60,
  };
}
