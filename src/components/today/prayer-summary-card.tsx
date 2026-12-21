import { Clock, MapPin, Sunrise } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { getCityById } from '@/constants/cities';
import { useNow } from '@/hooks/use-now';
import { normalizeLanguage } from '@/i18n';
import { formatHijriDate, getHijriDate } from '@/lib/hijri-date';
import {
  computeDailyPrayerTimes,
  formatClockTime,
  formatCompactTime,
  formatCountdown,
  formatGregorianDate,
  getNextPrayerInfo,
  type ObligatoryPrayerKey,
} from '@/lib/prayer-times';
import { cn } from '@/lib/utils';
import { useSettingsStore } from '@/store/use-settings-store';

const SCHEDULE_ORDER: readonly ObligatoryPrayerKey[] = [
  'fajr',
  'dhuhr',
  'asr',
  'maghrib',
  'isha',
];

export function PrayerSummaryCard() {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(i18n.language);
  const settings = useSettingsStore((state) => state.settings);
  const now = useNow(1000);

  const city = getCityById(settings.cityId);
  const cityName = language === 'bn' ? city.nameBn : city.nameEn;

  const schedule = computeDailyPrayerTimes(
    now,
    city,
    settings.calculationMethod,
    settings.madhab
  );
  const nextPrayer = getNextPrayerInfo(
    now,
    city,
    settings.calculationMethod,
    settings.madhab
  );

  const hijriParts = getHijriDate(now, settings.hijriOffset);
  const hijriMonthName = t(`hijri.months.${hijriParts.month}`);
  const hijriLabel = `${formatHijriDate(hijriParts, hijriMonthName, language)} ${t('hijri.suffix')}`;
  const gregorianLabel = formatGregorianDate(now, language);
  const countdown = formatCountdown(nextPrayer.remainingMs, language);

  return (
    <View className="gap-4 rounded-card border border-primary bg-primary p-card">
      <View className="flex-row items-center justify-between gap-2">
        <View className="flex-row items-center gap-1.5 rounded-pill bg-primary-foreground/15 px-3 py-1">
          <Icon as={MapPin} size="xs" color="primaryForeground" />
          <Text className="font-ui-medium text-caption text-primary-foreground">
            {cityName}
          </Text>
        </View>
        <View className="flex-row items-center gap-1.5 rounded-pill bg-primary-foreground/15 px-3 py-1">
          <Icon as={Sunrise} size="xs" color="primaryForeground" />
          <Text
            numeric
            className="font-ui-medium text-caption text-primary-foreground"
          >
            {t('today.sunriseLabel')} {formatClockTime(schedule.sunrise, language)}
          </Text>
        </View>
      </View>

      <View className="gap-0.5">
        <Text className="font-ui-bold text-section text-primary-foreground">
          {hijriLabel}
        </Text>
        <Text className="font-ui-regular text-caption text-primary-foreground/80">
          {gregorianLabel}
        </Text>
      </View>

      <View className="flex-row items-center justify-between gap-3 rounded-control border border-primary-foreground/15 bg-primary-foreground/10 px-4 py-3">
        <View className="gap-0.5">
          <View className="flex-row items-center gap-1.5">
            <Icon as={Clock} size="xs" color="primaryForeground" />
            <Text className="font-ui-medium text-caption text-primary-foreground/80">
              {t('today.nextPrayerLabel')}
              {nextPrayer.isTomorrow ? ` · ${t('today.tomorrowLabel')}` : ''}
            </Text>
          </View>
          <Text className="font-ui-bold text-title text-primary-foreground">
            {t(`salah.names.${nextPrayer.prayer}`)}
          </Text>
        </View>
        <View className="items-end gap-0.5">
          <Text className="font-ui-regular text-caption text-primary-foreground/80">
            {t('today.startsIn')}
          </Text>
          <Text
            numeric
            className="font-ui-bold text-section text-primary-foreground"
          >
            {countdown}
          </Text>
        </View>
      </View>

      <View className="flex-row justify-between gap-1.5">
        {SCHEDULE_ORDER.map((prayerKey) => {
          const isNext = nextPrayer.prayer === prayerKey && !nextPrayer.isTomorrow;
          return (
            <View
              key={prayerKey}
              className={cn(
                'flex-1 items-center gap-0.5 rounded-control px-1.5 py-2',
                isNext
                  ? 'border border-primary-foreground/30 bg-primary-foreground/20'
                  : 'bg-primary-foreground/5'
              )}
            >
              <Text
                numberOfLines={1}
                className={cn(
                  'text-caption',
                  isNext
                    ? 'font-ui-semibold text-primary-foreground'
                    : 'font-ui-regular text-primary-foreground/75'
                )}
              >
                {t(`salah.names.${prayerKey}`)}
              </Text>
              <Text
                numeric
                numberOfLines={1}
                className={cn(
                  'text-caption',
                  isNext
                    ? 'font-ui-bold text-primary-foreground'
                    : 'font-ui-medium text-primary-foreground/90'
                )}
              >
                {formatCompactTime(schedule[prayerKey], language)}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}
