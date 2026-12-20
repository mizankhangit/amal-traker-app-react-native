import { useColorScheme } from 'nativewind';

import { THEME_COLORS, type ThemeMode } from '@/constants/theme';

export function useAppTheme() {
  const { colorScheme, setColorScheme, toggleColorScheme } = useColorScheme();
  const mode: ThemeMode = colorScheme === 'dark' ? 'dark' : 'light';

  return {
    mode,
    isDark: mode === 'dark',
    colors: THEME_COLORS[mode],
    setColorScheme,
    toggleColorScheme,
  };
}
