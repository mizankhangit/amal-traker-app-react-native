import * as React from 'react';
import { View } from 'react-native';

import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

export interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  rightAction?: React.ReactNode;
  className?: string;
}

export function ScreenHeader({
  title,
  subtitle,
  rightAction,
  className,
}: ScreenHeaderProps) {
  return (
    <View className={cn('flex-row items-center justify-between gap-3', className)}>
      <View className="flex-1 gap-0.5">
        <Text variant="title">{title}</Text>
        {subtitle ? <Text variant="muted">{subtitle}</Text> : null}
      </View>
      {rightAction ? <View className="shrink-0">{rightAction}</View> : null}
    </View>
  );
}
