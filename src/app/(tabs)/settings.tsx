import {
  Bell,
  Database,
  Download,
  Globe,
  MapPin,
  Moon,
  Sun,
} from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { ScreenContainer } from '@/components/layout/screen-container';
import { ScreenHeader } from '@/components/layout/screen-header';
import { Section, SectionHeader } from '@/components/layout/section';
import { LanguageToggle } from '@/components/settings/language-toggle';
import { Badge } from '@/components/ui/badge';
import { Card, CardDescription, CardTitle } from '@/components/ui/card';
import { Icon, type IconProps } from '@/components/ui/icon';
import { Switch } from '@/components/ui/switch';
import { Text } from '@/components/ui/text';
import { useAppTheme } from '@/hooks/use-app-theme';
import { useSectionEnter } from '@/hooks/use-section-enter';
import { normalizeLanguage } from '@/i18n';
import { formatNumber } from '@/lib/format';
import { useAppDataStore } from '@/store/use-app-data-store';
import { useSettingsStore } from '@/store/use-settings-store';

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
  const enterStorage = useSectionEnter(3);
  const enterUpcoming = useSectionEnter(4);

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

      <Animated.View entering={enterUpcoming}>
        <Section>
          <SectionHeader title={t('settings.comingNextSection')} />
          <Card className="gap-4">
            <PlannedSettingRow
              icon={MapPin}
              title={t('settings.cityTitle')}
              description={t('settings.cityDescription')}
              step={t('common.stepBadge', { step: formatNumber(6, language) })}
            />
            <View className="h-px bg-border" />
            <PlannedSettingRow
              icon={Bell}
              title={t('settings.remindersTitle')}
              description={t('settings.remindersDescription')}
              step={t('common.stepBadge', { step: formatNumber(11, language) })}
            />
            <View className="h-px bg-border" />
            <PlannedSettingRow
              icon={Download}
              title={t('settings.backupTitle')}
              description={t('settings.backupDescription')}
              step={t('common.stepBadge', { step: formatNumber(12, language) })}
            />
          </Card>
        </Section>
      </Animated.View>
    </ScreenContainer>
  );
}
