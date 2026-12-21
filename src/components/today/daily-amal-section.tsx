import { router } from 'expo-router';
import { Plus, Sparkles } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Section, SectionHeader } from '@/components/layout/section';
import { AmalRowCard } from '@/components/today/amal-row-card';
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
import { normalizeLanguage } from '@/i18n';
import { formatNumber } from '@/lib/format';
import { useAppDataStore } from '@/store/use-app-data-store';
import type { AmalLog } from '@/types/amal.types';

export function DailyAmalSection() {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(i18n.language);

  const amals = useAppDataStore((state) => state.amals);
  const amalLogs = useAppDataStore((state) => state.amalLogs);
  const setAmalValue = useAppDataStore((state) => state.setAmalValue);

  const logMap = new Map<string, AmalLog>(
    amalLogs.map((log) => [log.amalId, log])
  );

  const completedCount = amals.filter((amal) => {
    const log = logMap.get(amal.id);
    return Boolean(log?.isCompleted);
  }).length;

  return (
    <Section>
      <SectionHeader
        title={t('today.amalSection')}
        action={
          <View className="flex-row items-center gap-2">
            <Badge
              variant={
                amals.length > 0 && completedCount === amals.length
                  ? 'performed'
                  : 'accent'
              }
            >
              <Text numeric>
                {t('amal.countBadge', {
                  done: formatNumber(completedCount, language),
                  total: formatNumber(amals.length, language),
                })}
              </Text>
            </Badge>
            <Button
              size="icon"
              variant="accent"
              onPress={() => router.push('/amal-modal')}
              accessibilityLabel={t('today.addAmalLabel')}
            >
              <Icon as={Plus} size="md" color="accentForeground" />
            </Button>
          </View>
        }
      />

      {amals.length === 0 ? (
        <Card className="items-center py-8">
          <View className="mb-3 h-14 w-14 items-center justify-center rounded-pill bg-accent">
            <Icon as={Sparkles} size="lg" color="accentForeground" />
          </View>
          <CardHeader className="items-center">
            <CardTitle>{t('amal.emptyTitle')}</CardTitle>
            <CardDescription className="text-center">
              {t('amal.emptyDescription')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onPress={() => router.push('/amal-modal')}>
              <Icon as={Plus} size="sm" color="primaryForeground" />
              <Text>{t('amal.addButton')}</Text>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <View className="gap-row-gap">
          {amals.map((amal) => {
            const log = logMap.get(amal.id);
            const value = log?.value ?? 0;
            const isCompleted = Boolean(log?.isCompleted);

            return (
              <AmalRowCard
                key={amal.id}
                amal={amal}
                value={value}
                isCompleted={isCompleted}
                onChangeValue={(nextValue) => {
                  void setAmalValue(amal.id, nextValue, amal.targetValue);
                }}
                onEdit={() => {
                  router.push({
                    pathname: '/amal-modal',
                    params: { id: amal.id },
                  });
                }}
              />
            );
          })}
        </View>
      )}
    </Section>
  );
}
