import 'react-native-gesture-handler';
import React, { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { StatusBar } from 'expo-status-bar';
import { AppNavigator } from './src/navigation/AppNavigator';
import { getStatusBarStyle } from './src/theme/colors';
import { useThemeStore } from './src/store/themeStore';

const queryClient = new QueryClient();

export default function App() {
  const mode = useThemeStore((state) => state.mode);
  const initialized = useThemeStore((state) => state.initialized);
  const initializeTheme = useThemeStore((state) => state.initializeTheme);

  useEffect(() => {
    initializeTheme();
  }, [initializeTheme]);

  if (!initialized) {
    return null;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaProvider>
        <StatusBar style={getStatusBarStyle(mode)} />
        <AppNavigator />
      </SafeAreaProvider>
    </QueryClientProvider>
  );
}
