import '@/global.css';
import 'react-native-reanimated';

import {
  HindSiliguri_400Regular,
  HindSiliguri_500Medium,
  HindSiliguri_600SemiBold,
  HindSiliguri_700Bold,
  useFonts,
} from '@expo-google-fonts/hind-siliguri';
import { PortalHost } from '@rn-primitives/portal';
import { Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import * as React from 'react';
import { I18nextProvider, useTranslation } from 'react-i18next';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { ScreenContainer } from '@/components/layout/screen-container';
import { AppLockGate } from '@/components/settings/app-lock-gate';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Text } from '@/components/ui/text';
import { NAV_THEME } from '@/constants/theme';
import { useAppTheme } from '@/hooks/use-app-theme';
import i18n from '@/i18n';
import { configureNotificationHandler } from '@/lib/notifications';
import { useAppDataStore } from '@/store/use-app-data-store';
import { useSettingsStore } from '@/store/use-settings-store';

configureNotificationHandler();
void SplashScreen.preventAutoHideAsync();

function DatabaseErrorFallback({ onRetry }: { onRetry: () => void }) {
  const { t } = useTranslation();

  return (
    <ScreenContainer scroll={false} contentClassName="justify-center">
      <Card>
        <CardHeader>
          <CardTitle>{t('common.dbErrorTitle')}</CardTitle>
          <CardDescription>{t('common.dbErrorDescription')}</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onPress={onRetry}>
            <Text>{t('common.retry')}</Text>
          </Button>
        </CardContent>
      </Card>
    </ScreenContainer>
  );
}

export default function RootLayout() {
  const { mode, isDark, setColorScheme } = useAppTheme();
  const hydrateSettings = useSettingsStore((state) => state.hydrateSettings);
  const isSettingsHydrated = useSettingsStore((state) => state.isHydrated);
  const bootstrapDb = useAppDataStore((state) => state.bootstrap);
  const isDbReady = useAppDataStore((state) => state.isDbReady);
  const dbError = useAppDataStore((state) => state.dbError);

  const [fontsLoaded, fontError] = useFonts({
    HindSiliguri_400Regular,
    HindSiliguri_500Medium,
    HindSiliguri_600SemiBold,
    HindSiliguri_700Bold,
  });

  React.useEffect(() => {
    let active = true;

    async function hydrate() {
      const [settings] = await Promise.all([hydrateSettings(), bootstrapDb()]);
      if (active) {
        setColorScheme(settings.theme);
      }
    }

    void hydrate();

    return () => {
      active = false;
    };
    // Run once at app startup to avoid re-hydrating on theme toggles.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const appReady =
    (fontsLoaded || Boolean(fontError)) &&
    isSettingsHydrated &&
    (isDbReady || dbError);

  React.useEffect(() => {
    if (appReady) {
      void SplashScreen.hideAsync();
    }
  }, [appReady]);

  if (!appReady) {
    return null;
  }

  return (
    <I18nextProvider i18n={i18n}>
      <GestureHandlerRootView
        style={{ flex: 1, backgroundColor: NAV_THEME[mode].colors.background }}
      >
        <ThemeProvider value={NAV_THEME[mode]}>
          <StatusBar style={isDark ? 'light' : 'dark'} />
          {dbError ? (
            <DatabaseErrorFallback
              onRetry={() => {
                void bootstrapDb();
              }}
            />
          ) : (
            <AppLockGate>
              <Stack
                screenOptions={{
                  headerShown: false,
                  contentStyle: {
                    backgroundColor: NAV_THEME[mode].colors.background,
                  },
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
            </AppLockGate>
          )}
          <PortalHost />
        </ThemeProvider>
      </GestureHandlerRootView>
    </I18nextProvider>
  );
}
