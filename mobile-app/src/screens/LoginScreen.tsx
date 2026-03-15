import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useMutation } from '@tanstack/react-query';
import { AuthStackParamList } from '@/navigation/types';
import { ScreenContainer } from '@/components/ScreenContainer';
import { AppTextInput } from '@/components/AppTextInput';
import { AppButton } from '@/components/AppButton';
import { colors } from '@/theme/colors';
import { authService } from '@/services/authService';
import { useAuthStore } from '@/store/authStore';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState('user@taskflow.dev');
  const [password, setPassword] = useState('1234');
  const setUser = useAuthStore((state) => state.setUser);

  const loginMutation = useMutation({
    mutationFn: () => authService.login(email.trim(), password),
    onSuccess: (user) => {
      setUser(user);
    },
    onError: (error: Error) => {
      Alert.alert('Đăng nhập thất bại', error.message);
    }
  });

  return (
    <ScreenContainer scrollable style={styles.container}>
      <View style={styles.glowOne} />
      <View style={styles.glowTwo} />

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.centerWrap}>
        <View style={styles.authPanel}>
          <View style={styles.header}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>TASKFLOW</Text>
            </View>
            <Text style={styles.title}>Đăng nhập</Text>
            <Text style={styles.subtitle}>Chào mừng bạn quay lại, cùng hoàn thành mục tiêu hôm nay.</Text>
          </View>

          <View style={styles.formCard}>
            <View style={styles.form}>
              <AppTextInput label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
              <AppTextInput label="Mật khẩu" value={password} onChangeText={setPassword} secureTextEntry />

              <AppButton title="Đăng nhập" onPress={() => loginMutation.mutate()} loading={loginMutation.isPending} />
              <AppButton title="Tạo tài khoản" onPress={() => navigation.navigate('Register')} variant="secondary" />
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    overflow: 'hidden'
  },
  centerWrap: {
    flex: 1,
    justifyContent: 'center'
  },
  authPanel: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center'
  },
  glowOne: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 120,
    top: -90,
    right: -80,
    backgroundColor: '#2457CA66'
  },
  glowTwo: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    left: -50,
    bottom: -20,
    backgroundColor: '#0EA5E944'
  },
  header: {
    gap: 10,
    marginBottom: 20,
    zIndex: 2
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#EAF6FE',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5
  },
  badgeText: {
    color: colors.cyan,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1
  },
  title: {
    color: colors.text,
    fontSize: 34,
    fontWeight: '800'
  },
  subtitle: {
    color: colors.textSoft,
    lineHeight: 22
  },
  formCard: {
    zIndex: 2,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 22,
    backgroundColor: colors.surface,
    padding: 16,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 3
  },
  form: {
    gap: 12
  }
});
