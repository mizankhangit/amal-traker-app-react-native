import {
  BookOpen,
  Check,
  CheckSquare,
  HeartHandshake,
  Minus,
  Moon,
  Pencil,
  Plus,
  Sparkles,
  Star,
} from 'lucide-react-native';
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
import { Icon, type IconProps } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { MOTION } from '@/constants/theme';
import { normalizeLanguage } from '@/i18n';
import { formatNumber } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { Amal, AmalCategory } from '@/types/amal.types';

const CATEGORY_ICONS: Record<AmalCategory, IconProps['as']> = {
  quran: BookOpen,
  zikr: Sparkles,
  charity: HeartHandshake,
  fasting: Moon,
  sunnah: Star,
  custom: CheckSquare,
};

export interface AmalRowCardProps {
  amal: Amal;
  value: number;
  isCompleted: boolean;
  onChangeValue: (nextValue: number) => void;
  onEdit: () => void;
}

export function AmalRowCard({
  amal,
  value,
  isCompleted,
  onChangeValue,
  onEdit,
}: AmalRowCardProps) {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(i18n.language);
  const reducedMotion = useReducedMotion();

  const title = language === 'bn' ? amal.titleBn : amal.titleEn;
  const unit = language === 'bn' ? amal.unitBn : amal.unitEn;
  const progressRatio = Math.min(1, Math.max(0, value / amal.targetValue));
  const progress = useSharedValue(progressRatio);

  React.useEffect(() => {
    progress.set(
      reducedMotion
        ? withTiming(progressRatio, { duration: 0 })
        : withSpring(progressRatio, MOTION.spring.gentle)
    );
  }, [progress, progressRatio, reducedMotion]);

  const progressBarStyle = useAnimatedStyle(() => ({
    width: `${Math.round(progress.value * 100)}%`,
  }));

  const isCounter = amal.trackingType === 'counter';

  return (
    <Card className={cn('gap-3', isCompleted && 'border-primary/35')}>
      <View className="flex-row items-center justify-between gap-3">
        <View className="flex-1 flex-row items-center gap-3">
          <View
            className={cn(
              'h-10 w-10 items-center justify-center rounded-pill',
              isCompleted ? 'bg-accent' : 'bg-muted'
            )}
          >
            <Icon
              as={CATEGORY_ICONS[amal.category]}
              size="md"
              color={isCompleted ? 'accentForeground' : 'mutedForeground'}
            />
          </View>
          <View className="flex-1 gap-0.5">
            <Text
              className={cn(
                'font-ui-semibold text-card-title',
                isCompleted ? 'text-primary' : 'text-foreground'
              )}
            >
              {title}
            </Text>
            <View className="flex-row items-center gap-2">
              <Text variant="caption">
                {t(`amal.categories.${amal.category}`)}
              </Text>
              {isCounter ? (
                <Text numeric variant="caption">
                  · {t('amal.progressOf', {
                    value: formatNumber(value, language),
                    target: formatNumber(amal.targetValue, language),
                  })}
                  {unit ? ` ${unit}` : ''}
                </Text>
              ) : null}
            </View>
          </View>
        </View>

        <View className="flex-row items-center gap-2">
          <AnimatedPressable
            accessibilityRole="button"
            accessibilityLabel={t('amal.editLabel', { title })}
            onPress={onEdit}
            className="h-10 w-10 items-center justify-center rounded-pill bg-muted"
          >
            <Icon as={Pencil} size="sm" color="mutedForeground" />
          </AnimatedPressable>

          {!isCounter ? (
            <AnimatedPressable
              accessibilityRole="checkbox"
              accessibilityState={{ checked: isCompleted }}
              accessibilityLabel={t('amal.toggleLabel', { title })}
              onPress={() => onChangeValue(isCompleted ? 0 : 1)}
              className={cn(
                'h-11 w-11 items-center justify-center rounded-pill border',
                isCompleted
                  ? 'border-primary bg-primary'
                  : 'border-border bg-muted'
              )}
            >
              {isCompleted ? (
                <Icon as={Check} size="md" color="primaryForeground" />
              ) : null}
            </AnimatedPressable>
          ) : null}
        </View>
      </View>

      {isCounter ? (
        <View className="gap-2.5">
          <View className="h-2 overflow-hidden rounded-pill bg-muted">
            <Animated.View
              style={progressBarStyle}
              className={cn(
                'h-full rounded-pill',
                isCompleted ? 'bg-status-performed' : 'bg-primary'
              )}
            />
          </View>

          <View className="flex-row items-center justify-between gap-3">
            <AnimatedPressable
              disabled={value <= 0}
              accessibilityRole="button"
              accessibilityLabel={t('amal.decrementLabel', { title })}
              onPress={() => onChangeValue(Math.max(0, value - 1))}
              className="h-11 w-11 items-center justify-center rounded-control border border-border bg-muted"
            >
              <Icon
                as={Minus}
                size="md"
                color={value <= 0 ? 'mutedForeground' : 'foreground'}
              />
            </AnimatedPressable>

            <Badge variant={isCompleted ? 'performed' : 'accent'}>
              <Text numeric>
                {t('amal.progressOf', {
                  value: formatNumber(value, language),
                  target: formatNumber(amal.targetValue, language),
                })}
                {unit ? ` ${unit}` : ''}
              </Text>
            </Badge>

            <AnimatedPressable
              accessibilityRole="button"
              accessibilityLabel={t('amal.incrementLabel', { title })}
              onPress={() => onChangeValue(value + 1)}
              className="h-11 w-11 items-center justify-center rounded-control bg-primary"
            >
              <Icon as={Plus} size="md" color="primaryForeground" />
            </AnimatedPressable>
          </View>
        </View>
      ) : null}
    </Card>
  );
}
