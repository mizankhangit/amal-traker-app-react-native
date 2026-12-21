import * as React from 'react';
import { Pressable, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedProps,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

import { Text } from '@/components/ui/text';
import { MOTION, TASBIH } from '@/constants/theme';
import { useAppTheme } from '@/hooks/use-app-theme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const RING_SIZE = TASBIH.ringSize;
const STROKE_WIDTH = TASBIH.ringStrokeWidth;
const CENTER = RING_SIZE / 2;
const RADIUS = CENTER - STROKE_WIDTH;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export interface TasbihRingProps {
  currentInRound: number;
  targetCount: number;
  displayCount: string;
  targetCaption: string;
  arabicTitle?: string | null;
  accessibilityLabel: string;
  tapTrigger: number;
  isRoundComplete: boolean;
  onTap: () => void;
}

export function TasbihRing({
  currentInRound,
  targetCount,
  displayCount,
  targetCaption,
  arabicTitle,
  accessibilityLabel,
  tapTrigger,
  isRoundComplete,
  onTap,
}: TasbihRingProps) {
  const { colors } = useAppTheme();
  const reducedMotion = useReducedMotion();

  const ratio = Math.min(1, Math.max(0, currentInRound / Math.max(1, targetCount)));
  const progress = useSharedValue<number>(ratio);
  const pulseScale = useSharedValue<number>(1);
  const rippleScale = useSharedValue<number>(TASBIH.rippleStartScale);
  const rippleOpacity = useSharedValue<number>(0);

  React.useEffect(() => {
    progress.set(
      reducedMotion
        ? withTiming(ratio, { duration: 0 })
        : withSpring(ratio, MOTION.spring.gentle)
    );
  }, [progress, ratio, reducedMotion]);

  React.useEffect(() => {
    if (tapTrigger === 0 || reducedMotion) {
      return;
    }

    rippleScale.set(TASBIH.rippleStartScale);
    rippleOpacity.set(0.42);
    rippleScale.set(
      withTiming(TASBIH.rippleEndScale, {
        duration: TASBIH.rippleDuration,
        easing: Easing.out(Easing.cubic),
      })
    );
    rippleOpacity.set(
      withTiming(0, {
        duration: TASBIH.rippleDuration,
        easing: Easing.out(Easing.quad),
      })
    );
    pulseScale.set(
      withSequence(
        withTiming(TASBIH.tapPulseScale, { duration: MOTION.duration.fast / 2 }),
        withSpring(1, MOTION.spring.snappy)
      )
    );
  }, [tapTrigger, reducedMotion, rippleOpacity, rippleScale, pulseScale]);

  const progressProps = useAnimatedProps(() => ({
    strokeDashoffset: CIRCUMFERENCE * (1 - progress.value),
  }));

  const pressStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
  }));

  const rippleStyle = useAnimatedStyle(() => ({
    opacity: rippleOpacity.value,
    transform: [{ scale: rippleScale.value }],
  }));

  const activeStrokeColor = isRoundComplete ? colors.gold : colors.primary;

  return (
    <Pressable
      onPress={onTap}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      className="items-center justify-center py-2"
    >
      <View
        style={{ width: RING_SIZE, height: RING_SIZE }}
        className="items-center justify-center"
      >
        <Animated.View
          pointerEvents="none"
          style={[
            rippleStyle,
            {
              width: RING_SIZE,
              height: RING_SIZE,
              borderRadius: RING_SIZE / 2,
              borderWidth: 2,
              borderColor: activeStrokeColor,
            },
          ]}
          className="absolute"
        />

        <Animated.View
          style={[pressStyle, { width: RING_SIZE, height: RING_SIZE }]}
          className="items-center justify-center"
        >
          <Svg width={RING_SIZE} height={RING_SIZE}>
            <Circle
              cx={CENTER}
              cy={CENTER}
              r={RADIUS}
              stroke={colors.muted}
              strokeWidth={STROKE_WIDTH}
              fill={colors.card}
            />
            <AnimatedCircle
              cx={CENTER}
              cy={CENTER}
              r={RADIUS}
              stroke={activeStrokeColor}
              strokeWidth={STROKE_WIDTH}
              strokeDasharray={`${CIRCUMFERENCE} ${CIRCUMFERENCE}`}
              strokeLinecap="round"
              fill="transparent"
              rotation={-90}
              originX={CENTER}
              originY={CENTER}
              animatedProps={progressProps}
            />
          </Svg>

          <View className="absolute items-center justify-center gap-1 px-8">
            {arabicTitle ? (
              <Text
                numberOfLines={2}
                className="text-center font-ui-semibold text-section text-primary"
              >
                {arabicTitle}
              </Text>
            ) : null}
            <Text numeric variant="display" className="text-foreground">
              {displayCount}
            </Text>
            <Text numeric variant="caption">
              {targetCaption}
            </Text>
          </View>
        </Animated.View>
      </View>
    </Pressable>
  );
}
