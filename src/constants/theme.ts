import { DarkTheme, DefaultTheme } from 'expo-router';

export type ThemeMode = 'light' | 'dark';

export interface ThemePalette {
  background: string;
  foreground: string;
  card: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
  muted: string;
  mutedForeground: string;
  accent: string;
  accentForeground: string;
  gold: string;
  destructive: string;
  border: string;
  statusJamat: string;
  statusPerformed: string;
  statusQaza: string;
  statusMissed: string;
}

/**
 * Runtime mirror of src/global.css for APIs that cannot consume Tailwind classes
 * (Expo Router ThemeProvider, lucide icons, SVG strokes, TextInput placeholders).
 */
export const THEME_COLORS: Record<ThemeMode, ThemePalette> = {
  light: {
    background: 'hsl(43, 26%, 95%)',
    foreground: 'hsl(161, 42%, 12%)',
    card: 'hsl(0, 0%, 100%)',
    primary: 'hsl(152, 69%, 19%)',
    primaryForeground: 'hsl(0, 0%, 100%)',
    secondary: 'hsl(42, 20%, 92%)',
    secondaryForeground: 'hsl(161, 42%, 12%)',
    muted: 'hsl(42, 20%, 92%)',
    mutedForeground: 'hsl(160, 8%, 39%)',
    accent: 'hsl(154, 39%, 93%)',
    accentForeground: 'hsl(152, 69%, 19%)',
    gold: 'hsl(38, 52%, 48%)',
    destructive: 'hsl(4, 76%, 40%)',
    border: 'hsl(42, 18%, 87%)',
    statusJamat: 'hsl(152, 69%, 19%)',
    statusPerformed: 'hsl(152, 69%, 31%)',
    statusQaza: 'hsl(38, 80%, 40%)',
    statusMissed: 'hsl(0, 36%, 45%)',
  },
  dark: {
    background: 'hsl(160, 27%, 6%)',
    foreground: 'hsl(150, 31%, 95%)',
    card: 'hsl(159, 27%, 10%)',
    primary: 'hsl(153, 53%, 43%)',
    primaryForeground: 'hsl(157, 48%, 5%)',
    secondary: 'hsl(159, 25%, 14%)',
    secondaryForeground: 'hsl(150, 31%, 95%)',
    muted: 'hsl(159, 25%, 14%)',
    mutedForeground: 'hsl(155, 12%, 64%)',
    accent: 'hsl(157, 36%, 17%)',
    accentForeground: 'hsl(153, 62%, 68%)',
    gold: 'hsl(39, 55%, 62%)',
    destructive: 'hsl(5, 82%, 65%)',
    border: 'hsl(157, 23%, 18%)',
    statusJamat: 'hsl(153, 53%, 43%)',
    statusPerformed: 'hsl(151, 49%, 53%)',
    statusQaza: 'hsl(40, 72%, 61%)',
    statusMissed: 'hsl(0, 49%, 69%)',
  },
};

export const NAV_THEME = {
  light: {
    ...DefaultTheme,
    dark: false,
    colors: {
      ...DefaultTheme.colors,
      primary: THEME_COLORS.light.primary,
      background: THEME_COLORS.light.background,
      card: THEME_COLORS.light.card,
      text: THEME_COLORS.light.foreground,
      border: THEME_COLORS.light.border,
      notification: THEME_COLORS.light.gold,
    },
  },
  dark: {
    ...DarkTheme,
    dark: true,
    colors: {
      ...DarkTheme.colors,
      primary: THEME_COLORS.dark.primary,
      background: THEME_COLORS.dark.background,
      card: THEME_COLORS.dark.card,
      text: THEME_COLORS.dark.foreground,
      border: THEME_COLORS.dark.border,
      notification: THEME_COLORS.dark.gold,
    },
  },
} as const;

export const ICON_SIZE = {
  xs: 14,
  sm: 16,
  md: 20,
  lg: 24,
  xl: 28,
} as const;

export const RADIUS = {
  control: 14,
  card: 20,
  pill: 9999,
} as const;

export const SPACING = {
  screen: 20,
  section: 24,
  card: 16,
  rowGap: 12,
} as const;

export const FONT_FAMILY = {
  regular: 'HindSiliguri_400Regular',
  medium: 'HindSiliguri_500Medium',
  semibold: 'HindSiliguri_600SemiBold',
  bold: 'HindSiliguri_700Bold',
} as const;

export const LAYOUT = {
  tabBarContentHeight: 62,
  tabBarPaddingTop: 8,
  tabBarMinPaddingBottom: 10,
  tabBarLabelSize: 12,
  tabBarLabelMarginTop: 2,
  tabBarBorderWidth: 1,
} as const;

export const TASBIH = {
  ringSize: 248,
  ringStrokeWidth: 12,
  tapPulseScale: 0.96,
  rippleStartScale: 0.88,
  rippleEndScale: 1.12,
  rippleDuration: 420,
} as const;

export const STATS = {
  barChartHeight: 132,
  barRadius: 6,
  heatCellHeight: 38,
} as const;

export const MOTION = {
  pressScale: 0.97,
  iconActiveScale: 1.08,
  entryOffset: 8,
  switchThumbTravel: 22,
  duration: {
    fast: 140,
    normal: 220,
    slow: 320,
  },
  staggerStep: 55,
  spring: {
    snappy: {
      damping: 18,
      stiffness: 340,
      mass: 0.8,
    },
    gentle: {
      damping: 22,
      stiffness: 210,
      mass: 0.9,
    },
  },
} as const;
