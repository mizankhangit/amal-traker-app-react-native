import { router } from 'expo-router';
import { Calendar, Plus, Sparkles } from 'lucide-react-native';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { ScreenContainer } from '@/components/layout/screen-container';
import { ScreenHeader } from '@/components/layout/screen-header';
import { Section, SectionHeader } from '@/components/layout/section';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { useSectionEnter } from '@/hooks/use-section-enter';

export default function TodayScreen() {
  const enterHeader = useSectionEnter(0);
  const enterSummary = useSectionEnter(1);
  const enterSalah = useSectionEnter(2);
  const enterAmal = useSectionEnter(3);

  return (
    <ScreenContainer>
      <Animated.View entering={enterHeader}>
        <ScreenHeader
          title="Today"
          subtitle="Amal Tracker · আমল ট্র্যাকার"
          rightAction={
            <Button
              size="icon"
              variant="accent"
              onPress={() => router.push('/amal-modal')}
              accessibilityLabel="Add custom amal"
            >
              <Icon as={Plus} size="md" color="accentForeground" />
            </Button>
          }
        />
      </Animated.View>

      <Animated.View entering={enterSummary}>
        <Card>
          <CardHeader>
            <Badge variant="accent">
              <Icon as={Calendar} size="xs" color="accentForeground" />
              <Text>Step 6</Text>
            </Badge>
            <CardTitle>Hijri Date & Next Prayer</CardTitle>
            <CardDescription>
              Offline prayer times and live countdown will appear here.
            </CardDescription>
          </CardHeader>
        </Card>
      </Animated.View>

      <Animated.View entering={enterSalah}>
        <Section>
          <SectionHeader
            title="Daily Salah"
            action={
              <Badge variant="muted">
                <Text>Step 7</Text>
              </Badge>
            }
          />
          <Card>
            <CardContent className="gap-2 pt-0">
              <View className="flex-row flex-wrap gap-2">
                <Badge variant="jamat">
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
              </View>
              <Text variant="muted">
                Five daily prayers and optional Nafl tracking are ready for Step 7.
              </Text>
            </CardContent>
          </Card>
        </Section>
      </Animated.View>

      <Animated.View entering={enterAmal}>
        <Section>
          <SectionHeader
            title="Daily Amal"
            action={
              <Badge variant="muted">
                <Text>Step 8</Text>
              </Badge>
            }
          />
          <Card>
            <CardHeader>
              <CardTitle>Custom Amal & Checklist</CardTitle>
              <CardDescription>
                Tap below to preview the Add Custom Amal modal route.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="default" onPress={() => router.push('/amal-modal')}>
                <Icon as={Sparkles} size="sm" color="primaryForeground" />
                <Text>Open Amal Modal</Text>
              </Button>
            </CardContent>
          </Card>
        </Section>
      </Animated.View>
    </ScreenContainer>
  );
}
