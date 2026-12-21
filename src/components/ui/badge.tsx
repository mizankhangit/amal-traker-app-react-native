import { cva, type VariantProps } from 'class-variance-authority';
import { View, type ViewProps } from 'react-native';

import { TextClassContext } from '@/components/ui/text';
import { cn } from '@/lib/utils';

export const badgeVariants = cva(
  'flex-row items-center self-start gap-1.5 rounded-pill border px-3 py-1',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-primary',
        accent: 'border-transparent bg-accent',
        gold: 'border-transparent bg-gold/15',
        muted: 'border-transparent bg-muted',
        outline: 'border-border bg-transparent',
        jamat: 'border-transparent bg-status-jamat/15',
        performed: 'border-transparent bg-status-performed/15',
        qaza: 'border-transparent bg-status-qaza/15',
        missed: 'border-transparent bg-status-missed/15',
      },
    },
    defaultVariants: {
      variant: 'accent',
    },
  }
);

export const badgeTextVariants = cva('text-caption font-ui-semibold', {
  variants: {
    variant: {
      default: 'text-primary-foreground',
      accent: 'text-accent-foreground',
      gold: 'text-gold',
      muted: 'text-muted-foreground',
      outline: 'text-foreground',
      jamat: 'text-status-jamat',
      performed: 'text-status-performed',
      qaza: 'text-status-qaza',
      missed: 'text-status-missed',
    },
  },
  defaultVariants: {
    variant: 'accent',
  },
});

export interface BadgeProps extends ViewProps, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <TextClassContext.Provider value={badgeTextVariants({ variant })}>
      <View className={cn(badgeVariants({ variant }), className)} {...props} />
    </TextClassContext.Provider>
  );
}
