import { CheckCircle2, Flame, Moon, Sparkles, Sun } from 'lucide-react-native';
import * as React from 'react';
import { View } from 'react-native';
import Animated, { FadeInDown, useReducedMotion } from 'react-native-reanimated';

import { ScreenContainer } from '@/components/layout/screen-container';
import { ScreenHeader } from '@/components/layout/screen-header';
import { Section, SectionHeader } from '@/components/layout/section';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Text } from '@/components/ui/text';
import { MOTION } from '@/constants/theme';
import { useAppTheme } from '@/hooks/use-app-theme';

export default function DesignSystemPreviewScreen() {
  const { isDark, toggleColorScheme } = useAppTheme();
  const reducedMotion = useReducedMotion();
  const [sampleText, setSampleText] = React.useState('');

  const entering = (step: number) =>
    reducedMotion
      ? undefined
      : FadeInDown.duration(MOTION.duration.normal)
          .delay(step * MOTION.staggerStep)
          .springify()
          .damping(MOTION.spring.gentle.damping);

  return (
    <ScreenContainer>
      <Animated.View entering={entering(0)}>
        <ScreenHeader
          title="Amal Tracker"
          subtitle="আমল ট্র্যাকার · Design Tokens"
          rightAction={
            <Badge variant="accent">
              <Icon as={Sparkles} size="xs" color="accentForeground" />
              <Text>Step 2</Text>
            </Badge>
          }
        />
      </Animated.View>

      <Animated.View entering={entering(1)}>
        <Card>
          <View className="flex-row items-center justify-between gap-3">
            <View className="flex-1 flex-row items-center gap-3">
              <View className="h-10 w-10 items-center justify-center rounded-pill bg-accent">
                <Icon
                  as={isDark ? Moon : Sun}
                  size="md"
                  color="accentForeground"
                />
              </View>
              <View className="flex-1 gap-0.5">
                <CardTitle>{isDark ? 'Night Sanctuary' : 'Warm Paper'}</CardTitle>
                <CardDescription>
                  {isDark ? 'Dark mode tokens active' : 'Light mode tokens active'}
                </CardDescription>
              </View>
            </View>
            <Switch
              checked={isDark}
              onCheckedChange={toggleColorScheme}
              accessibilityLabel="Toggle dark mode"
            />
          </View>
        </Card>
      </Animated.View>

      <Animated.View entering={entering(2)}>
        <Section>
          <SectionHeader title="Semantic Status Badges" />
          <Card>
            <View className="flex-row flex-wrap gap-2">
              <Badge variant="jamat">
                <Icon as={CheckCircle2} size="xs" color="statusJamat" />
                <Text>Jamat</Text>
              </Badge>
              <Badge variant="performed">
                <Text>Performed</Text>
              </Badge>
              <Badge variant="qaza">
                <Text>Qaza</Text>
              </Badge>
              <Badge variant="missed">
                <Text>Missed</Text>
              </Badge>
              <Badge variant="gold">
                <Icon as={Flame} size="xs" color="gold" />
                <Text numeric>12 Day Streak</Text>
              </Badge>
            </View>
          </Card>
        </Section>
      </Animated.View>

      <Animated.View entering={entering(3)}>
        <Section>
          <SectionHeader title="Interactive Primitives" />
          <Card>
            <CardHeader>
              <CardTitle>Consistent Micro-Interactions</CardTitle>
              <CardDescription>
                Tap buttons to feel smooth spring feedback driven by theme motion tokens.
              </CardDescription>
            </CardHeader>
            <CardContent className="gap-3">
              <Button variant="default">
                <Text>Primary Action</Text>
              </Button>
              <View className="flex-row gap-3">
                <Button variant="accent" className="flex-1">
                  <Text>Soft Accent</Text>
                </Button>
                <Button variant="outline" className="flex-1">
                  <Text>Outline</Text>
                </Button>
              </View>
            </CardContent>
            <CardFooter className="flex-col items-stretch gap-2">
              <Text variant="label">Sample Input</Text>
              <Input
                value={sampleText}
                onChangeText={setSampleText}
                placeholder="Write a custom amal title..."
                accessibilityLabel="Sample custom amal title"
              />
            </CardFooter>
          </Card>
        </Section>
      </Animated.View>
    </ScreenContainer>
  );
}
