import {
  authenticateAsync,
  hasHardwareAsync,
  isEnrolledAsync,
} from 'expo-local-authentication';
import { Platform } from 'react-native';

const IS_NATIVE = Platform.OS === 'ios' || Platform.OS === 'android';

export async function canUseAppLock(): Promise<boolean> {
  if (!IS_NATIVE) {
    return false;
  }

  try {
    const [hasHardware, isEnrolled] = await Promise.all([
      hasHardwareAsync(),
      isEnrolledAsync(),
    ]);
    return hasHardware && isEnrolled;
  } catch {
    return false;
  }
}

export async function authenticateUser(
  promptMessage: string,
  cancelLabel: string
): Promise<boolean> {
  if (!IS_NATIVE) {
    return true;
  }

  try {
    const result = await authenticateAsync({
      promptMessage,
      cancelLabel,
      fallbackLabel: cancelLabel,
    });
    return result.success;
  } catch {
    return false;
  }
}
