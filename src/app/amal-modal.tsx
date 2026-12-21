import { router } from 'expo-router';
import { X } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';

import { ScreenContainer } from '@/components/layout/screen-container';
import { ScreenHeader } from '@/components/layout/screen-header';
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

export default function AmalModalScreen() {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(i18n.language);

  return (
    <ScreenContainer>
      <ScreenHeader
        title={t('amalModal.title')}
        subtitle={t('amalModal.subtitle')}
        rightAction={
          <Button
            size="icon"
            variant="secondary"
            onPress={() => router.back()}
            accessibilityLabel={t('amalModal.closeLabel')}
          >
            <Icon as={X} size="md" color="secondaryForeground" />
          </Button>
        }
      />

      <Card>
        <CardHeader>
          <Badge variant="muted">
            <Text>
              {t('common.stepBadge', { step: formatNumber(8, language) })}
            </Text>
          </Badge>
          <CardTitle>{t('amalModal.cardTitle')}</CardTitle>
          <CardDescription>
            {t('amalModal.cardDescription', { step: formatNumber(8, language) })}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="outline" onPress={() => router.back()}>
            <Text>{t('common.close')}</Text>
          </Button>
        </CardContent>
      </Card>
    </ScreenContainer>
  );
}
