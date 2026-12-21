import { router } from 'expo-router';
import { Plus } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import Animated from 'react-native-reanimated';

import { ScreenContainer } from '@/components/layout/screen-container';
import { ScreenHeader } from '@/components/layout/screen-header';
import { DailyAmalSection } from '@/components/today/daily-amal-section';
import { DailySalahSection } from '@/components/today/daily-salah-section';
import { PrayerSummaryCard } from '@/components/today/prayer-summary-card';
import { TodayProgressCard } from '@/components/today/today-progress-card';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { useSectionEnter } from '@/hooks/use-section-enter';

export default function TodayScreen() {
  const { t } = useTranslation();
  const enterHeader = useSectionEnter(0);
  const enterSummary = useSectionEnter(1);
  const enterSalah = useSectionEnter(2);
  const enterAmal = useSectionEnter(3);

  return (
    <ScreenContainer>
      <Animated.View entering={enterHeader}>
        <ScreenHeader
          title={t('today.title')}
          subtitle={`${t('common.appName')} · ${t('common.appSubtitle')}`}
          rightAction={
            <Button
              size="icon"
              variant="accent"
              onPress={() => router.push('/amal-modal')}
              accessibilityLabel={t('today.addAmalLabel')}
            >
              <Icon as={Plus} size="md" color="accentForeground" />
            </Button>
          }
        />
      </Animated.View>

      <Animated.View entering={enterSummary}>
        <PrayerSummaryCard />
      </Animated.View>

      <Animated.View entering={enterSummary}>
        <TodayProgressCard />
      </Animated.View>

      <Animated.View entering={enterSalah}>
        <DailySalahSection />
      </Animated.View>

      <Animated.View entering={enterAmal}>
        <DailyAmalSection />
      </Animated.View>
    </ScreenContainer>
  );
}
