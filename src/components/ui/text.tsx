import * as Slot from '@rn-primitives/slot';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { Text as RNText, type TextProps as RNTextProps } from 'react-native';

import { cn } from '@/lib/utils';

export const textVariants = cva('font-ui-regular text-foreground', {
  variants: {
    variant: {
      default: 'text-body font-ui-regular',
      display: 'text-display font-ui-bold tracking-tight',
      title: 'text-title font-ui-bold tracking-tight',
      section: 'text-section font-ui-semibold',
      cardTitle: 'text-card-title font-ui-semibold',
      muted: 'text-body font-ui-regular text-muted-foreground',
      caption: 'text-caption font-ui-medium text-muted-foreground',
      label: 'text-caption font-ui-semibold uppercase tracking-wider text-muted-foreground',
    },
    numeric: {
      true: 'tabular-nums',
      false: '',
    },
  },
  defaultVariants: {
    variant: 'default',
    numeric: false,
  },
});

export const TextClassContext = React.createContext<string | undefined>(undefined);

export interface TextProps extends RNTextProps, VariantProps<typeof textVariants> {
  asChild?: boolean;
}

export function Text({
  className,
  variant,
  numeric,
  asChild = false,
  ...props
}: TextProps) {
  const textClass = React.useContext(TextClassContext);
  const Component = asChild ? Slot.Text : RNText;

  return (
    <Component
      className={cn(textVariants({ variant, numeric }), textClass, className)}
      {...props}
    />
  );
}
