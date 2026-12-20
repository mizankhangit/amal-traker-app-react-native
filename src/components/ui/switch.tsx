import * as SwitchPrimitives from '@rn-primitives/switch';
import * as React from 'react';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { MOTION } from '@/constants/theme';
import { cn } from '@/lib/utils';

export interface SwitchProps
  extends React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root> {
  className?: string;
}

export function Switch({
  checked,
  onCheckedChange,
  disabled,
  className,
  accessibilityRole = 'switch',
  ...props
}: SwitchProps) {
  const reducedMotion = useReducedMotion();
  const translateX = useSharedValue(checked ? MOTION.switchThumbTravel : 0);

  React.useEffect(() => {
    const target = checked ? MOTION.switchThumbTravel : 0;
    translateX.set(
      reducedMotion
        ? withTiming(target, { duration: 0 })
        : withSpring(target, MOTION.spring.snappy)
    );
  }, [checked, reducedMotion, translateX]);

  const thumbAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <SwitchPrimitives.Root
      checked={checked}
      onCheckedChange={onCheckedChange}
      disabled={disabled}
      accessibilityRole={accessibilityRole}
      accessibilityState={{ checked, disabled: Boolean(disabled) }}
      className={cn(
        'h-8 w-14 flex-row items-center rounded-pill border p-1',
        checked ? 'border-primary bg-primary' : 'border-border bg-muted',
        disabled && 'opacity-50',
        className
      )}
      {...props}
    >
      <SwitchPrimitives.Thumb asChild>
        <Animated.View
          style={thumbAnimatedStyle}
          className={cn(
            'h-6 w-6 rounded-pill',
            checked ? 'bg-primary-foreground' : 'bg-card'
          )}
        />
      </SwitchPrimitives.Thumb>
    </SwitchPrimitives.Root>
  );
}
