import * as React from 'react';
import {
  Pressable,
  type GestureResponderEvent,
  type PressableProps,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import { MOTION } from '@/constants/theme';
import { cn } from '@/lib/utils';

const ReanimatedPressable = Animated.createAnimatedComponent(Pressable);

export interface AnimatedPressableProps extends PressableProps {
  className?: string;
  scaleTo?: number;
}

export function AnimatedPressable({
  className,
  scaleTo = MOTION.pressScale,
  disabled,
  onPressIn,
  onPressOut,
  style,
  ...props
}: AnimatedPressableProps) {
  const scale = useSharedValue(1);
  const reducedMotion = useReducedMotion();

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  function handlePressIn(event: GestureResponderEvent) {
    if (!disabled && !reducedMotion) {
      scale.set(withSpring(scaleTo, MOTION.spring.snappy));
    }
    onPressIn?.(event);
  }

  function handlePressOut(event: GestureResponderEvent) {
    if (!reducedMotion) {
      scale.set(withSpring(1, MOTION.spring.snappy));
    }
    onPressOut?.(event);
  }

  return (
    <ReanimatedPressable
      disabled={disabled}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[animatedStyle, style]}
      className={cn(disabled && 'opacity-50', className)}
      {...props}
    />
  );
}
