import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScreenContainer } from '@/components/ScreenContainer';
import { RootStackParamList } from '@/navigation/types';
import { featureKeys, featureRegistry } from '@/navigation/featureRegistry';
import { colors } from '@/theme/colors';

type NavType = NativeStackNavigationProp<RootStackParamList>;

export function ModulesScreen() {
  const navigation = useNavigation<NavType>();
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return featureKeys;
    return featureKeys.filter((featureKey) => {
      const item = featureRegistry[featureKey];
      return item.title.toLowerCase().includes(query) || item.subtitle.toLowerCase().includes(query);
    });
  }, [search]);

  const healthStyles = {
    good: styles.healthGood,
    warning: styles.healthWarning,
    critical: styles.healthCritical
  } as const;

  const healthLabels = {
    good: 'Ổn định',
    warning: 'Cần chú ý',
    critical: 'Ưu tiên cao'
  } as const;

  return (
    <ScreenContainer>
      <View style={styles.headerCard}>
        <Text style={styles.title}>Nghiệp vụ</Text>
        <Text style={styles.subtitle}>Đầy đủ các module chính từ hệ thống web đã được gom về mobile.</Text>
      </View>

      <View style={styles.searchBox}>
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Tìm module..."
          placeholderTextColor={colors.textSoft}
          style={styles.searchInput}
        />
      </View>

      <View style={styles.grid}>
        {filtered.map((featureKey) => {
          const item = featureRegistry[featureKey];
          return (
          <Pressable
            key={featureKey}
            style={styles.card}
            onPress={() => navigation.navigate('Feature', { feature: featureKey })}
          >
            <View style={styles.cardTop}>
              <Text style={styles.icon}>{item.icon}</Text>
              <View style={[styles.healthPill, healthStyles[item.health]]}>
                <Text style={styles.healthText}>{healthLabels[item.health]}</Text>
              </View>
            </View>

            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
            <Text style={styles.cardMeta}>{item.count}</Text>
          </Pressable>
        );
      })}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  headerCard: {
    backgroundColor: '#10203ACC',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    gap: 6
  },
  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '800'
  },
  subtitle: {
    color: colors.textSoft,
    lineHeight: 20
  },
  grid: {
    gap: 10
  },
  searchBox: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    backgroundColor: colors.surfaceAlt
  },
  searchInput: {
    color: colors.text,
    paddingHorizontal: 14,
    paddingVertical: 12
  },
  card: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    backgroundColor: colors.surfaceAlt,
    padding: 14,
    gap: 5
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  icon: {
    fontSize: 20,
    marginBottom: 2
  },
  healthPill: {
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderWidth: 1
  },
  healthGood: {
    backgroundColor: '#153F2A',
    borderColor: '#1F7A4E'
  },
  healthWarning: {
    backgroundColor: '#4A3410',
    borderColor: '#9A6A1D'
  },
  healthCritical: {
    backgroundColor: '#4A1A20',
    borderColor: '#9F2D3A'
  },
  healthText: {
    color: '#E2E8F0',
    fontSize: 11,
    fontWeight: '700'
  },
  cardTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700'
  },
  cardSubtitle: {
    color: colors.textSoft,
    lineHeight: 18
  },
  cardMeta: {
    color: colors.primary,
    fontWeight: '600',
    fontSize: 12,
    marginTop: 2
  }
});
