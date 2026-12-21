import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

const HAPTICS_SUPPORTED = Platform.OS === 'ios' || Platform.OS === 'android';

export function triggerLightImpact(enabled: boolean): void {
  if (!enabled || !HAPTICS_SUPPORTED) {
    return;
  }
  void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
}

export function triggerSelectionHaptic(enabled: boolean): void {
  if (!enabled || !HAPTICS_SUPPORTED) {
    return;
  }
  void Haptics.selectionAsync().catch(() => {});
}

export function triggerSuccessNotification(enabled: boolean): void {
  if (!enabled || !HAPTICS_SUPPORTED) {
    return;
  }
  void Haptics.notificationAsync(
    Haptics.NotificationFeedbackType.Success
  ).catch(() => {});
}
