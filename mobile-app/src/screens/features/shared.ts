import { StyleSheet } from 'react-native';
import { colors } from '@/theme/colors';

export const sectionStyles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    padding: 14,
    gap: 10,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 2
  },
  row: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap'
  },
  title: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '800'
  },
  subtitle: {
    color: colors.textSoft,
    lineHeight: 19
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: colors.surface,
    color: colors.text,
    paddingHorizontal: 12,
    paddingVertical: 12
  },
  chip: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: colors.surfaceAlt
  },
  chipText: {
    color: colors.textSoft,
    fontSize: 12,
    fontWeight: '600'
  },
  chipActive: {
    backgroundColor: colors.primarySoft,
    borderColor: colors.primary
  },
  chipTextActive: {
    color: colors.primary
  },
  buttonPrimary: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    borderWidth: 1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 11
  },
  buttonText: {
    color: colors.white,
    fontWeight: '700'
  },
  item: {
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 11,
    gap: 4
  },
  itemTitle: {
    color: colors.text,
    fontWeight: '600'
  },
  itemMeta: {
    color: colors.textSoft,
    fontSize: 12
  },
  metricCard: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: colors.cardLight,
    padding: 10,
    gap: 2
  },
  metricValue: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '800'
  },
  metricLabel: {
    color: colors.textSoft,
    fontSize: 12
  }
});
