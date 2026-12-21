import { BarChart3, Flame } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { ScreenContainer } from '@/components/layout/screen-container';
import { ScreenHeader } from '@/components/layout/screen-header';
import { Section, SectionHeader } from '@/components/layout/section';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { useSectionEnter } from '@/hooks/use-section-enter';
import { normalizeLanguage } from '@/i18n';
import { formatNumber } from '@/lib/format';

export default function StatsScreen() {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(i18n.language);
  const enterHeader = useSectionEnter(0);
  const enterOverview = useSectionEnter(1);

  return (
    <ScreenContainer>
      <Animated.View entering={enterHeader}>
        <ScreenHeader
          title={t('stats.title')}
          subtitle={t('stats.subtitle')}
          rightAction={
            <Badge variant="muted">
              <Text>
                {t('common.stepBadge', { step: formatNumber(10, language) })}
              </Text>
            </Badge>
          }
        />
      </Animated.View>

      <Animated.View entering={enterOverview}>
        <Section>
          <SectionHeader title={t('stats.overviewSection')} />
          <Card className="items-center py-10">
            <View className="mb-4 h-16 w-16 items-center justify-center rounded-pill bg-accent">
              <Icon as={BarChart3} size="xl" color="accentForeground" />
            </View>
            <CardHeader className="items-center">
              <Badge variant="gold" className="self-center">
                <Icon as={Flame} size="xs" color="gold" />
                <Text numeric>
                  {t('stats.streakBadge', { count: formatNumber(0, language) })}
                </Text>
              </Badge>
              <CardTitle>{t('stats.cardTitle')}</CardTitle>
              <CardDescription className="text-center">
                {t('stats.cardDescription', { step: formatNumber(10, language) })}
              </CardDescription>
            </CardHeader>
          </Card>
        </Section>
      </Animated.View>
    </ScreenContainer>
  );
}
