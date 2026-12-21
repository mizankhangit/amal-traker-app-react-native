import { ShieldCheck } from 'lucide-react-native';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { ScreenContainer } from '@/components/layout/screen-container';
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
import { authenticateUser, canUseAppLock } from '@/lib/app-lock';
import { useSettingsStore } from '@/store/use-settings-store';

export interface AppLockGateProps {
  children: React.ReactNode;
}

export function AppLockGate({ children }: AppLockGateProps) {
  const { t } = useTranslation();
  const appLockEnabled = useSettingsStore(
    (state) => state.settings.appLockEnabled
  );
  const [locked, setLocked] = React.useState(appLockEnabled);

  const runUnlock = React.useCallback(async () => {
    const supported = await canUseAppLock();
    if (!supported) {
      setLocked(false);
      return;
    }

    const ok = await authenticateUser(
      t('privacy.promptMessage'),
      t('privacy.cancelLabel')
    );
    if (ok) {
      setLocked(false);
    }
  }, [t]);

  React.useEffect(() => {
    if (!locked) {
      return;
    }

    let active = true;

    async function attemptUnlock() {
      const supported = await canUseAppLock();
      if (!active) {
        return;
      }
      if (!supported) {
        setLocked(false);
        return;
      }

      const ok = await authenticateUser(
        t('privacy.promptMessage'),
        t('privacy.cancelLabel')
      );
      if (active && ok) {
        setLocked(false);
      }
    }

    void attemptUnlock();

    return () => {
      active = false;
    };
  }, [locked, t]);

  if (!locked) {
    return <>{children}</>;
  }

  return (
    <ScreenContainer scroll={false} contentClassName="justify-center">
      <Card className="items-center py-10">
        <View className="mb-4 h-16 w-16 items-center justify-center rounded-pill bg-accent">
          <Icon as={ShieldCheck} size="xl" color="accentForeground" />
        </View>
        <CardHeader className="items-center">
          <CardTitle>{t('privacy.lockScreenTitle')}</CardTitle>
          <CardDescription className="text-center">
            {t('privacy.lockScreenDescription')}
          </CardDescription>
        </CardHeader>
        <CardContent className="w-full">
          <Button
            onPress={() => {
              void runUnlock();
            }}
          >
            <Text>{t('privacy.unlockButton')}</Text>
          </Button>
        </CardContent>
      </Card>
    </ScreenContainer>
  );
}
