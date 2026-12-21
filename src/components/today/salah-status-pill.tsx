import { cva } from 'class-variance-authority';
import { Check, Clock3, Users, X } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { AnimatedPressable } from '@/components/ui/animated-pressable';
import { Icon, type IconColorToken, type IconProps } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';
import type { SalahStatus } from '@/types/amal.types';

const STATUS_META: Record<
  SalahStatus,
  { icon: IconProps['as']; inactiveDotClass: string; activeIconColor: IconColorToken }
> = {
  jamat: {
    icon: Users,
    inactiveDotClass: 'bg-status-jamat',
    activeIconColor: 'primaryForeground',
  },
  performed: {
    icon: Check,
    inactiveDotClass: 'bg-status-performed',
    activeIconColor: 'primaryForeground',
  },
  qaza: {
    icon: Clock3,
    inactiveDotClass: 'bg-status-qaza',
    activeIconColor: 'primaryForeground',
  },
  missed: {
    icon: X,
    inactiveDotClass: 'bg-status-missed',
    activeIconColor: 'primaryForeground',
  },
};

const pillVariants = cva(
  'min-h-touch flex-1 flex-row items-center justify-center gap-2 rounded-control border px-3 py-2',
  {
    variants: {
      status: {
        jamat: '',
        performed: '',
        qaza: '',
        missed: '',
      },
      selected: {
        true: 'border-transparent',
        false: 'border-border bg-muted',
      },
    },
    compoundVariants: [
      { status: 'jamat', selected: true, className: 'bg-status-jamat' },
      { status: 'performed', selected: true, className: 'bg-status-performed' },
      { status: 'qaza', selected: true, className: 'bg-status-qaza' },
      { status: 'missed', selected: true, className: 'bg-status-missed' },
    ],
  }
);

export interface SalahStatusPillProps {
  status: SalahStatus;
  selected: boolean;
  onPress: () => void;
}

export function SalahStatusPill({
  status,
  selected,
  onPress,
}: SalahStatusPillProps) {
  const { t } = useTranslation();
  const meta = STATUS_META[status];
  const label = t(`salah.status.${status}`);

  return (
    <AnimatedPressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={label}
      onPress={onPress}
      className={cn(pillVariants({ status, selected }))}
    >
      {selected ? (
        <Icon as={meta.icon} size="xs" color={meta.activeIconColor} />
      ) : (
        <View className={cn('h-2 w-2 rounded-pill', meta.inactiveDotClass)} />
      )}
      <Text
        numberOfLines={1}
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
}
