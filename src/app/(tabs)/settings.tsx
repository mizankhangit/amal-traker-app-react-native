import {
  Bell,
  Download,
  Globe,
  MapPin,
  Moon,
  Sun,
} from 'lucide-react-native';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { ScreenContainer } from '@/components/layout/screen-container';
import { ScreenHeader } from '@/components/layout/screen-header';
import { Section, SectionHeader } from '@/components/layout/section';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardDescription,
  CardTitle,
} from '@/components/ui/card';
import { Icon, type IconProps } from '@/components/ui/icon';
import { Switch } from '@/components/ui/switch';
import { Text } from '@/components/ui/text';
import { useAppTheme } from '@/hooks/use-app-theme';
import { useSectionEnter } from '@/hooks/use-section-enter';

interface PlannedRowProps {
  icon: IconProps['as'];
  title: string;
  description: string;
  step: string;
}

function PlannedSettingRow({ icon, title, description, step }: PlannedRowProps) {
  return (
    <View className="flex-row items-center justify-between gap-3 py-1">
      <View className="flex-1 flex-row items-center gap-3">
        <View className="h-10 w-10 items-center justify-center rounded-pill bg-muted">
          <Icon as={icon} size="md" color="mutedForeground" />
        </View>
        <View className="flex-1 gap-0.5">
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </View>
      </View>
      <Badge variant="muted">
        <Text>{step}</Text>
      </Badge>
    </View>
  );
}

export default function SettingsScreen() {
  const { isDark, toggleColorScheme } = useAppTheme();
  const enterHeader = useSectionEnter(0);
  const enterAppearance = useSectionEnter(1);
  const enterUpcoming = useSectionEnter(2);

  return (
    <ScreenContainer>
      <Animated.View entering={enterHeader}>
        <ScreenHeader title="Settings" subtitle="Preferences & Offline Data" />
      </Animated.View>

      <Animated.View entering={enterAppearance}>
        <Section>
          <SectionHeader title="Appearance" />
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
                    {isDark ? 'Dark mode is enabled' : 'Light mode is enabled'}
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
        </Section>
      </Animated.View>

      <Animated.View entering={enterUpcoming}>
        <Section>
          <SectionHeader title="Coming Next" />
          <Card className="gap-4">
            <PlannedSettingRow
              icon={Globe}
              title="Language"
              description="বাংলা / English toggle"
              step="Step 4"
            />
            <View className="h-px bg-border" />
            <PlannedSettingRow
              icon={MapPin}
              title="City & Prayer Method"
              description="Offline prayer times & Hijri offset"
              step="Step 6"
            />
            <View className="h-px bg-border" />
            <PlannedSettingRow
              icon={Bell}
              title="Reminders"
              description="Local offline notifications"
              step="Step 11"
            />
            <View className="h-px bg-border" />
            <PlannedSettingRow
              icon={Download}
              title="Backup & Restore"
              description="JSON export/import on device"
              step="Step 12"
            />
          </Card>
        </Section>
      </Animated.View>
    </ScreenContainer>
  );
}
