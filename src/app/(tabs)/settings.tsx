import { Database, Globe, Moon, Sun } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { ScreenContainer } from '@/components/layout/screen-container';
import { ScreenHeader } from '@/components/layout/screen-header';
import { Section, SectionHeader } from '@/components/layout/section';
import { BackupDataCard } from '@/components/settings/backup-data-card';
import { LanguageToggle } from '@/components/settings/language-toggle';
import { PrayerSettingsCard } from '@/components/settings/prayer-settings-card';
import { PrivacyLockCard } from '@/components/settings/privacy-lock-card';
import { RemindersCard } from '@/components/settings/reminders-card';
import { Badge } from '@/components/ui/badge';
import { Card, CardDescription, CardTitle } from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import { Switch } from '@/components/ui/switch';
import { Text } from '@/components/ui/text';
import { useAppTheme } from '@/hooks/use-app-theme';
import { useSectionEnter } from '@/hooks/use-section-enter';
import { normalizeLanguage } from '@/i18n';
import { formatNumber } from '@/lib/format';
import { useAppDataStore } from '@/store/use-app-data-store';
import { useSettingsStore } from '@/store/use-settings-store';

export default function SettingsScreen() {
  const { isDark, setColorScheme } = useAppTheme();
  const { t, i18n } = useTranslation();
  const setTheme = useSettingsStore((state) => state.setTheme);
  const amalsCount = useAppDataStore((state) => state.amals.length);
  const tasbihCount = useAppDataStore((state) => state.tasbihItems.length);
  const isDbReady = useAppDataStore((state) => state.isDbReady);
  const language = normalizeLanguage(i18n.language);

  const enterHeader = useSectionEnter(0);
  const enterAppearance = useSectionEnter(1);
  const enterLanguage = useSectionEnter(2);
  const enterPrayer = useSectionEnter(3);
  const enterReminders = useSectionEnter(4);
  const enterPrivacy = useSectionEnter(5);
  const enterBackup = useSectionEnter(6);
  const enterStorage = useSectionEnter(7);

  function handleThemeToggle(nextIsDark: boolean) {
    const nextTheme = nextIsDark ? 'dark' : 'light';
    setColorScheme(nextTheme);
    void setTheme(nextTheme);
  }

  return (
    <ScreenContainer>
      <Animated.View entering={enterHeader}>
        <ScreenHeader
          title={t('settings.title')}
          subtitle={t('settings.subtitle')}
        />
      </Animated.View>

      <Animated.View entering={enterAppearance}>
        <Section>
          <SectionHeader title={t('settings.appearanceSection')} />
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
                  <CardTitle>
                    {isDark
                      ? t('settings.darkThemeName')
                      : t('settings.lightThemeName')}
                  </CardTitle>
                  <CardDescription>
                    {isDark
                      ? t('settings.darkThemeDescription')
                      : t('settings.lightThemeDescription')}
                  </CardDescription>
                </View>
              </View>
              <Switch
                checked={isDark}
                onCheckedChange={handleThemeToggle}
                accessibilityLabel={t('settings.toggleDarkModeLabel')}
              />
            </View>
          </Card>
        </Section>
      </Animated.View>

      <Animated.View entering={enterLanguage}>
        <Section>
          <SectionHeader title={t('settings.languageSection')} />
          <Card className="gap-4">
            <View className="flex-row items-center gap-3">
              <View className="h-10 w-10 items-center justify-center rounded-pill bg-accent">
                <Icon as={Globe} size="md" color="accentForeground" />
              </View>
              <View className="flex-1 gap-0.5">
                <CardTitle>{t('settings.languageTitle')}</CardTitle>
                <CardDescription>
                  {t('settings.languageDescription')}
                </CardDescription>
              </View>
            </View>
            <LanguageToggle />
            <Text variant="caption">{t('settings.languagePersistenceNote')}</Text>
          </Card>
        </Section>
      </Animated.View>

      <Animated.View entering={enterPrayer}>
        <Section>
          <SectionHeader title={t('settings.prayerSection')} />
          <PrayerSettingsCard />
        </Section>
      </Animated.View>

      <Animated.View entering={enterReminders}>
        <Section>
          <SectionHeader title={t('reminders.sectionTitle')} />
          <RemindersCard />
        </Section>
      </Animated.View>

      <Animated.View entering={enterPrivacy}>
        <Section>
          <SectionHeader title={t('privacy.sectionTitle')} />
          <PrivacyLockCard />
        </Section>
      </Animated.View>

      <Animated.View entering={enterBackup}>
        <Section>
          <SectionHeader title={t('backup.sectionTitle')} />
          <BackupDataCard />
        </Section>
      </Animated.View>

      <Animated.View entering={enterStorage}>
        <Section>
          <SectionHeader title={t('settings.storageSection')} />
          <Card>
            <View className="flex-row items-center justify-between gap-3">
              <View className="flex-1 flex-row items-center gap-3">
                <View className="h-10 w-10 items-center justify-center rounded-pill bg-accent">
                  <Icon as={Database} size="md" color="accentForeground" />
                </View>
                <View className="flex-1 gap-0.5">
                  <CardTitle>{t('settings.storageTitle')}</CardTitle>
                  <CardDescription>
                    {t('settings.storageSummary', {
                      amals: formatNumber(amalsCount, language),
                      tasbihs: formatNumber(tasbihCount, language),
                    })}
                  </CardDescription>
                </View>
              </View>
              {isDbReady ? (
                <Badge variant="performed">
                  <Text>{t('settings.storageReadyBadge')}</Text>
                </Badge>
              ) : null}
            </View>
          </Card>
        </Section>
      </Animated.View>
    </ScreenContainer>
  );
}
