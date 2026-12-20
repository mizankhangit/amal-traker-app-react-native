import * as React from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { cn } from '@/lib/utils';

export interface ScreenContainerProps {
  children: React.ReactNode;
  scroll?: boolean;
  edges?: Edge[];
  className?: string;
  contentClassName?: string;
}

export function ScreenContainer({
  children,
  scroll = true,
  edges = ['top', 'left', 'right'],
  className,
  contentClassName,
}: ScreenContainerProps) {
  return (
    <SafeAreaView
      edges={edges}
      className={cn('flex-1 bg-background', className)}
    >
      {scroll ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerClassName={cn(
            'gap-section px-screen pb-section pt-4',
            contentClassName
          )}
        >
          {children}
        </ScrollView>
      ) : (
        <View className={cn('flex-1 gap-section px-screen pb-section pt-4', contentClassName)}>
          {children}
        </View>
      )}
    </SafeAreaView>
  );
}
