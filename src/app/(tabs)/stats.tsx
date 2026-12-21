import { Award, Flame } from 'lucide-react-native';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { ScreenContainer } from '@/components/layout/screen-container';
import { ScreenHeader } from '@/components/layout/screen-header';
import { Section, SectionHeader } from '@/components/layout/section';
import { CalendarHeatmap } from '@/components/stats/calendar-heatmap';
import { ProgressBarChart } from '@/components/stats/progress-bar-chart';
import { Card } from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { useSectionEnter } from '@/hooks/use-section-enter';
import { normalizeLanguage } from '@/i18n';
import { getTodayDateKey, shiftDateKey } from '@/lib/date';
import { formatNumber } from '@/lib/format';
import {
  buildDaySummaries,
  computeStreaks,
  getMonthKeyBounds,
  type DaySummary,
} from '@/lib/stats';
import {
  useAppDataStore,
  type StatsRangeData,
} from '@/store/use-app-data-store';

const STREAK_LOOKBACK_DAYS = 119;

export default function StatsScreen() {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(i18n.language);

  const amals = useAppDataStore((state) => state.amals);
  const statsVersion = useAppDataStore((state) => state.statsVersion);
  const loadStatsRange = useAppDataStore((state) => state.loadStatsRange);

  const todayKey = getTodayDateKey();
  const todayDate = new Date();
  const [viewYear, setViewYear] = React.useState(todayDate.getFullYear());
  const [viewMonth, setViewMonth] = React.useState(todayDate.getMonth());
  const [range, setRange] = React.useState<7 | 30>(7);
  const [rangeData, setRangeData] = React.useState<StatsRangeData>({
    salahLogs: [],
    amalLogs: [],
    tasbihLogs: [],
  });

  const enterHeader = useSectionEnter(0);
  const enterStreaks = useSectionEnter(1);
  const enterTrend = useSectionEnter(2);
  const enterCalendar = useSectionEnter(3);

  const monthBounds = getMonthKeyBounds(viewYear, viewMonth);
  const lookbackStart = shiftDateKey(todayKey, -STREAK_LOOKBACK_DAYS);
  const fetchStart =
    monthBounds.startDateKey < lookbackStart
      ? monthBounds.startDateKey
      : lookbackStart;
  const fetchEnd =
    monthBounds.endDateKey > todayKey ? monthBounds.endDateKey : todayKey;

  React.useEffect(() => {
    let active = true;

    async function load() {
      const data = await loadStatsRange(fetchStart, fetchEnd);
      if (active) {
        setRangeData(data);
      }
    }

    void load();

    return () => {
      active = false;
    };
  }, [fetchEnd, fetchStart, loadStatsRange, statsVersion]);

  const summaries = buildDaySummaries(
    fetchStart,
    fetchEnd,
    rangeData.salahLogs,
    amals,
    rangeData.amalLogs,
    rangeData.tasbihLogs
  );

  const summariesByDate = new Map<string, DaySummary>(
    summaries.map((item) => [item.dateKey, item])
  );

  const trendSummaries = summaries.filter((item) => item.dateKey <= todayKey);
  const streaks = computeStreaks(trendSummaries, todayKey);

  const recentWindow = trendSummaries.slice(-range);
  const avgScore =
    recentWindow.length > 0
      ? Math.round(
          recentWindow.reduce((sum, item) => sum + item.overallPercent, 0) /
            recentWindow.length
        )
      : 0;
  const totalPrayers = recentWindow.reduce((sum, item) => sum + item.fardDone, 0);
  const totalZikr = recentWindow.reduce((sum, item) => sum + item.tasbihCount, 0);

  const isCurrentMonth =
    viewYear === todayDate.getFullYear() && viewMonth === todayDate.getMonth();

  function handlePrevMonth() {
    if (viewMonth === 0) {
      setViewYear((prev) => prev - 1);
      setViewMonth(11);
      return;
    }
    setViewMonth((prev) => prev - 1);
  }

  function handleNextMonth() {
    if (isCurrentMonth) {
      return;
    }
    if (viewMonth === 11) {
      setViewYear((prev) => prev + 1);
      setViewMonth(0);
      return;
    }
    setViewMonth((prev) => prev + 1);
  }

  return (
    <ScreenContainer>
      <Animated.View entering={enterHeader}>
        <ScreenHeader
          title={t('stats.title')}
          subtitle={t('stats.subtitle')}
        />
      </Animated.View>

      <Animated.View entering={enterStreaks} className="gap-row-gap">
        <View className="flex-row gap-3">
          <Card className="flex-1 gap-2">
            <View className="h-10 w-10 items-center justify-center rounded-pill bg-gold/15">
              <Icon as={Flame} size="md" color="gold" />
            </View>
            <Text variant="caption">{t('stats.currentStreak')}</Text>
            <Text numeric variant="title" className="text-foreground">
              {t('stats.daysCount', {
                count: formatNumber(streaks.currentStreak, language),
              })}
            </Text>
          </Card>

          <Card className="flex-1 gap-2">
            <View className="h-10 w-10 items-center justify-center rounded-pill bg-accent">
              <Icon as={Award} size="md" color="accentForeground" />
            </View>
            <Text variant="caption">{t('stats.bestStreak')}</Text>
            <Text numeric variant="title" className="text-foreground">
              {t('stats.daysCount', {
                count: formatNumber(streaks.bestStreak, language),
              })}
            </Text>
          </Card>
        </View>

        <View className="flex-row gap-2">
          <View className="flex-1 items-center rounded-card border border-border bg-card py-3">
            <Text variant="caption">{t('stats.avgCompletion')}</Text>
            <Text numeric className="font-ui-bold text-section text-primary">
              {formatNumber(avgScore, language)}%
            </Text>
          </View>
          <View className="flex-1 items-center rounded-card border border-border bg-card py-3">
            <Text variant="caption">{t('stats.prayersLogged')}</Text>
            <Text numeric className="font-ui-bold text-section text-foreground">
              {formatNumber(totalPrayers, language)}
            </Text>
          </View>
          <View className="flex-1 items-center rounded-card border border-border bg-card py-3">
            <Text variant="caption">{t('stats.totalZikr')}</Text>
            <Text numeric className="font-ui-bold text-section text-foreground">
              {formatNumber(totalZikr, language)}
            </Text>
          </View>
        </View>
      </Animated.View>

      <Animated.View entering={enterTrend}>
        <Section>
          <SectionHeader title={t('stats.trendSection')} />
          <ProgressBarChart
            summaries={trendSummaries}
            range={range}
            onChangeRange={setRange}
          />
        </Section>
      </Animated.View>

      <Animated.View entering={enterCalendar}>
        <Section>
          <SectionHeader title={t('stats.calendarSection')} />
          <CalendarHeatmap
            year={viewYear}
            monthIndex={viewMonth}
            todayKey={todayKey}
            canGoNext={!isCurrentMonth}
            summariesByDate={summariesByDate}
            onPrevMonth={handlePrevMonth}
            onNextMonth={handleNextMonth}
          />
        </Section>
      </Animated.View>
    </ScreenContainer>
  );
}
