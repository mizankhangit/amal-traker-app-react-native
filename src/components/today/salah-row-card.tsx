import {
  CloudSun,
  MoonStar,
  Sun,
  Sunrise,
  Sunset,
} from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { SalahStatusPill } from '@/components/today/salah-status-pill';
import { Badge, type BadgeProps } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Icon, type IconProps } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { normalizeLanguage } from '@/i18n';
import {
  formatClockTime,
  type ObligatoryPrayerKey,
} from '@/lib/prayer-times';
import { cn } from '@/lib/utils';
import type { SalahStatus } from '@/types/amal.types';

const PRAYER_ICONS: Record<ObligatoryPrayerKey, IconProps['as']> = {
  fajr: Sunrise,
  dhuhr: Sun,
  asr: CloudSun,
  maghrib: Sunset,
  isha: MoonStar,
};

const STATUS_BADGE_VARIANT: Record<SalahStatus, BadgeProps['variant']> = {
  jamat: 'jamat',
  performed: 'performed',
  qaza: 'qaza',
  missed: 'missed',
};

export interface SalahRowCardProps {
  prayer: ObligatoryPrayerKey;
  time: Date;
  currentStatus: SalahStatus | null;
  onSelectStatus: (status: SalahStatus) => void;
}

export function SalahRowCard({
  prayer,
  time,
  currentStatus,
  onSelectStatus,
}: SalahRowCardProps) {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(i18n.language);
  const isCompleted =
    currentStatus === 'jamat' || currentStatus === 'performed';

  return (
    <Card
      className={cn(
        'gap-3',
        isCompleted && 'border-primary/35'
      )}
    >
      <View className="flex-row items-center justify-between gap-3">
        <View className="flex-1 flex-row items-center gap-3">
          <View
            className={cn(
              'h-10 w-10 items-center justify-center rounded-pill',
              isCompleted ? 'bg-accent' : 'bg-muted'
            )}
          >
            <Icon
              as={PRAYER_ICONS[prayer]}
              size="md"
              color={isCompleted ? 'accentForeground' : 'mutedForeground'}
            />
          </View>
          <View className="flex-1 gap-0.5">
            <Text variant="cardTitle">{t(`salah.names.${prayer}`)}</Text>
            <Text numeric variant="caption">
              {formatClockTime(time, language)}
            </Text>
          </View>
        </View>

        {currentStatus ? (
          <Badge variant={STATUS_BADGE_VARIANT[currentStatus]}>
            <Text>{t(`salah.status.${currentStatus}`)}</Text>
          </Badge>
        ) : (
          <Text variant="caption">{t('salah.status.notLogged')}</Text>
        )}
      </View>

      <View className="gap-2">
        <View className="flex-row gap-2">
          <SalahStatusPill
            status="jamat"
            selected={currentStatus === 'jamat'}
            onPress={() => onSelectStatus('jamat')}
          />
          <SalahStatusPill
            status="performed"
            selected={currentStatus === 'performed'}
            onPress={() => onSelectStatus('performed')}
          />
        </View>
        <View className="flex-row gap-2">
          <SalahStatusPill
            status="qaza"
            selected={currentStatus === 'qaza'}
            onPress={() => onSelectStatus('qaza')}
          />
          <SalahStatusPill
            status="missed"
            selected={currentStatus === 'missed'}
            onPress={() => onSelectStatus('missed')}
          />
        </View>
      </View>
    </Card>
  );
}
