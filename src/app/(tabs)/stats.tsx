import { BarChart3, Flame } from 'lucide-react-native';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { ScreenContainer } from '@/components/layout/screen-container';
import { ScreenHeader } from '@/components/layout/screen-header';
import { Section, SectionHeader } from '@/components/layout/section';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { useSectionEnter } from '@/hooks/use-section-enter';

export default function StatsScreen() {
  const enterHeader = useSectionEnter(0);
  const enterOverview = useSectionEnter(1);

  return (
    <ScreenContainer>
      <Animated.View entering={enterHeader}>
        <ScreenHeader
          title="Stats"
          subtitle="Streaks & Monthly Progress"
          rightAction={
            <Badge variant="muted">
              <Text>Step 10</Text>
            </Badge>
          }
        />
      </Animated.View>

      <Animated.View entering={enterOverview}>
        <Section>
          <SectionHeader title="Overview" />
          <Card className="items-center py-10">
            <View className="mb-4 h-16 w-16 items-center justify-center rounded-pill bg-accent">
              <Icon as={BarChart3} size="xl" color="accentForeground" />
            </View>
            <CardHeader className="items-center">
              <Badge variant="gold" className="self-center">
                <Icon as={Flame} size="xs" color="gold" />
                <Text numeric>0 Day Streak</Text>
              </Badge>
              <CardTitle>Calendar Heatmap & Charts</CardTitle>
              <CardDescription className="text-center">
                Weekly summaries, streaks, and monthly insights will connect to SQLite in Step 10.
              </CardDescription>
            </CardHeader>
          </Card>
        </Section>
      </Animated.View>
    </ScreenContainer>
  );
}
