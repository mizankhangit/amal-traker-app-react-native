import { zodResolver } from '@hookform/resolvers/zod';
import { X } from 'lucide-react-native';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { z } from 'zod';

import { AnimatedPressable } from '@/components/ui/animated-pressable';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import { Input } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { normalizeLanguage } from '@/i18n';
import { formatNumber, parseLocalizedInteger } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { TasbihInput } from '@/types/amal.types';

const TARGET_PRESETS = [33, 34, 99, 100] as const;
const MIN_TARGET = 1;
const MAX_TARGET = 100000;

const customZikrSchema = z.object({
  title: z.string().trim().min(1, 'titleRequired').max(120),
  titleAr: z.string().trim().max(200),
  targetCount: z
    .string()
    .trim()
    .refine((value) => {
      const parsed = parseLocalizedInteger(value);
      return Number.isInteger(parsed) && parsed >= MIN_TARGET && parsed <= MAX_TARGET;
    }, 'targetInvalid'),
});

type CustomZikrValues = z.infer<typeof customZikrSchema>;

export interface CustomZikrCardProps {
  onCreate: (input: TasbihInput) => Promise<void>;
  onClose: () => void;
}

export function CustomZikrCard({ onCreate, onClose }: CustomZikrCardProps) {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(i18n.language);

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CustomZikrValues>({
    resolver: zodResolver(customZikrSchema),
    defaultValues: {
      title: '',
      titleAr: '',
      targetCount: '33',
    },
  });

  async function onSubmit(values: CustomZikrValues) {
    const title = values.title.trim();
    const titleAr = values.titleAr.trim() || null;
    const targetCount = parseLocalizedInteger(values.targetCount);

    await onCreate({
      titleAr,
      titleEn: title,
      titleBn: title,
      targetCount,
    });
    onClose();
  }

  return (
    <Card className="border-primary/35">
      <CardHeader className="flex-row items-center justify-between gap-2">
        <CardTitle>{t('tasbih.customFormTitle')}</CardTitle>
        <Button
          size="icon"
          variant="secondary"
          onPress={onClose}
          accessibilityLabel={t('common.close')}
        >
          <Icon as={X} size="sm" color="secondaryForeground" />
        </Button>
      </CardHeader>

      <CardContent className="gap-4">
        <View className="gap-2">
          <Text variant="label">{t('tasbih.customTitleLabel')}</Text>
          <Controller
            control={control}
            name="title"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                placeholder={t('tasbih.customTitlePlaceholder')}
                accessibilityLabel={t('tasbih.customTitleLabel')}
              />
            )}
          />
          {errors.title ? (
            <Text className="text-caption text-destructive">
              {t('tasbih.titleRequired')}
            </Text>
          ) : null}
        </View>

        <View className="gap-2">
          <Text variant="label">{t('tasbih.customArabicLabel')}</Text>
          <Controller
            control={control}
            name="titleAr"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                placeholder={t('tasbih.customArabicPlaceholder')}
                accessibilityLabel={t('tasbih.customArabicLabel')}
              />
            )}
          />
        </View>

        <View className="gap-2">
          <Text variant="label">{t('tasbih.customTargetLabel')}</Text>
          <View className="flex-row gap-2">
            {TARGET_PRESETS.map((preset) => (
              <AnimatedPressable
                key={preset}
                accessibilityRole="button"
                onPress={() => setValue('targetCount', String(preset))}
                className={cn(
                  'min-h-touch flex-1 items-center justify-center rounded-pill border border-border bg-muted'
                )}
              >
                <Text numeric className="font-ui-semibold text-caption text-foreground">
                  {formatNumber(preset, language)}
                </Text>
              </AnimatedPressable>
            ))}
          </View>
          <Controller
            control={control}
            name="targetCount"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                keyboardType="number-pad"
                accessibilityLabel={t('tasbih.customTargetLabel')}
              />
            )}
          />
          {errors.targetCount ? (
            <Text className="text-caption text-destructive">
              {t('tasbih.targetInvalid', {
                min: formatNumber(MIN_TARGET, language),
                max: formatNumber(MAX_TARGET, language),
              })}
            </Text>
          ) : null}
        </View>

        <Button
          disabled={isSubmitting}
          onPress={() => {
            void handleSubmit(onSubmit)();
          }}
        >
          <Text>{t('tasbih.saveZikr')}</Text>
        </Button>
      </CardContent>
    </Card>
  );
}
