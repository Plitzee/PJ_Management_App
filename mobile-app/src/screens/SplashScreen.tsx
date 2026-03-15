import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/theme/colors';

export function SplashScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.glowOne} />
      <View style={styles.glowTwo} />

      <View style={styles.logoWrap}>
        <Text style={styles.logoEmoji}>⚡</Text>
      </View>

      <Text style={styles.title}>TaskFlow</Text>
      <Text style={styles.subtitle}>Build fast. Focus more.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    overflow: 'hidden'
  },
  glowOne: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 160,
    backgroundColor: '#1F4DBA55',
    top: -60,
    right: -80
  },
  glowTwo: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 160,
    backgroundColor: '#0EA5E955',
    bottom: -70,
    left: -60
  },
  logoWrap: {
    width: 86,
    height: 86,
    borderRadius: 28,
    backgroundColor: colors.cardLight,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8
  },
  logoEmoji: {
    fontSize: 36
  },
  title: {
    color: colors.text,
    fontSize: 36,
    fontWeight: '800'
  },
  subtitle: {
    color: colors.textSoft,
    fontSize: 14
  }
});
