import '@/global.css';
import 'react-native-reanimated';

import { PortalHost } from '@rn-primitives/portal';
import { Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { NAV_THEME } from '@/constants/theme';
import { useAppTheme } from '@/hooks/use-app-theme';

export default function RootLayout() {
  const { mode, isDark } = useAppTheme();

  return (
    <GestureHandlerRootView
      style={{ flex: 1, backgroundColor: NAV_THEME[mode].colors.background }}
    >
      <ThemeProvider value={NAV_THEME[mode]}>
        <StatusBar style={isDark ? 'light' : 'dark'} />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: NAV_THEME[mode].colors.background },
          }}
        >
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="amal-modal"
            options={{
              presentation: 'modal',
              animation: 'slide_from_bottom',
            }}
          />
        </Stack>
        <PortalHost />
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
