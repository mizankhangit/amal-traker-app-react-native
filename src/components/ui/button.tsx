import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import {
  AnimatedPressable,
  type AnimatedPressableProps,
} from '@/components/ui/animated-pressable';
import { TextClassContext } from '@/components/ui/text';
import { cn } from '@/lib/utils';

export const buttonVariants = cva(
  'flex-row items-center justify-center gap-2 rounded-control border border-transparent',
  {
    variants: {
      variant: {
        default: 'bg-primary',
        secondary: 'bg-secondary',
        accent: 'bg-accent',
        outline: 'border-border bg-card',
        ghost: 'bg-transparent',
        destructive: 'bg-destructive',
      },
      size: {
        default: 'min-h-control px-card py-3',
        sm: 'min-h-touch px-3.5 py-2',
        lg: 'min-h-control px-6 py-3.5',
        icon: 'min-h-touch min-w-touch p-2',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export const buttonTextVariants = cva('font-ui-semibold text-body', {
  variants: {
    variant: {
      default: 'text-primary-foreground',
      secondary: 'text-secondary-foreground',
      accent: 'text-accent-foreground',
      outline: 'text-foreground',
      ghost: 'text-foreground',
      destructive: 'text-destructive-foreground',
    },
    size: {
      default: 'text-body',
      sm: 'text-caption font-ui-semibold',
      lg: 'text-card-title font-ui-semibold',
      icon: 'text-body',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'default',
  },
});

export interface ButtonProps
  extends AnimatedPressableProps,
    VariantProps<typeof buttonVariants> {}

export function Button({
  className,
  variant,
  size,
  accessibilityRole = 'button',
  ...props
}: ButtonProps) {
  return (
    <TextClassContext.Provider value={buttonTextVariants({ variant, size })}>
      <AnimatedPressable
        accessibilityRole={accessibilityRole}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    </TextClassContext.Provider>
  );
}
