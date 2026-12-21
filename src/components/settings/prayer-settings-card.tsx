import { Calendar, MapPin } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { ScrollView, View } from 'react-native';

import { AnimatedPressable } from '@/components/ui/animated-pressable';
import { Card, CardDescription, CardTitle } from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import { Switch } from '@/components/ui/switch';
import { Text } from '@/components/ui/text';
import { CITY_PRESETS } from '@/constants/cities';
import { normalizeLanguage } from '@/i18n';
import { formatNumber } from '@/lib/format';
import { cn } from '@/lib/utils';
import { useSettingsStore } from '@/store/use-settings-store';
import {
  CALCULATION_METHODS,
  MADHABS,
  type HijriOffset,
} from '@/types/settings.types';

const HIJRI_OFFSETS: readonly HijriOffset[] = [-2, -1, 0, 1, 2];

function formatOffsetLabel(offset: HijriOffset, language: 'bn' | 'en'): string {
  const digits = formatNumber(Math.abs(offset), language);
  if (offset > 0) return `+${digits}`;
  if (offset < 0) return `-${digits}`;
  return digits;
}

export function PrayerSettingsCard() {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(i18n.language);
  const settings = useSettingsStore((state) => state.settings);
  const updateSettings = useSettingsStore((state) => state.updateSettings);

  return (
    <Card className="gap-5">
      <View className="gap-2.5">
        <View className="flex-row items-center gap-2">
          <Icon as={MapPin} size="sm" color="primary" />
          <CardTitle>{t('settings.cityLabel')}</CardTitle>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerClassName="gap-2"
        >
          {CITY_PRESETS.map((city) => {
            const selected = settings.cityId === city.id;
            const label = language === 'bn' ? city.nameBn : city.nameEn;

            return (
              <AnimatedPressable
                key={city.id}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                accessibilityLabel={label}
                onPress={() => {
                  void updateSettings({ cityId: city.id });
                }}
                className={cn(
                  'min-h-touch items-center justify-center rounded-pill border px-4 py-2',
                  selected
                    ? 'border-primary bg-primary'
                    : 'border-border bg-muted'
                )}
              >
                <Text
                  className={cn(
                    'text-caption',
                    selected
                      ? 'font-ui-semibold text-primary-foreground'
                      : 'font-ui-medium text-foreground'
                  )}
                >
                  {label}
                </Text>
              </AnimatedPressable>
            );
          })}
        </ScrollView>
      </View>

      <View className="h-px bg-border" />

      <View className="gap-2.5">
        <CardTitle>{t('settings.madhabLabel')}</CardTitle>
        <View className="flex-row gap-1 rounded-pill border border-border bg-muted p-1">
          {MADHABS.map((madhab) => {
            const selected = settings.madhab === madhab;
            const label =
              madhab === 'hanafi'
                ? t('settings.madhabHanafi')
                : t('settings.madhabShafi');

            return (
              <AnimatedPressable
                key={madhab}
                accessibilityRole="radio"
                accessibilityState={{ checked: selected }}
                accessibilityLabel={label}
                onPress={() => {
                  void updateSettings({ madhab });
                }}
                className={cn(
                  'min-h-touch flex-1 items-center justify-center rounded-pill border px-3 py-2',
                  selected
                    ? 'border-border bg-card'
                    : 'border-transparent bg-transparent'
                )}
              >
                <Text
                  className={cn(
                    'text-caption',
                    selected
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
      </View>

      <View className="h-px bg-border" />

      <View className="gap-2.5">
        <CardTitle>{t('settings.methodLabel')}</CardTitle>
        <View className="flex-row flex-wrap gap-2">
          {CALCULATION_METHODS.map((method) => {
            const selected = settings.calculationMethod === method;
            const label = t(`settings.methods.${method}`);

            return (
              <AnimatedPressable
                key={method}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                accessibilityLabel={label}
                onPress={() => {
                  void updateSettings({ calculationMethod: method });
                }}
                className={cn(
                  'min-h-touch items-center justify-center rounded-pill border px-3.5 py-2',
                  selected
                    ? 'border-primary bg-accent'
                    : 'border-border bg-muted'
                )}
              >
                <Text
                  className={cn(
                    'text-caption',
                    selected
                      ? 'font-ui-semibold text-accent-foreground'
                      : 'font-ui-medium text-foreground'
                  )}
                >
                  {label}
                </Text>
              </AnimatedPressable>
            );
          })}
        </View>
      </View>

      <View className="h-px bg-border" />

      <View className="gap-2.5">
        <View className="flex-row items-center gap-2">
          <Icon as={Calendar} size="sm" color="primary" />
          <CardTitle>{t('settings.hijriOffsetLabel')}</CardTitle>
        </View>
        <CardDescription>{t('settings.hijriOffsetHint')}</CardDescription>
        <View className="flex-row gap-2">
          {HIJRI_OFFSETS.map((offset) => {
            const selected = settings.hijriOffset === offset;
            const label = formatOffsetLabel(offset, language);

            return (
              <AnimatedPressable
                key={offset}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                accessibilityLabel={label}
                onPress={() => {
                  void updateSettings({ hijriOffset: offset });
                }}
                className={cn(
                  'min-h-touch flex-1 items-center justify-center rounded-control border py-2',
                  selected
                    ? 'border-primary bg-primary'
                    : 'border-border bg-muted'
                )}
              >
                <Text
                  numeric
                  className={cn(
                    'text-body',
                    selected
                      ? 'font-ui-semibold text-primary-foreground'
                      : 'font-ui-medium text-foreground'
                  )}
                >
                  {label}
                </Text>
              </AnimatedPressable>
            );
          })}
        </View>
      </View>

      <View className="h-px bg-border" />

      <View className="flex-row items-center justify-between gap-3">
        <View className="flex-1 gap-0.5">
          <CardTitle>{t('settings.showOptionalTitle')}</CardTitle>
          <CardDescription>
            {t('settings.showOptionalDescription')}
          </CardDescription>
        </View>
        <Switch
          checked={settings.showOptionalPrayers}
          onCheckedChange={(checked) => {
            void updateSettings({ showOptionalPrayers: checked });
          }}
          accessibilityLabel={t('settings.showOptionalTitle')}
        />
      </View>
    </Card>
  );
}
