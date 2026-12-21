import { Check, ChevronDown, MoonStar } from 'lucide-react-native';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import Animated, {
  FadeInDown,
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
import { cn } from '@/lib/utils';
import { OPTIONAL_PRAYERS, type SalahLog, type SalahPrayer } from '@/types/amal.types';

export interface OptionalSalahSectionProps {
  logs: SalahLog[];
  onToggle: (prayer: SalahPrayer, isDone: boolean) => void;
}

export function OptionalSalahSection({
  logs,
  onToggle,
}: OptionalSalahSectionProps) {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(i18n.language);
  const reducedMotion = useReducedMotion();
  const [expanded, setExpanded] = React.useState(false);

  const rotation = useSharedValue(0);

  React.useEffect(() => {
    const target = expanded ? 180 : 0;
    rotation.set(
      reducedMotion
        ? withTiming(target, { duration: 0 })
        : withSpring(target, MOTION.spring.snappy)
    );
  }, [expanded, reducedMotion, rotation]);

  const chevronStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  const doneSet = new Set(
    logs
      .filter((log) => log.status === 'performed' || log.status === 'jamat')
      .map((log) => log.prayer)
  );
  const doneCount = OPTIONAL_PRAYERS.filter((prayer) =>
    doneSet.has(prayer)
  ).length;

  return (
    <Card className="gap-3 p-0 overflow-hidden">
      <AnimatedPressable
        accessibilityRole="button"
        accessibilityState={{ expanded }}
        accessibilityLabel={t('salah.optionalTitle')}
        onPress={() => setExpanded((prev) => !prev)}
        className="min-h-control flex-row items-center justify-between gap-3 px-card py-3.5"
      >
        <View className="flex-1 flex-row items-center gap-3">
          <View className="h-9 w-9 items-center justify-center rounded-pill bg-accent">
            <Icon as={MoonStar} size="sm" color="accentForeground" />
          </View>
          <View className="flex-1 gap-0.5">
            <Text variant="cardTitle">{t('salah.optionalTitle')}</Text>
          </View>
        </View>
        <View className="flex-row items-center gap-2">
          <Badge variant={doneCount > 0 ? 'accent' : 'muted'}>
            <Text numeric>
              {t('salah.optionalCount', {
                done: formatNumber(doneCount, language),
                total: formatNumber(OPTIONAL_PRAYERS.length, language),
              })}
            </Text>
          </Badge>
          <Animated.View style={chevronStyle}>
            <Icon as={ChevronDown} size="md" color="mutedForeground" />
          </Animated.View>
        </View>
      </AnimatedPressable>

      {expanded ? (
        <Animated.View
          entering={
            reducedMotion
              ? undefined
              : FadeInDown.duration(MOTION.duration.fast)
          }
          className="gap-2 border-t border-border px-card pb-card pt-3"
        >
          {OPTIONAL_PRAYERS.map((prayer) => {
            const isDone = doneSet.has(prayer);
            const name = t(`salah.names.${prayer}`);

            return (
              <AnimatedPressable
                key={prayer}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: isDone }}
                accessibilityLabel={t('salah.toggleOptionalLabel', {
                  prayer: name,
                })}
                onPress={() => onToggle(prayer, isDone)}
                className={cn(
                  'min-h-touch flex-row items-center justify-between gap-3 rounded-control border px-3.5 py-2.5',
                  isDone
                    ? 'border-primary/35 bg-accent'
                    : 'border-border bg-muted'
                )}
              >
                <Text
                  className={cn(
                    'text-body',
                    isDone
                      ? 'font-ui-semibold text-accent-foreground'
                      : 'font-ui-medium text-foreground'
                  )}
                >
                  {name}
                </Text>
                <View
                  className={cn(
                    'h-7 w-7 items-center justify-center rounded-pill border',
                    isDone
                      ? 'border-primary bg-primary'
                      : 'border-border bg-card'
                  )}
                >
                  {isDone ? (
                    <Icon as={Check} size="xs" color="primaryForeground" />
                  ) : null}
                </View>
              </AnimatedPressable>
            );
          })}
        </Animated.View>
      ) : null}
    </Card>
  );
}
