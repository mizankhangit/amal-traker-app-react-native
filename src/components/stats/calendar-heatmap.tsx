import { format } from 'date-fns';
import { bn, enUS } from 'date-fns/locale';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { AnimatedPressable } from '@/components/ui/animated-pressable';
import { Card } from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { STATS } from '@/constants/theme';
import { normalizeLanguage } from '@/i18n';
import { parseLocalDateKey } from '@/lib/date';
import { formatNumber, localizeDigits } from '@/lib/format';
import { formatShortDayDate } from '@/lib/prayer-times';
import {
  buildMonthGrid,
  type DaySummary,
  type HeatLevel,
  type MonthCell,
} from '@/lib/stats';
import { cn } from '@/lib/utils';

const HEAT_BG_CLASSES: Record<HeatLevel, string> = {
  0: 'bg-muted',
  1: 'bg-primary/20',
  2: 'bg-primary/45',
  3: 'bg-primary/70',
  4: 'bg-primary',
};

const WEEKDAYS = [0, 1, 2, 3, 4, 5, 6] as const;

export interface CalendarHeatmapProps {
  year: number;
  monthIndex: number;
  todayKey: string;
  canGoNext: boolean;
  summariesByDate: Map<string, DaySummary>;
  onPrevMonth: () => void;
  onNextMonth: () => void;
}

function chunkIntoWeeks(cells: MonthCell[]): MonthCell[][] {
  const rows: MonthCell[][] = [];
  for (let i = 0; i < cells.length; i += 7) {
    rows.push(cells.slice(i, i + 7));
  }
  return rows;
}

export function CalendarHeatmap({
  year,
  monthIndex,
  todayKey,
  canGoNext,
  summariesByDate,
  onPrevMonth,
  onNextMonth,
}: CalendarHeatmapProps) {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(i18n.language);
  const [selectedDateKey, setSelectedDateKey] = React.useState<string | null>(
    todayKey
  );

  const monthDate = new Date(year, monthIndex, 1, 12, 0, 0, 0);
  const monthLabel = localizeDigits(
    format(monthDate, 'MMMM yyyy', { locale: language === 'bn' ? bn : enUS }),
    language
  );

  const grid = buildMonthGrid(year, monthIndex, summariesByDate);
  const weeks = chunkIntoWeeks(grid);

  const selectedSummary = selectedDateKey
    ? (summariesByDate.get(selectedDateKey) ?? null)
    : null;

  return (
    <Card className="gap-4">
      <View className="flex-row items-center justify-between gap-2">
        <AnimatedPressable
          accessibilityRole="button"
          accessibilityLabel={t('stats.prevMonth')}
          onPress={onPrevMonth}
          className="h-11 w-11 items-center justify-center rounded-control bg-muted"
        >
          <Icon as={ChevronLeft} size="md" color="foreground" />
        </AnimatedPressable>
        <Text className="font-ui-semibold text-card-title text-foreground">
          {monthLabel}
        </Text>
        <AnimatedPressable
          disabled={!canGoNext}
          accessibilityRole="button"
          accessibilityLabel={t('stats.nextMonth')}
          onPress={onNextMonth}
          className="h-11 w-11 items-center justify-center rounded-control bg-muted"
        >
          <Icon
            as={ChevronRight}
            size="md"
            color={canGoNext ? 'foreground' : 'mutedForeground'}
          />
        </AnimatedPressable>
      </View>

      <View className="flex-row gap-1.5">
        {WEEKDAYS.map((day) => (
          <Text
            key={day}
            className="flex-1 text-center font-ui-medium text-caption text-muted-foreground"
          >
            {t(`stats.weekdays.${day}`)}
          </Text>
        ))}
      </View>

      <View className="gap-1.5">
        {weeks.map((week, rowIndex) => (
          <View key={`week_${rowIndex}`} className="flex-row gap-1.5">
            {week.map((cell) => {
              if (!cell.dateKey || cell.dayNumber === null) {
                return (
                  <View
                    key={cell.key}
                    style={{ height: STATS.heatCellHeight }}
                    className="flex-1"
                  />
                );
              }

              const isToday = cell.dateKey === todayKey;
              const isSelected = cell.dateKey === selectedDateKey;
              const lightText = cell.heatLevel >= 3;

              return (
                <AnimatedPressable
                  key={cell.key}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isSelected }}
                  accessibilityLabel={cell.dateKey}
                  onPress={() => setSelectedDateKey(cell.dateKey)}
                  style={{ height: STATS.heatCellHeight }}
                  className={cn(
                    'flex-1 items-center justify-center rounded-control border',
                    HEAT_BG_CLASSES[cell.heatLevel],
                    isToday
                      ? 'border-gold'
                      : isSelected
                        ? 'border-foreground'
                        : 'border-transparent'
                  )}
                >
                  <Text
                    numeric
                    className={cn(
                      'text-caption',
                      lightText
                        ? 'font-ui-semibold text-primary-foreground'
                        : 'font-ui-medium text-foreground'
                    )}
                  >
                    {formatNumber(cell.dayNumber, language)}
                  </Text>
                </AnimatedPressable>
              );
            })}
          </View>
        ))}
      </View>

      <View className="flex-row items-center justify-end gap-1.5">
        <Text variant="caption">{t('stats.less')}</Text>
        {([0, 1, 2, 3, 4] as const).map((level) => (
          <View
            key={level}
            className={cn('h-3.5 w-3.5 rounded-sm', HEAT_BG_CLASSES[level])}
          />
        ))}
        <Text variant="caption">{t('stats.more')}</Text>
      </View>

      {selectedDateKey && selectedSummary ? (
        <View className="flex-row items-center justify-between gap-2 rounded-control bg-muted px-3.5 py-2.5">
          <View className="flex-1 gap-0.5">
            <Text numeric className="font-ui-semibold text-caption text-foreground">
              {formatShortDayDate(parseLocalDateKey(selectedDateKey), language)}
            </Text>
            <Text numeric variant="caption">
              {t('stats.dayBreakdown', {
                salah: formatNumber(selectedSummary.fardDone, language),
                amal: formatNumber(selectedSummary.amalDone, language),
                amalTotal: formatNumber(selectedSummary.amalTotal, language),
                zikr: formatNumber(selectedSummary.tasbihCount, language),
              })}
            </Text>
          </View>
          <Text numeric className="font-ui-bold text-card-title text-primary">
            {formatNumber(selectedSummary.overallPercent, language)}%
          </Text>
        </View>
      ) : (
        <Text variant="caption" className="text-center">
          {t('stats.tapDayHint')}
        </Text>
      )}
    </Card>
  );
}
