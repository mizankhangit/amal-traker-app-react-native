import { CircleDot } from 'lucide-react-native';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { ScreenContainer } from '@/components/layout/screen-container';
import { ScreenHeader } from '@/components/layout/screen-header';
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

export default function TasbihScreen() {
  const enterHeader = useSectionEnter(0);
  const enterCard = useSectionEnter(1);

  return (
    <ScreenContainer>
      <Animated.View entering={enterHeader}>
        <ScreenHeader
          title="Tasbih"
          subtitle="Digital Zikr Counter"
          rightAction={
            <Badge variant="muted">
              <Text>Step 9</Text>
            </Badge>
          }
        />
      </Animated.View>

      <Animated.View entering={enterCard}>
        <Card className="items-center py-10">
          <View className="mb-4 h-16 w-16 items-center justify-center rounded-pill bg-accent">
            <Icon as={CircleDot} size="xl" color="accentForeground" />
          </View>
          <CardHeader className="items-center">
            <CardTitle>Digital Tasbih Coming Soon</CardTitle>
            <CardDescription className="text-center">
              Smooth progress ring, tactile haptics, presets, and daily history arrive in Step 9.
            </CardDescription>
          </CardHeader>
        </Card>
      </Animated.View>
    </ScreenContainer>
  );
}
