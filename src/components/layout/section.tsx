import * as React from 'react';
import { View } from 'react-native';

import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

export interface SectionProps {
  children: React.ReactNode;
  className?: string;
}

export function Section({ children, className }: SectionProps) {
  return <View className={cn('gap-row-gap', className)}>{children}</View>;
}

export interface SectionHeaderProps {
  title: string;
  action?: React.ReactNode;
  className?: string;
}

export function SectionHeader({ title, action, className }: SectionHeaderProps) {
  return (
    <View className={cn('flex-row items-center justify-between gap-3', className)}>
      <Text variant="section">{title}</Text>
      {action ? <View className="shrink-0">{action}</View> : null}
    </View>
  );
}
