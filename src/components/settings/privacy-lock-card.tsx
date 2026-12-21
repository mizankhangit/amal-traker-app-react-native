import { ShieldCheck } from 'lucide-react-native';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Card, CardDescription, CardTitle } from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import { Switch } from '@/components/ui/switch';
import { Text } from '@/components/ui/text';
import { authenticateUser, canUseAppLock } from '@/lib/app-lock';
import { useSettingsStore } from '@/store/use-settings-store';

export function PrivacyLockCard() {
  const { t } = useTranslation();
  const appLockEnabled = useSettingsStore(
    (state) => state.settings.appLockEnabled
  );
  const updateSettings = useSettingsStore((state) => state.updateSettings);
  const [notice, setNotice] = React.useState<'unavailable' | 'failed' | null>(
    null
  );

  async function handleToggle(nextEnabled: boolean) {
    setNotice(null);

    if (nextEnabled) {
      const supported = await canUseAppLock();
      if (!supported) {
        setNotice('unavailable');
        return;
      }

      const verified = await authenticateUser(
        t('privacy.promptMessage'),
        t('privacy.cancelLabel')
      );
      if (!verified) {
        setNotice('failed');
        return;
      }
    }

    await updateSettings({ appLockEnabled: nextEnabled });
  }

  return (
    <Card className="gap-3">
      <View className="flex-row items-center justify-between gap-3">
        <View className="flex-1 flex-row items-center gap-3">
          <View className="h-10 w-10 items-center justify-center rounded-pill bg-accent">
            <Icon as={ShieldCheck} size="md" color="accentForeground" />
          </View>
          <View className="flex-1 gap-0.5">
            <CardTitle>{t('privacy.title')}</CardTitle>
            <CardDescription>{t('privacy.description')}</CardDescription>
          </View>
        </View>
        <Switch
          checked={appLockEnabled}
          onCheckedChange={(checked) => {
            void handleToggle(checked);
          }}
          accessibilityLabel={t('privacy.title')}
        />
      </View>

      {notice ? (
        <View className="rounded-control border border-border bg-muted px-3.5 py-2.5">
          <Text variant="caption">
            {notice === 'unavailable'
              ? t('privacy.unavailableNotice')
              : t('privacy.authFailedNotice')}
          </Text>
        </View>
      ) : null}
    </Card>
  );
}
