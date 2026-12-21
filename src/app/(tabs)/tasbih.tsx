import {
  Archive,
  CheckCircle2,
  Plus,
  RotateCcw,
  Undo2,
  Vibrate,
  VibrateOff,
} from 'lucide-react-native';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, View } from 'react-native';
import Animated, { FadeInDown, useReducedMotion } from 'react-native-reanimated';

import { ScreenContainer } from '@/components/layout/screen-container';
import { ScreenHeader } from '@/components/layout/screen-header';
import { CustomZikrCard } from '@/components/tasbih/custom-zikr-card';
import { TasbihRing } from '@/components/tasbih/tasbih-ring';
import { AnimatedPressable } from '@/components/ui/animated-pressable';
import { Badge } from '@/components/ui/badge';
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
import { MOTION } from '@/constants/theme';
import { useSectionEnter } from '@/hooks/use-section-enter';
import { normalizeLanguage } from '@/i18n';
import { formatNumber } from '@/lib/format';
import {
  triggerLightImpact,
  triggerSelectionHaptic,
  triggerSuccessNotification,
} from '@/lib/haptics';
import { cn } from '@/lib/utils';
import { useAppDataStore } from '@/store/use-app-data-store';
import { useSettingsStore } from '@/store/use-settings-store';
import type { TasbihInput } from '@/types/amal.types';

export default function TasbihScreen() {
  const { t, i18n } = useTranslation();
  const language = normalizeLanguage(i18n.language);
  const reducedMotion = useReducedMotion();

  const tasbihItems = useAppDataStore((state) => state.tasbihItems);
  const tasbihLogs = useAppDataStore((state) => state.tasbihLogs);
  const saveTasbihProgress = useAppDataStore((state) => state.saveTasbihProgress);
  const addTasbihItem = useAppDataStore((state) => state.addTasbihItem);
  const archiveTasbihItem = useAppDataStore((state) => state.archiveTasbihItem);

  const hapticsEnabled = useSettingsStore((state) => state.settings.hapticsEnabled);
  const updateSettings = useSettingsStore((state) => state.updateSettings);

  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [showCustomForm, setShowCustomForm] = React.useState(false);
  const [confirmReset, setConfirmReset] = React.useState(false);
  const [confirmArchive, setConfirmArchive] = React.useState(false);
  const [tapTrigger, setTapTrigger] = React.useState(0);

  const enterHeader = useSectionEnter(0);
  const enterSelector = useSectionEnter(1);
  const enterCounter = useSectionEnter(2);
  const enterActions = useSectionEnter(3);

  const activeItem =
    tasbihItems.find((item) => item.id === selectedId) ?? tasbihItems[0] ?? null;

  const activeLog = activeItem
    ? tasbihLogs.find((log) => log.tasbihId === activeItem.id)
    : undefined;

  const totalCount = activeLog?.count ?? 0;
  const targetCount = activeItem?.targetCount ?? 33;
  const completedRounds = Math.floor(totalCount / targetCount);
  const currentInRound =
    totalCount === 0
      ? 0
      : totalCount % targetCount === 0
        ? targetCount
        : totalCount % targetCount;
  const isRoundComplete = totalCount > 0 && totalCount % targetCount === 0;

  const allTodayTotal = tasbihLogs.reduce((sum, log) => sum + log.count, 0);

  function handleSelectZikr(id: string) {
    setSelectedId(id);
    setConfirmReset(false);
    setConfirmArchive(false);
    triggerSelectionHaptic(hapticsEnabled);
  }

  function handleTapCounter() {
    if (!activeItem) {
      return;
    }

    const nextCount = totalCount + 1;
    const nextRounds = Math.floor(nextCount / activeItem.targetCount);
    const completedNow = nextCount % activeItem.targetCount === 0;

    setTapTrigger((prev) => prev + 1);
    setConfirmReset(false);
    if (completedNow) {
      triggerSuccessNotification(hapticsEnabled);
    } else {
      triggerLightImpact(hapticsEnabled);
    }

    void saveTasbihProgress(activeItem.id, nextCount, nextRounds);
  }

  function handleUndo() {
    if (!activeItem || totalCount <= 0) {
      return;
    }
    const nextCount = totalCount - 1;
    const nextRounds = Math.floor(nextCount / activeItem.targetCount);
    triggerSelectionHaptic(hapticsEnabled);
    void saveTasbihProgress(activeItem.id, nextCount, nextRounds);
  }

  function handleConfirmReset() {
    if (!activeItem) {
      return;
    }
    setConfirmReset(false);
    triggerSelectionHaptic(hapticsEnabled);
    void saveTasbihProgress(activeItem.id, 0, 0);
  }

  async function handleCreateCustomZikr(input: TasbihInput) {
    const created = await addTasbihItem(input);
    setSelectedId(created.id);
    triggerSuccessNotification(hapticsEnabled);
  }

  async function handleConfirmArchiveZikr() {
    if (!activeItem || activeItem.isDefault) {
      return;
    }
    setConfirmArchive(false);
    await archiveTasbihItem(activeItem.id);
    setSelectedId(null);
    triggerSelectionHaptic(hapticsEnabled);
  }

  function handleToggleHaptics() {
    const next = !hapticsEnabled;
    if (next) {
      triggerSelectionHaptic(true);
    }
    void updateSettings({ hapticsEnabled: next });
  }

  const activeTitle = activeItem
    ? language === 'bn'
      ? activeItem.titleBn
      : activeItem.titleEn
    : '';

  return (
    <ScreenContainer>
      <Animated.View entering={enterHeader}>
        <ScreenHeader
          title={t('tasbih.title')}
          subtitle={t('tasbih.allTodayTotal', {
            total: formatNumber(allTodayTotal, language),
          })}
          rightAction={
            <View className="flex-row items-center gap-2">
              <Button
                size="icon"
                variant={hapticsEnabled ? 'accent' : 'secondary'}
                onPress={handleToggleHaptics}
                accessibilityLabel={
                  hapticsEnabled ? t('tasbih.hapticsOn') : t('tasbih.hapticsOff')
                }
              >
                <Icon
                  as={hapticsEnabled ? Vibrate : VibrateOff}
                  size="md"
                  color={hapticsEnabled ? 'accentForeground' : 'mutedForeground'}
                />
              </Button>
              <Button
                size="icon"
                variant="accent"
                onPress={() => setShowCustomForm((prev) => !prev)}
                accessibilityLabel={t('tasbih.addCustomLabel')}
              >
                <Icon as={Plus} size="md" color="accentForeground" />
              </Button>
            </View>
          }
        />
      </Animated.View>

      {showCustomForm ? (
        <Animated.View
          entering={
            reducedMotion ? undefined : FadeInDown.duration(MOTION.duration.fast)
          }
        >
          <CustomZikrCard
            onCreate={handleCreateCustomZikr}
            onClose={() => setShowCustomForm(false)}
          />
        </Animated.View>
      ) : null}

      <Animated.View entering={enterSelector}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerClassName="gap-2"
        >
          {tasbihItems.map((item) => {
            const selected = activeItem?.id === item.id;
            const label = language === 'bn' ? item.titleBn : item.titleEn;

            return (
              <AnimatedPressable
                key={item.id}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                accessibilityLabel={label}
                onPress={() => handleSelectZikr(item.id)}
                className={cn(
                  'min-h-touch items-center justify-center rounded-pill border px-4 py-2',
                  selected
                    ? 'border-primary bg-primary'
                    : 'border-border bg-card'
                )}
              >
                <Text
                  className={cn(
                    'text-caption',
                    selected
                      ? 'font-ui-semibold text-primary-foreground'
                      : 'font-ui-medium text-foreground'
                  )}
                >
                  {label}
                </Text>
              </AnimatedPressable>
            );
          })}
        </ScrollView>
      </Animated.View>

      {activeItem ? (
        <>
          <Animated.View entering={enterCounter}>
            <Card className="items-center gap-4 py-6">
              <View className="items-center gap-1">
                <Text variant="section">{activeTitle}</Text>
                {isRoundComplete ? (
                  <Badge variant="gold" className="self-center">
                    <Icon as={CheckCircle2} size="xs" color="gold" />
                    <Text numeric>
                      {t('tasbih.roundComplete', {
                        count: formatNumber(completedRounds, language),
                      })}
                    </Text>
                  </Badge>
                ) : (
                  <Text variant="caption">{t('tasbih.tapHint')}</Text>
                )}
              </View>

              <TasbihRing
                currentInRound={currentInRound}
                targetCount={targetCount}
                displayCount={formatNumber(currentInRound, language)}
                targetCaption={t('tasbih.ofTarget', {
                  target: formatNumber(targetCount, language),
                })}
                arabicTitle={activeItem.titleAr}
                accessibilityLabel={`${activeTitle} ${formatNumber(currentInRound, language)}`}
                tapTrigger={tapTrigger}
                isRoundComplete={isRoundComplete}
                onTap={handleTapCounter}
              />

              <View className="w-full flex-row gap-2">
                <View className="flex-1 items-center gap-0.5 rounded-control bg-muted py-2.5">
                  <Text variant="caption">{t('tasbih.roundsLabel')}</Text>
                  <Text numeric variant="section">
                    {formatNumber(completedRounds, language)}
                  </Text>
                </View>
                <View className="flex-1 items-center gap-0.5 rounded-control bg-muted py-2.5">
                  <Text variant="caption">{t('tasbih.targetLabel')}</Text>
                  <Text numeric variant="section">
                    {formatNumber(targetCount, language)}
                  </Text>
                </View>
                <View className="flex-1 items-center gap-0.5 rounded-control bg-accent py-2.5">
                  <Text variant="caption" className="text-accent-foreground">
                    {t('tasbih.todayTotalLabel')}
                  </Text>
                  <Text numeric variant="section" className="text-accent-foreground">
                    {formatNumber(totalCount, language)}
                  </Text>
                </View>
              </View>
            </Card>
          </Animated.View>

          <Animated.View entering={enterActions} className="gap-3">
            <View className="flex-row gap-3">
              <Button
                variant="outline"
                className="flex-1"
                disabled={totalCount <= 0}
                onPress={handleUndo}
              >
                <Icon as={Undo2} size="sm" color="foreground" />
                <Text>{t('tasbih.undo')}</Text>
              </Button>
              <Button
                variant="secondary"
                className="flex-1"
                disabled={totalCount <= 0}
                onPress={() => setConfirmReset((prev) => !prev)}
              >
                <Icon as={RotateCcw} size="sm" color="secondaryForeground" />
                <Text>{t('tasbih.reset')}</Text>
              </Button>
            </View>

            {confirmReset ? (
              <Card className="border-destructive/35 bg-destructive/10">
                <CardHeader>
                  <CardTitle>{t('tasbih.resetConfirmTitle')}</CardTitle>
                  <CardDescription>
                    {t('tasbih.resetConfirmDescription')}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-row gap-3">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onPress={() => setConfirmReset(false)}
                  >
                    <Text>{t('tasbih.cancel')}</Text>
                  </Button>
                  <Button
                    variant="destructive"
                    className="flex-1"
                    onPress={handleConfirmReset}
                  >
                    <Text>{t('tasbih.resetConfirmAction')}</Text>
                  </Button>
                </CardContent>
              </Card>
            ) : null}

            {!activeItem.isDefault ? (
              confirmArchive ? (
                <Card className="border-destructive/35 bg-destructive/10">
                  <CardContent className="flex-row gap-3 pt-0">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onPress={() => setConfirmArchive(false)}
                    >
                      <Text>{t('tasbih.cancel')}</Text>
                    </Button>
                    <Button
                      variant="destructive"
                      className="flex-1"
                      onPress={() => {
                        void handleConfirmArchiveZikr();
                      }}
                    >
                      <Text>{t('tasbih.archiveZikr')}</Text>
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <Button
                  variant="ghost"
                  onPress={() => setConfirmArchive(true)}
                >
                  <Icon as={Archive} size="sm" color="destructive" />
                  <Text className="text-destructive">
                    {t('tasbih.archiveZikr')}
                  </Text>
                </Button>
              )
            ) : null}
          </Animated.View>
        </>
      ) : null}
    </ScreenContainer>
  );
}
