export type ThemeMode = 'light' | 'dark';

type Palette = {
  background: string;
  surface: string;
  surfaceAlt: string;
  card: string;
  cardLight: string;
  text: string;
  textMuted: string;
  textSoft: string;
  primary: string;
  primarySoft: string;
  cyan: string;
  violet: string;
  success: string;
  warning: string;
  danger: string;
  border: string;
  white: string;
};

const lightPalette: Palette = {
  background: '#F3F6FB',
  surface: '#FFFFFF',
  surfaceAlt: '#F8FAFD',
  card: '#FFFFFF',
  cardLight: '#F4F8FF',
  text: '#0F172A',
  textMuted: '#475569',
  textSoft: '#64748B',
  primary: '#0EA5E9',
  primarySoft: '#DCEFFE',
  cyan: '#06B6D4',
  violet: '#8B5CF6',
  success: '#16A34A',
  warning: '#D97706',
  danger: '#DC2626',
  border: '#D9E2EF',
  white: '#FFFFFF'
};

const darkPalette: Palette = {
  background: '#070B14',
  surface: '#0F172A',
  surfaceAlt: '#111C33',
  card: '#16233D',
  cardLight: '#1A2C4A',
  text: '#EEF4FF',
  textMuted: '#9FB0C7',
  textSoft: '#7F93B2',
  primary: '#4F8CFF',
  primarySoft: '#2A62CC',
  cyan: '#22D3EE',
  violet: '#8B5CF6',
  success: '#22C55E',
  warning: '#F59E0B',
  danger: '#EF4444',
  border: '#2A3E63',
  white: '#FFFFFF'
};

export const colors: Palette = { ...lightPalette };

export function applyTheme(mode: ThemeMode) {
  const nextPalette = mode === 'dark' ? darkPalette : lightPalette;
  Object.assign(colors, nextPalette);
}

export function getStatusBarStyle(mode: ThemeMode): 'light' | 'dark' {
  return mode === 'dark' ? 'light' : 'dark';
}
