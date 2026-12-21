import { parseLocalDateKey, shiftDateKey } from '@/lib/date';
import {
  FARD_PRAYERS,
  type Amal,
  type AmalLog,
  type SalahLog,
  type TasbihLog,
} from '@/types/amal.types';

export interface DaySummary {
  dateKey: string;
  fardDone: number;
  fardTotal: number;
  amalDone: number;
  amalTotal: number;
  tasbihCount: number;
  overallPercent: number;
  hasActivity: boolean;
}

export interface StreakStats {
  currentStreak: number;
  bestStreak: number;
}

export type HeatLevel = 0 | 1 | 2 | 3 | 4;

export interface MonthCell {
  key: string;
  dateKey: string | null;
  dayNumber: number | null;
  summary: DaySummary | null;
  heatLevel: HeatLevel;
}

const FARD_SET = new Set<string>(FARD_PRAYERS);

export function computeDailyBreakdown(
  dateKey: string,
  salahLogs: SalahLog[],
  activeAmals: Amal[],
  amalLogs: AmalLog[],
  tasbihLogs: TasbihLog[]
): DaySummary {
  const fardDone = salahLogs.filter(
    (log) =>
      FARD_SET.has(log.prayer) &&
      (log.status === 'jamat' || log.status === 'performed')
  ).length;
  const fardTotal = FARD_PRAYERS.length;

  const activeAmalIds = new Set(activeAmals.map((item) => item.id));
  const amalDone = amalLogs.filter(
    (log) => activeAmalIds.has(log.amalId) && log.isCompleted
  ).length;
  const amalTotal = activeAmals.length;

  const tasbihCount = tasbihLogs.reduce((sum, log) => sum + log.count, 0);

  const totalItems = fardTotal + amalTotal;
  const doneItems = fardDone + amalDone;
  const overallPercent =
    totalItems > 0 ? Math.round((doneItems / totalItems) * 100) : 0;

  const hasActivity = fardDone > 0 || amalDone > 0 || tasbihCount > 0;

  return {
    dateKey,
    fardDone,
    fardTotal,
    amalDone,
    amalTotal,
    tasbihCount,
    overallPercent,
    hasActivity,
  };
}

export function buildDaySummaries(
  startDateKey: string,
  endDateKey: string,
  salahLogs: SalahLog[],
  activeAmals: Amal[],
  amalLogs: AmalLog[],
  tasbihLogs: TasbihLog[]
): DaySummary[] {
  const salahByDate = new Map<string, SalahLog[]>();
  const amalByDate = new Map<string, AmalLog[]>();
  const tasbihByDate = new Map<string, TasbihLog[]>();

  for (const log of salahLogs) {
    const list = salahByDate.get(log.date) ?? [];
    list.push(log);
    salahByDate.set(log.date, list);
  }
  for (const log of amalLogs) {
    const list = amalByDate.get(log.date) ?? [];
    list.push(log);
    amalByDate.set(log.date, list);
  }
  for (const log of tasbihLogs) {
    const list = tasbihByDate.get(log.date) ?? [];
    list.push(log);
    tasbihByDate.set(log.date, list);
  }

  const summaries: DaySummary[] = [];
  let cursor = startDateKey;
  while (cursor <= endDateKey) {
    summaries.push(
      computeDailyBreakdown(
        cursor,
        salahByDate.get(cursor) ?? [],
        activeAmals,
        amalByDate.get(cursor) ?? [],
        tasbihByDate.get(cursor) ?? []
      )
    );
    cursor = shiftDateKey(cursor, 1);
  }

  return summaries;
}

export function computeStreaks(
  summaries: DaySummary[],
  todayKey: string
): StreakStats {
  const map = new Map<string, DaySummary>(
    summaries.map((item) => [item.dateKey, item])
  );

  // Current streak: start from today if active, otherwise give grace from yesterday.
  let currentStreak = 0;
  let cursor = map.get(todayKey)?.hasActivity
    ? todayKey
    : shiftDateKey(todayKey, -1);

  while (map.get(cursor)?.hasActivity) {
    currentStreak += 1;
    cursor = shiftDateKey(cursor, -1);
  }

  let bestStreak = 0;
  let running = 0;
  for (const day of summaries) {
    if (day.hasActivity) {
      running += 1;
      if (running > bestStreak) {
        bestStreak = running;
      }
    } else {
      running = 0;
    }
  }

  return { currentStreak, bestStreak };
}

export function getHeatLevel(summary: DaySummary | null): HeatLevel {
  if (!summary || !summary.hasActivity) {
    return 0;
  }
  if (summary.overallPercent >= 85) {
    return 4;
  }
  if (summary.overallPercent >= 60) {
    return 3;
  }
  if (summary.overallPercent >= 30) {
    return 2;
  }
  return 1;
}

export function buildMonthGrid(
  year: number,
  monthIndex: number,
  summariesByDate: Map<string, DaySummary>
): MonthCell[] {
  const firstDay = new Date(year, monthIndex, 1, 12, 0, 0, 0);
  const daysInMonth = new Date(year, monthIndex + 1, 0, 12, 0, 0, 0).getDate();
  const startWeekday = firstDay.getDay(); // 0 = Sunday

  const cells: MonthCell[] = [];
  for (let i = 0; i < startWeekday; i += 1) {
    cells.push({
      key: `empty_${year}_${monthIndex}_${i}`,
      dateKey: null,
      dayNumber: null,
      summary: null,
      heatLevel: 0,
    });
  }

  const mm = String(monthIndex + 1).padStart(2, '0');
  for (let day = 1; day <= daysInMonth; day += 1) {
    const dd = String(day).padStart(2, '0');
    const dateKey = `${year}-${mm}-${dd}`;
    const summary = summariesByDate.get(dateKey) ?? null;

    cells.push({
      key: dateKey,
      dateKey,
      dayNumber: day,
      summary,
      heatLevel: getHeatLevel(summary),
    });
  }

  // Pad trailing row so grid always divides cleanly into 7 columns.
  while (cells.length % 7 !== 0) {
    cells.push({
      key: `trail_${year}_${monthIndex}_${cells.length}`,
      dateKey: null,
      dayNumber: null,
      summary: null,
      heatLevel: 0,
    });
  }

  return cells;
}

export function getMonthKeyBounds(year: number, monthIndex: number): {
  startDateKey: string;
  endDateKey: string;
} {
  const daysInMonth = new Date(year, monthIndex + 1, 0, 12, 0, 0, 0).getDate();
  const mm = String(monthIndex + 1).padStart(2, '0');
  return {
    startDateKey: `${year}-${mm}-01`,
    endDateKey: `${year}-${mm}-${String(daysInMonth).padStart(2, '0')}`,
  };
}

export function getWeekdayIndex(dateKey: string): number {
  return parseLocalDateKey(dateKey).getDay();
}
