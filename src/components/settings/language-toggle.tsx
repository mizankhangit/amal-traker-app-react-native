import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { AnimatedPressable } from '@/components/ui/animated-pressable';
import { Text } from '@/components/ui/text';
import { normalizeLanguage, type AppLanguage } from '@/i18n';
import { cn } from '@/lib/utils';
import { useSettingsStore } from '@/store/use-settings-store';

const LANGUAGE_OPTIONS: {
  code: AppLanguage;
  labelKey: 'settings.languageBangla' | 'settings.languageEnglish';
}[] = [
  { code: 'bn', labelKey: 'settings.languageBangla' },
  { code: 'en', labelKey: 'settings.languageEnglish' },
];

export function LanguageToggle() {
  const { t, i18n } = useTranslation();
  const setLanguage = useSettingsStore((state) => state.setLanguage);
  const currentLanguage = normalizeLanguage(i18n.language);

  return (
    <View
      accessibilityRole="radiogroup"
      className="flex-row gap-1 rounded-pill border border-border bg-muted p-1"
    >
      {LANGUAGE_OPTIONS.map((option) => {
        const selected = currentLanguage === option.code;

        return (
          <AnimatedPressable
            key={option.code}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected }}
            accessibilityLabel={t(option.labelKey)}
            onPress={() => {
              void setLanguage(option.code);
            }}
            className={cn(
              'min-h-touch flex-1 items-center justify-center rounded-pill border px-4 py-2',
              selected
                ? 'border-border bg-card'
                : 'border-transparent bg-transparent'
            )}
          >
            <Text
              className={cn(
                'text-body',
                selected
                  ? 'font-ui-semibold text-primary'
                  : 'font-ui-medium text-muted-foreground'
              )}
            >
              {t(option.labelKey)}
            </Text>
          </AnimatedPressable>
        );
      })}
    </View>
  );
}
