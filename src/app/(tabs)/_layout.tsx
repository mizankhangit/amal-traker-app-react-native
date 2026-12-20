import { Tabs } from 'expo-router';
import {
  BarChart3,
  CalendarCheck2,
  CircleDot,
  Settings,
} from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AnimatedTabIcon } from '@/components/layout/animated-tab-icon';
import { LAYOUT } from '@/constants/theme';
import { useAppTheme } from '@/hooks/use-app-theme';

export default function TabsLayout() {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const paddingBottom = Math.max(insets.bottom, LAYOUT.tabBarMinPaddingBottom);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: colors.background },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.mutedForeground,
        tabBarLabelStyle: {
          fontSize: LAYOUT.tabBarLabelSize,
          fontWeight: '600',
          marginTop: LAYOUT.tabBarLabelMarginTop,
        },
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
          borderTopWidth: LAYOUT.tabBarBorderWidth,
          height: LAYOUT.tabBarContentHeight + paddingBottom,
          paddingTop: LAYOUT.tabBarPaddingTop,
          paddingBottom,
          elevation: 0,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Today',
          tabBarIcon: ({ focused }) => (
            <AnimatedTabIcon icon={CalendarCheck2} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="tasbih"
        options={{
          title: 'Tasbih',
          tabBarIcon: ({ focused }) => (
            <AnimatedTabIcon icon={CircleDot} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="stats"
        options={{
          title: 'Stats',
          tabBarIcon: ({ focused }) => (
            <AnimatedTabIcon icon={BarChart3} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ focused }) => (
            <AnimatedTabIcon icon={Settings} focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}
