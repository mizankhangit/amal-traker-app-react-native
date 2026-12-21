import { router } from 'expo-router';
import { Calendar, Plus, Sparkles } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { ScreenContainer } from '@/components/layout/screen-container';
import { ScreenHeader } from '@/components/layout/screen-header';
import { Section, SectionHeader } from '@/components/layout/section';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { useSectionEnter } from '@/hooks/use-section-enter';
import { normalizeLanguage } from '@/i18n';
import { formatNumber } from '@/lib/format';

export default function TodayScreen() {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(i18n.language);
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
        <Card>
          <CardHeader>
            <Badge variant="accent">
              <Icon as={Calendar} size="xs" color="accentForeground" />
              <Text>
                {t('common.stepBadge', { step: formatNumber(6, language) })}
              </Text>
            </Badge>
            <CardTitle>{t('today.prayerCardTitle')}</CardTitle>
            <CardDescription>{t('today.prayerCardDescription')}</CardDescription>
          </CardHeader>
        </Card>
      </Animated.View>

      <Animated.View entering={enterSalah}>
        <Section>
          <SectionHeader
            title={t('today.salahSection')}
            action={
              <Badge variant="muted">
                <Text>
                  {t('common.stepBadge', { step: formatNumber(7, language) })}
                </Text>
              </Badge>
            }
          />
          <Card>
            <CardContent className="gap-2 pt-0">
              <View className="flex-row flex-wrap gap-2">
                <Badge variant="jamat">
                  <Text>{t('salah.status.jamat')}</Text>
                </Badge>
                <Badge variant="performed">
                  <Text>{t('salah.status.performed')}</Text>
                </Badge>
                <Badge variant="qaza">
                  <Text>{t('salah.status.qaza')}</Text>
                </Badge>
                <Badge variant="missed">
                  <Text>{t('salah.status.missed')}</Text>
                </Badge>
              </View>
              <Text variant="muted">
                {t('today.salahDescription', { step: formatNumber(7, language) })}
              </Text>
            </CardContent>
          </Card>
        </Section>
      </Animated.View>

      <Animated.View entering={enterAmal}>
        <Section>
          <SectionHeader
            title={t('today.amalSection')}
            action={
              <Badge variant="muted">
                <Text>
                  {t('common.stepBadge', { step: formatNumber(8, language) })}
                </Text>
              </Badge>
            }
          />
          <Card>
            <CardHeader>
              <CardTitle>{t('today.amalCardTitle')}</CardTitle>
              <CardDescription>{t('today.amalCardDescription')}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="default" onPress={() => router.push('/amal-modal')}>
                <Icon as={Sparkles} size="sm" color="primaryForeground" />
                <Text>{t('today.openAmalModal')}</Text>
              </Button>
            </CardContent>
          </Card>
        </Section>
      </Animated.View>
    </ScreenContainer>
  );
}
