import { router } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { AnimatedPressable } from '@/components/ui/animated-pressable';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { MOTION } from '@/constants/theme';
import { normalizeLanguage } from '@/i18n';
import { formatNumber } from '@/lib/format';
import { computeDailyBreakdown } from '@/lib/stats';
import { cn } from '@/lib/utils';
import { useAppDataStore } from '@/store/use-app-data-store';

export function TodayProgressCard() {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(i18n.language);
  const reducedMotion = useReducedMotion();

  const selectedDate = useAppDataStore((state) => state.selectedDate);
  const salahLogs = useAppDataStore((state) => state.salahLogs);
  const amals = useAppDataStore((state) => state.amals);
  const amalLogs = useAppDataStore((state) => state.amalLogs);
  const tasbihLogs = useAppDataStore((state) => state.tasbihLogs);

  const summary = computeDailyBreakdown(
    selectedDate,
    salahLogs,
    amals,
    amalLogs,
    tasbihLogs
  );

  const ratio = Math.min(1, Math.max(0, summary.overallPercent / 100));
  const progress = useSharedValue<number>(ratio);

  React.useEffect(() => {
    progress.set(
      reducedMotion
        ? withTiming(ratio, { duration: 0 })
        : withSpring(ratio, MOTION.spring.gentle)
    );
  }, [progress, ratio, reducedMotion]);

  const barStyle = useAnimatedStyle(() => ({
    width: `${Math.round(progress.value * 100)}%`,
  }));

  const isComplete = summary.overallPercent >= 100;

  return (
    <AnimatedPressable
      accessibilityRole="button"
      accessibilityLabel={t('today.viewStats')}
      onPress={() => router.push('/stats')}
    >
      <Card className={cn('gap-3', isComplete && 'border-gold/50')}>
        <View className="flex-row items-center justify-between gap-2">
          <View className="gap-0.5">
            <Text variant="cardTitle">{t('today.progressTitle')}</Text>
            <Text variant="caption">{t('today.viewStats')}</Text>
          </View>
          <View className="flex-row items-center gap-2">
            <Badge variant={isComplete ? 'gold' : 'accent'}>
              <Text numeric>{formatNumber(summary.overallPercent, language)}%</Text>
            </Badge>
            <Icon as={ChevronRight} size="sm" color="mutedForeground" />
          </View>
        </View>

        <View className="h-2.5 overflow-hidden rounded-pill bg-muted">
          <Animated.View
            style={barStyle}
            className={cn(
              'h-full rounded-pill',
              isComplete ? 'bg-gold' : 'bg-primary'
            )}
          />
        </View>

        <View className="flex-row gap-2">
          <View className="flex-1 items-center rounded-control bg-muted py-2">
            <Text variant="caption">{t('today.progressSalah')}</Text>
            <Text numeric className="font-ui-semibold text-body text-foreground">
              {formatNumber(summary.fardDone, language)}/{formatNumber(summary.fardTotal, language)}
            </Text>
          </View>
          <View className="flex-1 items-center rounded-control bg-muted py-2">
            <Text variant="caption">{t('today.progressAmal')}</Text>
            <Text numeric className="font-ui-semibold text-body text-foreground">
              {formatNumber(summary.amalDone, language)}/{formatNumber(summary.amalTotal, language)}
            </Text>
          </View>
          <View className="flex-1 items-center rounded-control bg-accent py-2">
            <Text variant="caption" className="text-accent-foreground">
              {t('today.progressZikr')}
            </Text>
            <Text numeric className="font-ui-semibold text-body text-accent-foreground">
              {formatNumber(summary.tasbihCount, language)}
            </Text>
          </View>
        </View>
      </Card>
    </AnimatedPressable>
  );
}
