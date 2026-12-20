import { FadeInDown, useReducedMotion } from 'react-native-reanimated';

import { MOTION } from '@/constants/theme';

export function useSectionEnter(step = 0) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return undefined;
  }

  return FadeInDown.duration(MOTION.duration.normal)
    .delay(step * MOTION.staggerStep)
    .springify()
    .damping(MOTION.spring.gentle.damping);
}
