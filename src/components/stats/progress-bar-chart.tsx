import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { type LayoutChangeEvent, View } from 'react-native';
import Svg, { Rect } from 'react-native-svg';

import { AnimatedPressable } from '@/components/ui/animated-pressable';
import { Card } from '@/components/ui/card';
import { Text } from '@/components/ui/text';
import { STATS } from '@/constants/theme';
import { useAppTheme } from '@/hooks/use-app-theme';
import { normalizeLanguage } from '@/i18n';
import { parseLocalDateKey } from '@/lib/date';
import { formatNumber } from '@/lib/format';
import { formatShortDayDate } from '@/lib/prayer-times';
import { getWeekdayIndex, type DaySummary } from '@/lib/stats';
import { cn } from '@/lib/utils';

export interface ProgressBarChartProps {
  summaries: DaySummary[];
  range: 7 | 30;
  onChangeRange: (next: 7 | 30) => void;
}

export function ProgressBarChart({
  summaries,
  range,
  onChangeRange,
}: ProgressBarChartProps) {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(i18n.language);
  const { colors } = useAppTheme();

  const [chartWidth, setChartWidth] = React.useState(0);
  const [selectedKey, setSelectedKey] = React.useState<string | null>(null);

  const visible = summaries.slice(-range);
  const selectedDay =
    visible.find((item) => item.dateKey === selectedKey) ??
    visible[visible.length - 1] ??
    null;

  function handleLayout(event: LayoutChangeEvent) {
    setChartWidth(event.nativeEvent.layout.width);
  }

  const gap = range === 7 ? 8 : 3;
  const barCount = Math.max(1, visible.length);
  const barWidth =
    chartWidth > 0 ? Math.max(3, (chartWidth - gap * (barCount - 1)) / barCount) : 0;
  const height = STATS.barChartHeight;

  return (
    <Card className="gap-4">
      <View className="flex-row gap-1 rounded-pill border border-border bg-muted p-1">
        {([7, 30] as const).map((option) => {
          const active = range === option;
          const label = option === 7 ? t('stats.range7') : t('stats.range30');

          return (
            <AnimatedPressable
              key={option}
              accessibilityRole="radio"
              accessibilityState={{ checked: active }}
              onPress={() => {
                onChangeRange(option);
                setSelectedKey(null);
              }}
              className={cn(
                'min-h-touch flex-1 items-center justify-center rounded-pill border py-2',
                active
                  ? 'border-border bg-card'
                  : 'border-transparent bg-transparent'
              )}
            >
              <Text
                className={cn(
                  'text-caption',
                  active
                    ? 'font-ui-semibold text-primary'
                    : 'font-ui-medium text-muted-foreground'
                )}
              >
                {label}
              </Text>
            </AnimatedPressable>
          );
        })}
      </View>

      <View onLayout={handleLayout} className="w-full">
        {chartWidth > 0 ? (
          <Svg width={chartWidth} height={height}>
            {visible.map((day, index) => {
              const x = index * (barWidth + gap);
              const fillHeight =
                day.overallPercent > 0
                  ? Math.max(6, (day.overallPercent / 100) * height)
                  : 0;
              const isSelected = selectedDay?.dateKey === day.dateKey;
              const fillColor =
                day.overallPercent >= 100
                  ? colors.gold
                  : isSelected
                    ? colors.primary
                    : day.hasActivity
                      ? colors.statusPerformed
                      : colors.muted;

              return (
                <React.Fragment key={day.dateKey}>
                  <Rect
                    x={x}
                    y={0}
                    width={barWidth}
                    height={height}
                    rx={STATS.barRadius}
                    fill={colors.muted}
                    onPress={() => setSelectedKey(day.dateKey)}
                  />
                  {fillHeight > 0 ? (
                    <Rect
                      x={x}
                      y={height - fillHeight}
                      width={barWidth}
                      height={fillHeight}
                      rx={STATS.barRadius}
                      fill={fillColor}
                      onPress={() => setSelectedKey(day.dateKey)}
                    />
                  ) : null}
                </React.Fragment>
              );
            })}
          </Svg>
        ) : (
          <View style={{ height }} />
        )}
      </View>

      {range === 7 ? (
        <View className="flex-row justify-between">
          {visible.map((day) => {
            const weekday = getWeekdayIndex(day.dateKey);
            const isSelected = selectedDay?.dateKey === day.dateKey;
            return (
              <Text
                key={day.dateKey}
                className={cn(
                  'flex-1 text-center text-caption',
                  isSelected
                    ? 'font-ui-bold text-primary'
                    : 'font-ui-regular text-muted-foreground'
                )}
              >
                {t(`stats.weekdays.${weekday}`)}
              </Text>
            );
          })}
        </View>
      ) : null}

      {selectedDay ? (
        <View className="flex-row items-center justify-between gap-2 rounded-control bg-muted px-3.5 py-2.5">
          <View className="flex-1 gap-0.5">
            <Text numeric className="font-ui-semibold text-caption text-foreground">
              {formatShortDayDate(parseLocalDateKey(selectedDay.dateKey), language)}
            </Text>
            <Text numeric variant="caption">
              {t('stats.dayBreakdown', {
                salah: formatNumber(selectedDay.fardDone, language),
                amal: formatNumber(selectedDay.amalDone, language),
                amalTotal: formatNumber(selectedDay.amalTotal, language),
                zikr: formatNumber(selectedDay.tasbihCount, language),
              })}
            </Text>
          </View>
          <Text numeric className="font-ui-bold text-card-title text-primary">
            {formatNumber(selectedDay.overallPercent, language)}%
          </Text>
        </View>
      ) : null}
    </Card>
  );
}
