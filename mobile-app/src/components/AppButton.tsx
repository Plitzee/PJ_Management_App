import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { colors } from '@/theme/colors';

type Props = {
  title: string;
  onPress: () => void;
  loading?: boolean;
  variant?: 'primary' | 'danger' | 'secondary';
};

export function AppButton({ title, onPress, loading = false, variant = 'primary' }: Props) {
  const variantStyle =
    variant === 'danger'
      ? styles.danger
      : variant === 'secondary'
      ? styles.secondary
      : styles.primary;

  return (
    <Pressable style={({ pressed }) => [styles.button, variantStyle, pressed && !loading && styles.pressed]} onPress={onPress} disabled={loading}>
      {loading ? <ActivityIndicator color={variant === 'secondary' ? colors.text : '#fff'} /> : <Text style={[styles.text, variant === 'secondary' && styles.textSecondary]}>{title}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
    paddingVertical: 13,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48
  },
  primary: {
    backgroundColor: colors.primary,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 4
  },
  danger: {
    backgroundColor: colors.danger
  },
  secondary: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border
  },
  text: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
    letterSpacing: 0.1
  },
  textSecondary: {
    color: colors.text
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }]
  }
});
