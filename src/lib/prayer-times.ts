import {
  CalculationMethod,
  Coordinates,
  Madhab,
  PrayerTimes,
  type CalculationParameters,
} from 'adhan';
import { format } from 'date-fns';
import { bn, enUS } from 'date-fns/locale';

import type { CityPreset } from '@/constants/cities';
import type { AppLanguage } from '@/i18n';
import { localizeDigits } from '@/lib/format';
import type { CalculationMethodId, MadhabId } from '@/types/settings.types';

export type ObligatoryPrayerKey = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';

export interface DailyPrayerSchedule {
  fajr: Date;
  sunrise: Date;
  dhuhr: Date;
  asr: Date;
  maghrib: Date;
  isha: Date;
}

export interface NextPrayerInfo {
  prayer: ObligatoryPrayerKey;
  time: Date;
  remainingMs: number;
  isTomorrow: boolean;
}

function resolveCalculationParams(
  method: CalculationMethodId,
  madhab: MadhabId
): CalculationParameters {
  let params: CalculationParameters;

  switch (method) {
    case 'mwl':
      params = CalculationMethod.MuslimWorldLeague();
      break;
    case 'isna':
      params = CalculationMethod.NorthAmerica();
      break;
    case 'egypt':
      params = CalculationMethod.Egyptian();
      break;
    case 'umm_al_qura':
      params = CalculationMethod.UmmAlQura();
      break;
    case 'karachi':
    default:
      params = CalculationMethod.Karachi();
      break;
  }

  params.madhab = madhab === 'hanafi' ? Madhab.Hanafi : Madhab.Shafi;
  return params;
}

export function computeDailyPrayerTimes(
  date: Date,
  city: CityPreset,
  method: CalculationMethodId,
  madhab: MadhabId
): DailyPrayerSchedule {
  const coordinates = new Coordinates(city.latitude, city.longitude);
  const params = resolveCalculationParams(method, madhab);
  const times = new PrayerTimes(coordinates, date, params);

  return {
    fajr: times.fajr,
    sunrise: times.sunrise,
    dhuhr: times.dhuhr,
    asr: times.asr,
    maghrib: times.maghrib,
    isha: times.isha,
  };
}

export function getNextPrayerInfo(
  now: Date,
  city: CityPreset,
  method: CalculationMethodId,
  madhab: MadhabId
): NextPrayerInfo {
  const todaySchedule = computeDailyPrayerTimes(now, city, method, madhab);
  const ordered: { prayer: ObligatoryPrayerKey; time: Date }[] = [
    { prayer: 'fajr', time: todaySchedule.fajr },
    { prayer: 'dhuhr', time: todaySchedule.dhuhr },
    { prayer: 'asr', time: todaySchedule.asr },
    { prayer: 'maghrib', time: todaySchedule.maghrib },
    { prayer: 'isha', time: todaySchedule.isha },
  ];

  const upcoming = ordered.find((entry) => entry.time.getTime() > now.getTime());
  if (upcoming) {
    return {
      prayer: upcoming.prayer,
      time: upcoming.time,
      remainingMs: Math.max(0, upcoming.time.getTime() - now.getTime()),
      isTomorrow: false,
    };
  }

  // After Isha: next obligatory prayer is tomorrow's Fajr.
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const tomorrowSchedule = computeDailyPrayerTimes(tomorrow, city, method, madhab);
  return {
    prayer: 'fajr',
    time: tomorrowSchedule.fajr,
    remainingMs: Math.max(0, tomorrowSchedule.fajr.getTime() - now.getTime()),
    isTomorrow: true,
  };
}

export function formatClockTime(date: Date, language: AppLanguage): string {
  const raw = format(date, 'h:mm a');
  return localizeDigits(raw, language);
}

export function formatCompactTime(date: Date, language: AppLanguage): string {
  const raw = format(date, 'h:mm');
  return localizeDigits(raw, language);
}

export function formatCountdown(remainingMs: number, language: AppLanguage): string {
  const totalSeconds = Math.max(0, Math.floor(remainingMs / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const hh = String(hours).padStart(2, '0');
  const mm = String(minutes).padStart(2, '0');
  const ss = String(seconds).padStart(2, '0');
  return localizeDigits(`${hh}:${mm}:${ss}`, language);
}

export function formatGregorianDate(date: Date, language: AppLanguage): string {
  const locale = language === 'bn' ? bn : enUS;
  const formatted = format(date, 'EEEE, d MMMM yyyy', { locale });
  return localizeDigits(formatted, language);
}

export function formatShortDayDate(date: Date, language: AppLanguage): string {
  const locale = language === 'bn' ? bn : enUS;
  const formatted = format(date, 'EEE, d MMM', { locale });
  return localizeDigits(formatted, language);
}
