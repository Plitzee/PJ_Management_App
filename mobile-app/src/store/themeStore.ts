import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { applyTheme, ThemeMode } from '@/theme/colors';

const THEME_KEY = 'taskflow-theme-mode';

type ThemeState = {
  mode: ThemeMode;
  initialized: boolean;
  initializeTheme: () => Promise<void>;
  toggleTheme: () => Promise<ThemeMode>;
};

export const useThemeStore = create<ThemeState>((set, get) => ({
  mode: 'light',
  initialized: false,
  initializeTheme: async () => {
    try {
      const saved = await AsyncStorage.getItem(THEME_KEY);
      const mode: ThemeMode = saved === 'dark' ? 'dark' : 'light';
      applyTheme(mode);
      set({ mode, initialized: true });
    } catch {
      applyTheme('light');
      set({ mode: 'light', initialized: true });
    }
  },
  toggleTheme: async () => {
    const nextMode: ThemeMode = get().mode === 'light' ? 'dark' : 'light';
    applyTheme(nextMode);
    set({ mode: nextMode });
    await AsyncStorage.setItem(THEME_KEY, nextMode);
    return nextMode;
  }
}));
