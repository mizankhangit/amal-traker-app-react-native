import { Tabs } from 'expo-router';
import {
  BarChart3,
  CalendarCheck2,
  CircleDot,
  Settings,
} from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AnimatedTabIcon } from '@/components/layout/animated-tab-icon';
import { FONT_FAMILY, LAYOUT } from '@/constants/theme';
import { useAppTheme } from '@/hooks/use-app-theme';

export default function TabsLayout() {
  const { colors } = useAppTheme();
  const { t } = useTranslation();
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
          fontFamily: FONT_FAMILY.semibold,
          fontSize: LAYOUT.tabBarLabelSize,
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
          title: t('tabs.today'),
          tabBarIcon: ({ focused }) => (
            <AnimatedTabIcon icon={CalendarCheck2} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="tasbih"
        options={{
          title: t('tabs.tasbih'),
          tabBarIcon: ({ focused }) => (
            <AnimatedTabIcon icon={CircleDot} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="stats"
        options={{
          title: t('tabs.stats'),
          tabBarIcon: ({ focused }) => (
            <AnimatedTabIcon icon={BarChart3} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: t('tabs.settings'),
          tabBarIcon: ({ focused }) => (
            <AnimatedTabIcon icon={Settings} focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}
