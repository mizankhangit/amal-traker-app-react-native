import {
  Bell,
  BookOpen,
  Minus,
  MoonStar,
  Plus,
  Send,
  Sunrise,
  Sunset,
} from 'lucide-react-native';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { AnimatedPressable } from '@/components/ui/animated-pressable';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardTitle } from '@/components/ui/card';
import { Icon, type IconProps } from '@/components/ui/icon';
import { Switch } from '@/components/ui/switch';
import { Text } from '@/components/ui/text';
import {
  resolveReminderSettings,
  shiftReminderTime,
  type ReminderPresetId,
} from '@/constants/reminders';
import { normalizeLanguage } from '@/i18n';
import {
  formatReminderTime,
  requestNotificationPermission,
  sendTestReminder,
  syncReminderSchedules,
} from '@/lib/notifications';
import { formatNumber } from '@/lib/format';
import { useSettingsStore } from '@/store/use-settings-store';

const REMINDER_ICONS: Record<ReminderPresetId, IconProps['as']> = {
  morning_zikr: Sunrise,
  quran: BookOpen,
  evening_zikr: Sunset,
  muhasabah: MoonStar,
};

const TIME_STEP_MINUTES = 15;

export function RemindersCard() {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(i18n.language);
  const storedReminders = useSettingsStore((state) => state.settings.reminders);
  const updateSettings = useSettingsStore((state) => state.updateSettings);

  const reminders = resolveReminderSettings(storedReminders);
  const [permissionDenied, setPermissionDenied] = React.useState(false);
  const [testSent, setTestSent] = React.useState(false);

  async function persistAndSync(nextReminders: typeof reminders) {
    await updateSettings({ reminders: nextReminders });
    await syncReminderSchedules(nextReminders, (key) => t(key));
  }

  async function handleToggle(id: string, nextEnabled: boolean) {
    setTestSent(false);
    if (nextEnabled) {
      const granted = await requestNotificationPermission();
      if (!granted) {
        setPermissionDenied(true);
        return;
      }
      setPermissionDenied(false);
    }

    const updated = reminders.map((item) =>
      item.id === id ? { ...item, enabled: nextEnabled } : item
    );
    await persistAndSync(updated);
  }

  async function handleShiftTime(id: string, deltaMinutes: number) {
    const updated = reminders.map((item) => {
      if (item.id !== id) {
        return item;
      }
      const next = shiftReminderTime(item.hour, item.minute, deltaMinutes);
      return { ...item, hour: next.hour, minute: next.minute };
    });
    await persistAndSync(updated);
  }

  async function handleSendTest() {
    setTestSent(false);
    const ok = await sendTestReminder((key) => t(key));
    if (!ok) {
      setPermissionDenied(true);
      return;
    }
    setPermissionDenied(false);
    setTestSent(true);
  }

  return (
    <Card className="gap-4">
      <View className="flex-row items-center gap-3">
        <View className="h-10 w-10 items-center justify-center rounded-pill bg-accent">
          <Icon as={Bell} size="md" color="accentForeground" />
        </View>
        <View className="flex-1 gap-0.5">
          <CardTitle>{t('reminders.cardTitle')}</CardTitle>
          <CardDescription>{t('reminders.cardDescription')}</CardDescription>
        </View>
      </View>

      {permissionDenied ? (
        <View className="rounded-control border border-destructive/35 bg-destructive/10 px-3.5 py-2.5">
          <Text className="text-caption text-destructive">
            {t('reminders.permissionDenied')}
          </Text>
        </View>
      ) : null}

      <View className="gap-3">
        {reminders.map((reminder, index) => {
          const presetId = reminder.id as ReminderPresetId;
          const title = t(`reminders.items.${presetId}.title`);
          const timeLabel = formatReminderTime(
            reminder.hour,
            reminder.minute,
            language
          );

          return (
            <React.Fragment key={reminder.id}>
              {index > 0 ? <View className="h-px bg-border" /> : null}
              <View className="gap-2.5">
                <View className="flex-row items-center justify-between gap-3">
                  <View className="flex-1 flex-row items-center gap-3">
                    <View className="h-9 w-9 items-center justify-center rounded-pill bg-muted">
                      <Icon
                        as={REMINDER_ICONS[presetId] ?? Bell}
                        size="sm"
                        color={reminder.enabled ? 'primary' : 'mutedForeground'}
                      />
                    </View>
                    <View className="flex-1 gap-0.5">
                      <Text variant="cardTitle">{title}</Text>
                      <Badge
                        variant={reminder.enabled ? 'accent' : 'muted'}
                        className="py-0.5"
                      >
                        <Text numeric>{timeLabel}</Text>
                      </Badge>
                    </View>
                  </View>
                  <Switch
                    checked={reminder.enabled}
                    onCheckedChange={(checked) => {
                      void handleToggle(reminder.id, checked);
                    }}
                    accessibilityLabel={title}
                  />
                </View>

                {reminder.enabled ? (
                  <View className="flex-row items-center justify-end gap-2">
                    <AnimatedPressable
                      accessibilityRole="button"
                      accessibilityLabel={t('reminders.earlierLabel')}
                      onPress={() => {
                        void handleShiftTime(reminder.id, -TIME_STEP_MINUTES);
                      }}
                      className="min-h-touch flex-row items-center gap-1 rounded-control border border-border bg-muted px-3 py-1.5"
                    >
                      <Icon as={Minus} size="xs" color="foreground" />
                      <Text numeric className="text-caption font-ui-medium text-foreground">
                        {t('reminders.stepMinutes', {
                          count: formatNumber(TIME_STEP_MINUTES, language),
                        })}
                      </Text>
                    </AnimatedPressable>
                    <AnimatedPressable
                      accessibilityRole="button"
                      accessibilityLabel={t('reminders.laterLabel')}
                      onPress={() => {
                        void handleShiftTime(reminder.id, TIME_STEP_MINUTES);
                      }}
                      className="min-h-touch flex-row items-center gap-1 rounded-control border border-border bg-muted px-3 py-1.5"
                    >
                      <Icon as={Plus} size="xs" color="foreground" />
                      <Text numeric className="text-caption font-ui-medium text-foreground">
                        {t('reminders.stepMinutes', {
                          count: formatNumber(TIME_STEP_MINUTES, language),
                        })}
                      </Text>
                    </AnimatedPressable>
                  </View>
                ) : null}
              </View>
            </React.Fragment>
          );
        })}
      </View>

      <View className="gap-2 pt-1">
        <Button
          variant="outline"
          onPress={() => {
            void handleSendTest();
          }}
        >
          <Icon as={Send} size="sm" color="foreground" />
          <Text>{t('reminders.sendTest')}</Text>
        </Button>
        {testSent ? (
          <Text variant="caption" className="text-center text-primary">
            {t('reminders.testScheduled')}
          </Text>
        ) : null}
      </View>
    </Card>
  );
}
