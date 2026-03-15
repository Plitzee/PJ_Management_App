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

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export function RegisterScreen({ navigation }: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const setUser = useAuthStore((state) => state.setUser);

  const registerMutation = useMutation({
    mutationFn: () => authService.register(name.trim(), email.trim(), password),
    onSuccess: (user) => {
      setUser(user);
    },
    onError: (error: Error) => {
      Alert.alert('Tạo tài khoản thất bại', error.message);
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
              <Text style={styles.badgeText}>NEW ACCOUNT</Text>
            </View>
            <Text style={styles.title}>Đăng ký</Text>
            <Text style={styles.subtitle}>Tạo tài khoản mới để bắt đầu quản lý công việc chuyên nghiệp hơn.</Text>
          </View>

          <View style={styles.formCard}>
            <View style={styles.form}>
              <AppTextInput label="Họ tên" value={name} onChangeText={setName} />
              <AppTextInput label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
              <AppTextInput label="Mật khẩu" value={password} onChangeText={setPassword} secureTextEntry />

              <AppButton title="Tạo tài khoản" onPress={() => registerMutation.mutate()} loading={registerMutation.isPending} />
              <AppButton title="Quay lại đăng nhập" onPress={() => navigation.goBack()} variant="secondary" />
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
    backgroundColor: '#8B5CF644'
  },
  header: {
    gap: 10,
    marginBottom: 20,
    zIndex: 2
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#F2EFFF',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5
  },
  badgeText: {
    color: colors.violet,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8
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
