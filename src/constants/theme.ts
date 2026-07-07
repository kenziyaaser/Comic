import { Platform } from 'react-native';

export const Colors = {
  background: "#0F172A",
  card: "#1E293B",
  primary: "#7C3AED",
  secondary: "#06B6D4",
  accent: "#F43F5E",
  textPrimary: "#FFFFFF",
  textSecondary: "#94A3B8",
  border: "#334155",
} as const;

export const Fonts = Platform.select({
  ios: {
    sans: 'System',
    serif: 'Georgia',
    rounded: 'System',
    mono: 'Courier',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const MaxContentWidth = 800;
