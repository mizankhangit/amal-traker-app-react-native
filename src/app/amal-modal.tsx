import { zodResolver } from '@hookform/resolvers/zod';
import { router, useLocalSearchParams } from 'expo-router';
import { Archive, X } from 'lucide-react-native';
import * as React from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { z } from 'zod';

import { ScreenContainer } from '@/components/layout/screen-container';
import { ScreenHeader } from '@/components/layout/screen-header';
import { AnimatedPressable } from '@/components/ui/animated-pressable';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import { Input } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { normalizeLanguage } from '@/i18n';
import { formatNumber, parseLocalizedInteger } from '@/lib/format';
import { cn } from '@/lib/utils';
import { useAppDataStore } from '@/store/use-app-data-store';
import {
  AMAL_CATEGORIES,
  TRACKING_TYPES,
  amalCategorySchema,
  trackingTypeSchema,
} from '@/types/amal.types';

const MIN_TARGET = 1;
const MAX_TARGET = 100000;

const amalFormSchema = z
  .object({
    title: z.string().trim().min(1, 'titleRequired').max(120),
    altTitle: z.string().trim().max(120),
    category: amalCategorySchema,
    trackingType: trackingTypeSchema,
    targetValue: z.string().trim(),
    unit: z.string().trim().max(40),
  })
  .superRefine((data, ctx) => {
    if (data.trackingType === 'counter') {
      const parsed = parseLocalizedInteger(data.targetValue);
      if (
        !data.targetValue ||
        !Number.isInteger(parsed) ||
        parsed < MIN_TARGET ||
        parsed > MAX_TARGET
      ) {
        ctx.addIssue({
          code: 'custom',
          path: ['targetValue'],
          message: 'targetInvalid',
        });
      }
    }
  });

type AmalFormValues = z.infer<typeof amalFormSchema>;

export default function AmalModalScreen() {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(i18n.language);
  const { id } = useLocalSearchParams<{ id?: string }>();

  const amals = useAppDataStore((state) => state.amals);
  const addAmal = useAppDataStore((state) => state.addAmal);
  const editAmal = useAppDataStore((state) => state.editAmal);
  const archiveAmal = useAppDataStore((state) => state.archiveAmal);

  const existing = React.useMemo(
    () => (id ? amals.find((item) => item.id === id) : undefined),
    [amals, id]
  );
  const isEditing = Boolean(existing);

  const [confirmArchive, setConfirmArchive] = React.useState(false);
  const [submitError, setSubmitError] = React.useState(false);

  const initialPrimaryTitle = existing
    ? language === 'bn'
      ? existing.titleBn
      : existing.titleEn
    : '';
  const initialAltTitle = existing
    ? language === 'bn'
      ? existing.titleEn
      : existing.titleBn
    : '';
  const initialUnit = existing
    ? (language === 'bn' ? existing.unitBn : existing.unitEn) ?? ''
    : '';

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AmalFormValues>({
    resolver: zodResolver(amalFormSchema),
    defaultValues: {
      title: initialPrimaryTitle,
      altTitle: initialAltTitle === initialPrimaryTitle ? '' : initialAltTitle,
      category: existing?.category ?? 'custom',
      trackingType: existing?.trackingType ?? 'checkbox',
      targetValue: String(existing?.targetValue ?? 100),
      unit: initialUnit,
    },
  });

  const trackingType = useWatch({ control, name: 'trackingType' });
  const altLangLabel =
    language === 'bn'
      ? t('settings.languageEnglish')
      : t('settings.languageBangla');

  async function onSubmit(values: AmalFormValues) {
    setSubmitError(false);

    const primaryTitle = values.title.trim();
    const secondaryTitle = values.altTitle.trim() || primaryTitle;
    const titleBn = language === 'bn' ? primaryTitle : secondaryTitle;
    const titleEn = language === 'bn' ? secondaryTitle : primaryTitle;
    const targetValue =
      values.trackingType === 'counter'
        ? parseLocalizedInteger(values.targetValue)
        : 1;
    const cleanUnit =
      values.trackingType === 'counter' && values.unit.trim().length > 0
        ? values.unit.trim()
        : null;

    const unitUnchanged = cleanUnit === (initialUnit.trim() || null);
    const payload = {
      titleEn,
      titleBn,
      category: values.category,
      trackingType: values.trackingType,
      targetValue,
      unitEn:
        language === 'bn'
          ? unitUnchanged && existing
            ? existing.unitEn
            : cleanUnit
          : cleanUnit,
      unitBn:
        language === 'bn'
          ? cleanUnit
          : unitUnchanged && existing
            ? existing.unitBn
            : cleanUnit,
    };

    try {
      if (existing) {
        await editAmal(existing.id, payload);
      } else {
        await addAmal(payload);
      }
      router.back();
    } catch {
      setSubmitError(true);
    }
  }

  async function handleConfirmArchive() {
    if (!existing) {
      return;
    }
    try {
      await archiveAmal(existing.id);
      router.back();
    } catch {
      setSubmitError(true);
    }
  }

  return (
    <ScreenContainer>
      <ScreenHeader
        title={isEditing ? t('amalModal.editTitle') : t('amalModal.title')}
        subtitle={
          isEditing ? t('amalModal.editSubtitle') : t('amalModal.subtitle')
        }
        rightAction={
          <Button
            size="icon"
            variant="secondary"
            onPress={() => router.back()}
            accessibilityLabel={t('amalModal.closeLabel')}
          >
            <Icon as={X} size="md" color="secondaryForeground" />
          </Button>
        }
      />

      <Card className="gap-5">
        <View className="gap-2">
          <Text variant="label">{t('amalModal.titleLabel')}</Text>
          <Controller
            control={control}
            name="title"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                placeholder={t('amalModal.titlePlaceholder')}
                accessibilityLabel={t('amalModal.titleLabel')}
              />
            )}
          />
          {errors.title ? (
            <Text className="text-caption text-destructive">
              {t('amalModal.errors.titleRequired')}
            </Text>
          ) : null}
        </View>

        <View className="gap-2">
          <Text variant="label">
            {t('amalModal.altTitleLabel', { lang: altLangLabel })}
          </Text>
          <Controller
            control={control}
            name="altTitle"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                placeholder={t('amalModal.altTitlePlaceholder')}
                accessibilityLabel={t('amalModal.altTitleLabel', {
                  lang: altLangLabel,
                })}
              />
            )}
          />
        </View>

        <View className="gap-2">
          <Text variant="label">{t('amalModal.categoryLabel')}</Text>
          <Controller
            control={control}
            name="category"
            render={({ field: { onChange, value } }) => (
              <View className="flex-row flex-wrap gap-2">
                {AMAL_CATEGORIES.map((category) => {
                  const selected = value === category;
                  const label = t(`amal.categories.${category}`);

                  return (
                    <AnimatedPressable
                      key={category}
                      accessibilityRole="button"
                      accessibilityState={{ selected }}
                      accessibilityLabel={label}
                      onPress={() => onChange(category)}
                      className={cn(
                        'min-h-touch items-center justify-center rounded-pill border px-3.5 py-2',
                        selected
                          ? 'border-primary bg-accent'
                          : 'border-border bg-muted'
                      )}
                    >
                      <Text
                        className={cn(
                          'text-caption',
                          selected
                            ? 'font-ui-semibold text-accent-foreground'
                            : 'font-ui-medium text-foreground'
                        )}
                      >
                        {label}
                      </Text>
                    </AnimatedPressable>
                  );
                })}
              </View>
            )}
          />
        </View>

        <View className="gap-2">
          <Text variant="label">{t('amalModal.typeLabel')}</Text>
          <Controller
            control={control}
            name="trackingType"
            render={({ field: { onChange, value } }) => (
              <View className="flex-row gap-1 rounded-pill border border-border bg-muted p-1">
                {TRACKING_TYPES.map((typeOption) => {
                  const selected = value === typeOption;
                  const label = t(`amal.types.${typeOption}`);

                  return (
                    <AnimatedPressable
                      key={typeOption}
                      accessibilityRole="radio"
                      accessibilityState={{ checked: selected }}
                      accessibilityLabel={label}
                      onPress={() => onChange(typeOption)}
                      className={cn(
                        'min-h-touch flex-1 items-center justify-center rounded-pill border px-3 py-2',
                        selected
                          ? 'border-border bg-card'
                          : 'border-transparent bg-transparent'
                      )}
                    >
                      <Text
                        className={cn(
                          'text-caption',
                          selected
                            ? 'font-ui-semibold text-primary'
                            : 'font-ui-medium text-muted-foreground'
                        )}
                      >
                        {label}
                      </Text>
                    </AnimatedPressable>
                  );
                })}
              </View>
            )}
          />
        </View>

        {trackingType === 'counter' ? (
          <View className="flex-row gap-3">
            <View className="flex-1 gap-2">
              <Text variant="label">{t('amalModal.targetLabel')}</Text>
              <Controller
                control={control}
                name="targetValue"
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    keyboardType="number-pad"
                    placeholder={t('amalModal.targetPlaceholder')}
                    accessibilityLabel={t('amalModal.targetLabel')}
                  />
                )}
              />
              {errors.targetValue ? (
                <Text className="text-caption text-destructive">
                  {t('amalModal.errors.targetInvalid', {
                    min: formatNumber(MIN_TARGET, language),
                    max: formatNumber(MAX_TARGET, language),
                  })}
                </Text>
              ) : null}
            </View>
            <View className="flex-1 gap-2">
              <Text variant="label">{t('amalModal.unitLabel')}</Text>
              <Controller
                control={control}
                name="unit"
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    placeholder={t('amalModal.unitPlaceholder')}
                    accessibilityLabel={t('amalModal.unitLabel')}
                  />
                )}
              />
            </View>
          </View>
        ) : null}

        {submitError ? (
          <Text className="text-caption text-destructive">
            {t('amalModal.errors.saveFailed')}
          </Text>
        ) : null}

        <Button
          disabled={isSubmitting}
          onPress={() => {
            void handleSubmit(onSubmit)();
          }}
        >
          <Text>
            {isEditing ? t('amalModal.saveEdit') : t('amalModal.saveAdd')}
          </Text>
        </Button>
      </Card>

      {isEditing ? (
        confirmArchive ? (
          <Card className="border-destructive/35 bg-destructive/10">
            <CardHeader>
              <CardTitle>{t('amalModal.archiveConfirmTitle')}</CardTitle>
              <CardDescription>
                {t('amalModal.archiveConfirmDescription')}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-row gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onPress={() => setConfirmArchive(false)}
              >
                <Text>{t('amalModal.cancel')}</Text>
              </Button>
              <Button
                variant="destructive"
                className="flex-1"
                onPress={() => {
                  void handleConfirmArchive();
                }}
              >
                <Text>{t('amalModal.archiveConfirmAction')}</Text>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Button variant="outline" onPress={() => setConfirmArchive(true)}>
            <Icon as={Archive} size="sm" color="destructive" />
            <Text className="text-destructive">
              {t('amalModal.archiveButton')}
            </Text>
          </Button>
        )
      ) : null}
    </ScreenContainer>
  );
}
