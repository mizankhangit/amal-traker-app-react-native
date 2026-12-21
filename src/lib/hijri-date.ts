import type { AppLanguage } from '@/i18n';
import { formatNumber } from '@/lib/format';

export interface HijriDateParts {
  day: number;
  month: number; // 1–12
  year: number;
}

const JULIAN_EPOCH_OFFSET = 1948439.5;

function gregorianToJulianDay(year: number, month: number, day: number): number {
  let y = year;
  let m = month;
  if (m < 3) {
    y -= 1;
    m += 12;
  }

  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);

  return (
    Math.floor(365.25 * (y + 4716)) +
    Math.floor(30.6001 * (m + 1)) +
    day +
    b -
    1524.5
  );
}

/**
 * Pure offline Gregorian -> Hijri conversion (Kuwaiti / civil Islamic algorithm).
 * Verified exact match with Intl islamic-civil and works identically on Android Hermes & iOS.
 */
export function getHijriDate(date: Date, offsetDays = 0): HijriDateParts {
  const adjusted = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate() + offsetDays
  );
  const jd = gregorianToJulianDay(
    adjusted.getFullYear(),
    adjusted.getMonth() + 1,
    adjusted.getDate()
  );

  let l = Math.floor(jd - JULIAN_EPOCH_OFFSET) + 10632;
  const n = Math.floor((l - 1) / 10631);
  l = l - 10631 * n + 354;
  const j =
    Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17719) +
    Math.floor(l / 5670) * Math.floor((43 * l) / 15238);
  l =
    l -
    Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) -
    Math.floor(j / 16) * Math.floor((15238 * j) / 43) +
    29;
  const month = Math.floor((24 * l) / 709);
  const day = l - Math.floor((709 * month) / 24);
  const year = 30 * n + j - 30;

  return { day, month, year };
}

export function formatHijriDate(
  parts: HijriDateParts,
  monthName: string,
  language: AppLanguage
): string {
  const day = formatNumber(parts.day, language);
  const year = formatNumber(parts.year, language);
  return `${day} ${monthName} ${year}`;
}
