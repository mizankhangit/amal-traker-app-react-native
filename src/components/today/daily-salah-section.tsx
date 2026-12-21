import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Section, SectionHeader } from '@/components/layout/section';
import { DateSwitcher } from '@/components/today/date-switcher';
import { OptionalSalahSection } from '@/components/today/optional-salah-section';
import { SalahRowCard } from '@/components/today/salah-row-card';
import { Badge } from '@/components/ui/badge';
import { Text } from '@/components/ui/text';
import { getCityById } from '@/constants/cities';
import { normalizeLanguage } from '@/i18n';
import { parseLocalDateKey } from '@/lib/date';
import { formatNumber } from '@/lib/format';
import { computeDailyPrayerTimes } from '@/lib/prayer-times';
import { useAppDataStore } from '@/store/use-app-data-store';
import { useSettingsStore } from '@/store/use-settings-store';
import {
  FARD_PRAYERS,
  type SalahPrayer,
  type SalahStatus,
} from '@/types/amal.types';

export function DailySalahSection() {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(i18n.language);

  const selectedDate = useAppDataStore((state) => state.selectedDate);
  const salahLogs = useAppDataStore((state) => state.salahLogs);
  const setSalahStatus = useAppDataStore((state) => state.setSalahStatus);
  const clearSalahStatus = useAppDataStore((state) => state.clearSalahStatus);
  const settings = useSettingsStore((state) => state.settings);

  const city = getCityById(settings.cityId);
  const schedule = computeDailyPrayerTimes(
    parseLocalDateKey(selectedDate),
    city,
    settings.calculationMethod,
    settings.madhab
  );

  const statusMap = new Map<SalahPrayer, SalahStatus>(
    salahLogs.map((log) => [log.prayer, log.status])
  );

  const fardCompletedCount = FARD_PRAYERS.filter((prayer) => {
    const status = statusMap.get(prayer);
    return status === 'jamat' || status === 'performed';
  }).length;

  function handleSelectFardStatus(prayer: SalahPrayer, nextStatus: SalahStatus) {
    const current = statusMap.get(prayer);
    if (current === nextStatus) {
      void clearSalahStatus(prayer);
      return;
    }
    void setSalahStatus(prayer, nextStatus);
  }

  function handleToggleOptional(prayer: SalahPrayer, isDone: boolean) {
    if (isDone) {
      void clearSalahStatus(prayer);
      return;
    }
    void setSalahStatus(prayer, 'performed');
  }

  return (
    <Section>
      <SectionHeader
        title={t('today.salahSection')}
        action={
          <Badge variant={fardCompletedCount === FARD_PRAYERS.length ? 'performed' : 'accent'}>
            <Text numeric>
              {t('salah.fardCount', {
                done: formatNumber(fardCompletedCount, language),
                total: formatNumber(FARD_PRAYERS.length, language),
              })}
            </Text>
          </Badge>
        }
      />

      <DateSwitcher />

      <View className="gap-row-gap">
        {FARD_PRAYERS.map((prayer) => (
          <SalahRowCard
            key={prayer}
            prayer={prayer}
            time={schedule[prayer]}
            currentStatus={statusMap.get(prayer) ?? null}
            onSelectStatus={(status) => handleSelectFardStatus(prayer, status)}
          />
        ))}
      </View>

      {settings.showOptionalPrayers ? (
        <OptionalSalahSection
          logs={salahLogs}
          onToggle={handleToggleOptional}
        />
      ) : null}
    </Section>
  );
}
