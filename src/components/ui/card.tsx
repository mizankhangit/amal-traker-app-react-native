import { View, type ViewProps } from 'react-native';

import { Text, TextClassContext, type TextProps } from '@/components/ui/text';
import { cn } from '@/lib/utils';

export function Card({ className, ...props }: ViewProps) {
  return (
    <TextClassContext.Provider value="text-card-foreground">
      <View
        className={cn(
          'rounded-card border border-border bg-card p-card',
          className
        )}
        {...props}
      />
    </TextClassContext.Provider>
  );
}

export function CardHeader({ className, ...props }: ViewProps) {
  return <View className={cn('gap-1', className)} {...props} />;
}

export function CardTitle({ className, ...props }: TextProps) {
  return <Text variant="cardTitle" className={className} {...props} />;
}

export function CardDescription({ className, ...props }: TextProps) {
  return <Text variant="muted" className={className} {...props} />;
}

export function CardContent({ className, ...props }: ViewProps) {
  return <View className={cn('pt-3', className)} {...props} />;
}

export function CardFooter({ className, ...props }: ViewProps) {
  return (
    <View
      className={cn('flex-row items-center gap-2 pt-4', className)}
      {...props}
    />
  );
}
