import type { LucideIcon } from 'lucide-react-native';

import { ICON_SIZE, type ThemePalette } from '@/constants/theme';
import { useAppTheme } from '@/hooks/use-app-theme';

export type IconColorToken = keyof ThemePalette;
export type IconSizeToken = keyof typeof ICON_SIZE;

export interface IconProps {
  as: LucideIcon;
  color?: IconColorToken;
  size?: IconSizeToken;
  strokeWidth?: number;
}

export function Icon({
  as: IconComponent,
  color = 'foreground',
  size = 'md',
  strokeWidth = 2,
}: IconProps) {
  const { colors } = useAppTheme();

  return (
    <IconComponent
      color={colors[color]}
      size={ICON_SIZE[size]}
      strokeWidth={strokeWidth}
    />
  );
}
