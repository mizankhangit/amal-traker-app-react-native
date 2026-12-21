import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { AnimatedPressable } from '@/components/ui/animated-pressable';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { normalizeLanguage } from '@/i18n';
import {
  getTodayDateKey,
  parseLocalDateKey,
  shiftDateKey,
} from '@/lib/date';
import { formatShortDayDate } from '@/lib/prayer-times';
import { cn } from '@/lib/utils';
import { useAppDataStore } from '@/store/use-app-data-store';

export function DateSwitcher() {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(i18n.language);
  const selectedDate = useAppDataStore((state) => state.selectedDate);
  const setSelectedDate = useAppDataStore((state) => state.setSelectedDate);

  const todayKey = getTodayDateKey();
  const yesterdayKey = shiftDateKey(todayKey, -1);
  const isToday = selectedDate === todayKey;
  const isYesterday = selectedDate === yesterdayKey;

  const formattedDate = formatShortDayDate(
    parseLocalDateKey(selectedDate),
    language
  );
  const primaryLabel = isToday
    ? t('dateSwitcher.today')
    : isYesterday
      ? t('dateSwitcher.yesterday')
      : formattedDate;

  return (
    <View className="gap-2">
      <View className="flex-row items-center justify-between gap-2 rounded-card border border-border bg-card p-1.5">
        <AnimatedPressable
          accessibilityRole="button"
          accessibilityLabel={t('dateSwitcher.previousDay')}
          onPress={() => {
            void setSelectedDate(shiftDateKey(selectedDate, -1));
          }}
          className="h-11 w-11 items-center justify-center rounded-control bg-muted"
        >
          <Icon as={ChevronLeft} size="md" color="foreground" />
        </AnimatedPressable>

        <View className="flex-1 items-center">
          <Text className="font-ui-semibold text-card-title text-foreground">
            {primaryLabel}
          </Text>
          {isToday || isYesterday ? (
            <Text numeric variant="caption">
              {formattedDate}
            </Text>
          ) : null}
        </View>

        <AnimatedPressable
          disabled={isToday}
          accessibilityRole="button"
          accessibilityLabel={t('dateSwitcher.nextDay')}
          onPress={() => {
            void setSelectedDate(shiftDateKey(selectedDate, 1));
          }}
          className={cn(
            'h-11 w-11 items-center justify-center rounded-control bg-muted'
          )}
        >
          <Icon
            as={ChevronRight}
            size="md"
            color={isToday ? 'mutedForeground' : 'foreground'}
          />
        </AnimatedPressable>
      </View>

      {!isToday ? (
        <AnimatedPressable
          accessibilityRole="button"
          accessibilityLabel={t('dateSwitcher.jumpToToday')}
          onPress={() => {
            void setSelectedDate(todayKey);
          }}
          className="flex-row items-center justify-center gap-1.5 self-center rounded-pill border border-border bg-accent px-4 py-1.5"
        >
          <Icon as={RotateCcw} size="xs" color="accentForeground" />
          <Text className="font-ui-semibold text-caption text-accent-foreground">
            {t('dateSwitcher.jumpToToday')}
          </Text>
        </AnimatedPressable>
      ) : null}
    </View>
  );
}
