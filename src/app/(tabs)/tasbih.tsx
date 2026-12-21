import { CircleDot } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { ScreenContainer } from '@/components/layout/screen-container';
import { ScreenHeader } from '@/components/layout/screen-header';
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

export default function TasbihScreen() {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(i18n.language);
  const enterHeader = useSectionEnter(0);
  const enterCard = useSectionEnter(1);

  return (
    <ScreenContainer>
      <Animated.View entering={enterHeader}>
        <ScreenHeader
          title={t('tasbih.title')}
          subtitle={t('tasbih.subtitle')}
          rightAction={
            <Badge variant="muted">
              <Text>
                {t('common.stepBadge', { step: formatNumber(9, language) })}
              </Text>
            </Badge>
          }
        />
      </Animated.View>

      <Animated.View entering={enterCard}>
        <Card className="items-center py-10">
          <View className="mb-4 h-16 w-16 items-center justify-center rounded-pill bg-accent">
            <Icon as={CircleDot} size="xl" color="accentForeground" />
          </View>
          <CardHeader className="items-center">
            <CardTitle>{t('tasbih.cardTitle')}</CardTitle>
            <CardDescription className="text-center">
              {t('tasbih.cardDescription', { step: formatNumber(9, language) })}
            </CardDescription>
          </CardHeader>
        </Card>
      </Animated.View>
    </ScreenContainer>
  );
}
