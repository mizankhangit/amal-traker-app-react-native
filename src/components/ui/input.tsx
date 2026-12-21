import { TextInput, type TextInputProps } from 'react-native';

import { useAppTheme } from '@/hooks/use-app-theme';
import { cn } from '@/lib/utils';

export function Input({
  className,
  placeholderTextColor,
  ...props
}: TextInputProps) {
  const { colors } = useAppTheme();

  return (
    <TextInput
      placeholderTextColor={placeholderTextColor ?? colors.mutedForeground}
      className={cn(
        'min-h-control rounded-control border border-input bg-card px-4 py-3 font-ui-regular text-body text-foreground',
        className
      )}
      {...props}
    />
  );
}
