import type { LucideIcon } from 'lucide-react-native';
import * as React from 'react';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { ICON_SIZE, MOTION } from '@/constants/theme';
import { useAppTheme } from '@/hooks/use-app-theme';
import { cn } from '@/lib/utils';

export interface AnimatedTabIconProps {
  icon: LucideIcon;
  focused: boolean;
}

export function AnimatedTabIcon({
  icon: IconComponent,
  focused,
}: AnimatedTabIconProps) {
  const { colors } = useAppTheme();
  const reducedMotion = useReducedMotion();
  const scale = useSharedValue(focused ? MOTION.iconActiveScale : 1);

  React.useEffect(() => {
    const target = focused ? MOTION.iconActiveScale : 1;
    scale.set(
      reducedMotion
        ? withTiming(target, { duration: 0 })
        : withSpring(target, MOTION.spring.snappy)
    );
  }, [focused, reducedMotion, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View
      style={animatedStyle}
      className={cn(
        'items-center justify-center rounded-pill px-4 py-1',
        focused && 'bg-accent'
      )}
    >
      <IconComponent
        color={focused ? colors.primary : colors.mutedForeground}
        size={ICON_SIZE.md}
        strokeWidth={focused ? 2.25 : 1.85}
      />
    </Animated.View>
  );
}
