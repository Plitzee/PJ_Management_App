import React, { useEffect, useState } from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/types';
import { MainTabs } from '@/navigation/MainTabs';
import { DetailScreen } from '@/screens/DetailScreen';
import { ProjectDetailScreen } from '@/screens/ProjectDetailScreen';
import { FeatureScreen } from '@/screens/FeatureScreen';
import { SplashScreen } from '@/screens/SplashScreen';
import { AuthStack } from '@/navigation/AuthStack';
import { useAuthStore } from '@/store/authStore';
import { colors } from '@/theme/colors';
import { featureRegistry } from '@/navigation/featureRegistry';
import { useThemeStore } from '@/store/themeStore';

const RootStack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const mode = useThemeStore((state) => state.mode);
  const [booting, setBooting] = useState(true);

  const navTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: colors.background,
      card: colors.surface,
      text: colors.text,
      border: colors.border,
      primary: colors.primary
    }
  };

  useEffect(() => {
    // Simulate app bootstrap (token restore, config fetch, etc.).
    const timer = setTimeout(() => setBooting(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (booting) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer key={mode} theme={navTheme}>
      {/* Switch flow by auth state. */}
      {isLoggedIn ? (
        <RootStack.Navigator>
          <RootStack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
          <RootStack.Screen
            name="Detail"
            component={DetailScreen}
            options={{
              title: 'Chi tiết task',
              headerStyle: { backgroundColor: colors.surface },
              headerTintColor: colors.text,
              headerShadowVisible: true
            }}
          />
          <RootStack.Screen
            name="Feature"
            component={FeatureScreen}
            options={({ route }) => ({
              title: featureRegistry[route.params.feature].title,
              headerStyle: { backgroundColor: colors.surface },
              headerTintColor: colors.text,
              headerShadowVisible: true
            })}
          />
          <RootStack.Screen
            name="ProjectDetail"
            component={ProjectDetailScreen}
            options={() => ({
              title: 'Chi tiết dự án',
              headerStyle: { backgroundColor: colors.surface },
              headerTintColor: colors.text,
              headerShadowVisible: true
            })}
          />
        </RootStack.Navigator>
      ) : (
        <AuthStack />
      )}
    </NavigationContainer>
  );
}
