import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Task } from '@/models/Task';
import { colors } from '@/theme/colors';

const statusMap: Record<Task['status'], string> = {
  todo: '#64748B',
  in_progress: '#3B82F6',
  done: '#22C55E'
};

const statusLabel: Record<Task['status'], string> = {
  todo: 'To do',
  in_progress: 'In progress',
  done: 'Done'
};

type Props = {
  task: Task;
  onPress: () => void;
};

export function TaskCard({ task, onPress }: Props) {
  return (
    <Pressable style={({ pressed }) => [styles.card, pressed && styles.pressed]} onPress={onPress}>
      <View style={styles.headerRow}>
        <Text style={styles.title} numberOfLines={1}>
          {task.title}
        </Text>
        <View style={[styles.badge, { backgroundColor: `${statusMap[task.status]}22` }]}>
          <View style={[styles.dot, { backgroundColor: statusMap[task.status] }]} />
          <Text style={[styles.badgeText, { color: statusMap[task.status] }]}>{statusLabel[task.status]}</Text>
        </View>
      </View>
      <Text style={styles.description} numberOfLines={2}>
        {task.description}
      </Text>
      <View style={styles.footerRow}>
        <Text style={styles.category}>{task.category.replace('_', ' ').toUpperCase()}</Text>
        <Text style={styles.updatedAt}>{new Date(task.updatedAt).toLocaleDateString('vi-VN')}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.cardLight,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
    gap: 10
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between'
  },
  title: {
    color: colors.text,
    fontWeight: '700',
    fontSize: 15,
    flex: 1,
    paddingRight: 8
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
    gap: 6
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 6
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700'
  },
  description: {
    color: colors.textSoft,
    fontSize: 13,
    lineHeight: 18
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  category: {
    color: colors.cyan,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.6
  },
  updatedAt: {
    color: colors.textMuted,
    fontSize: 12
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }]
  }
});
