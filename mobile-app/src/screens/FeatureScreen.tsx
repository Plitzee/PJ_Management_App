import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScreenContainer } from '@/components/ScreenContainer';
import { FeatureModules } from '@/screens/features/FeatureModules';
import { RootStackParamList } from '@/navigation/types';
import { featureRegistry } from '@/navigation/featureRegistry';
import { colors } from '@/theme/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'Feature'>;

export function FeatureScreen({ route }: Props) {
  const featureMeta = featureRegistry[route.params.feature];

  return (
    <ScreenContainer>
      <View style={styles.headerCard}>
        <Text style={styles.title}>{featureMeta.icon} {featureMeta.title}</Text>
        <Text style={styles.subtitle}>{featureMeta.subtitle} · {featureMeta.count}</Text>
      </View>
      <FeatureModules feature={route.params.feature} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  headerCard: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    gap: 6,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 2
  },
  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '800'
  },
  subtitle: {
    color: colors.textSoft,
    lineHeight: 20
  }
});
