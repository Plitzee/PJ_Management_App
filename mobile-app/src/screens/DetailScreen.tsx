import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { RootStackParamList } from '@/navigation/types';
import { ScreenContainer } from '@/components/ScreenContainer';
import { AppTextInput } from '@/components/AppTextInput';
import { AppButton } from '@/components/AppButton';
import { LoadingState } from '@/components/LoadingState';
import { ErrorState } from '@/components/ErrorState';
import { taskService } from '@/services/taskService';
import { colors } from '@/theme/colors';
import { Task } from '@/models/Task';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export function DetailScreen({ route, navigation }: Props) {
  const { taskId } = route.params;
  const queryClient = useQueryClient();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<Task['status']>('todo');
  const [category, setCategory] = useState<Task['category']>('work');

  const detailQuery = useQuery({
    queryKey: ['task-detail', taskId],
    queryFn: () => taskService.getTaskById(taskId)
  });

  useEffect(() => {
    if (detailQuery.data) {
      setTitle(detailQuery.data.title);
      setDescription(detailQuery.data.description);
      setStatus(detailQuery.data.status);
      setCategory(detailQuery.data.category);
    }
  }, [detailQuery.data]);

  const updateMutation = useMutation({
    mutationFn: () => taskService.updateTask(taskId, { title, description, status, category }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['tasks'] });
      await queryClient.invalidateQueries({ queryKey: ['task-detail', taskId] });
      Alert.alert('Thành công', 'Đã cập nhật task');
    },
    onError: (error: Error) => Alert.alert('Lỗi', error.message)
  });

  const deleteMutation = useMutation({
    mutationFn: () => taskService.deleteTask(taskId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['tasks'] });
      navigation.goBack();
    },
    onError: (error: Error) => Alert.alert('Lỗi', error.message)
  });

  if (detailQuery.isLoading) {
    return (
      <ScreenContainer>
        <LoadingState label="Đang tải chi tiết task..." />
      </ScreenContainer>
    );
  }

  if (detailQuery.isError) {
    return (
      <ScreenContainer>
        <ErrorState message={(detailQuery.error as Error).message} onRetry={() => detailQuery.refetch()} />
      </ScreenContainer>
    );
  }

  const statusLabel = detailQuery.data?.status === 'in_progress'
    ? 'Đang thực hiện'
    : detailQuery.data?.status === 'done'
      ? 'Hoàn thành'
      : 'Cần làm';

  const categoryLabel = category === 'work' ? 'Công việc' : category === 'personal' ? 'Cá nhân' : 'Học tập';

  const onConfirmDelete = () => {
    Alert.alert('Xóa task', 'Bạn có chắc muốn xóa task này không?', [
      { text: 'Hủy', style: 'cancel' },
      { text: 'Xóa', style: 'destructive', onPress: () => deleteMutation.mutate() }
    ]);
  };

  return (
    <ScreenContainer>
      <View style={styles.headerCard}>
        <Text style={styles.title}>Chi tiết task</Text>
        <Text style={styles.subtitle}>Cập nhật nội dung công việc và theo dõi trạng thái.</Text>

        <View style={styles.badgeRow}>
          <View style={styles.badge}>
            <Text style={styles.badgeLabel}>Trạng thái: {statusLabel}</Text>
          </View>
          <View style={[styles.badge, styles.badgeSecondary]}>
            <Text style={[styles.badgeLabel, styles.badgeSecondaryText]}>Danh mục: {categoryLabel}</Text>
          </View>
        </View>
      </View>

      <AppTextInput label="Tiêu đề" value={title} onChangeText={setTitle} />
      <AppTextInput label="Mô tả" value={description} onChangeText={setDescription} multiline />

      <View style={styles.section}>
        <Text style={styles.metaTitle}>Trạng thái</Text>
        <View style={styles.chipRow}>
          {([
            { key: 'todo', label: 'Cần làm' },
            { key: 'in_progress', label: 'Đang làm' },
            { key: 'done', label: 'Hoàn thành' }
          ] as const).map((item) => (
            <View key={item.key} style={[styles.chip, status === item.key && styles.chipActive]}>
              <Text onPress={() => setStatus(item.key)} style={[styles.chipText, status === item.key && styles.chipTextActive]}>{item.label}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.metaTitle}>Danh mục</Text>
        <View style={styles.chipRow}>
          {([
            { key: 'work', label: 'Công việc' },
            { key: 'personal', label: 'Cá nhân' },
            { key: 'study', label: 'Học tập' }
          ] as const).map((item) => (
            <View key={item.key} style={[styles.chip, category === item.key && styles.chipActive]}>
              <Text onPress={() => setCategory(item.key)} style={[styles.chipText, category === item.key && styles.chipTextActive]}>{item.label}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.metaTitle}>Gợi ý</Text>
        <Text style={styles.meta}>• Đặt tiêu đề ngắn gọn, rõ hành động.</Text>
        <Text style={styles.meta}>• Mô tả nên có deadline hoặc đầu việc chính.</Text>
        <Text style={styles.meta}>• Cập nhật cuối: {new Date(detailQuery.data?.updatedAt ?? '').toLocaleString('vi-VN')}</Text>
      </View>

      <AppButton title="Lưu thay đổi" onPress={() => updateMutation.mutate()} loading={updateMutation.isPending} />
      <AppButton title="Xóa task" variant="danger" onPress={onConfirmDelete} loading={deleteMutation.isPending} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  headerCard: {
    backgroundColor: '#10203ACC',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 20,
    padding: 14,
    gap: 8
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
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8
  },
  badge: {
    backgroundColor: '#1A3E7A',
    borderWidth: 1,
    borderColor: '#2E58A6',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6
  },
  badgeSecondary: {
    backgroundColor: '#2D1A63',
    borderColor: '#52309C'
  },
  badgeLabel: {
    color: '#DBEAFE',
    fontWeight: '600',
    fontSize: 12
  },
  badgeSecondaryText: {
    color: '#DDD6FE'
  },
  section: {
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 12,
    gap: 6
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8
  },
  chip: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.cardLight,
    paddingHorizontal: 10,
    paddingVertical: 6
  },
  chipActive: {
    borderColor: colors.primarySoft,
    backgroundColor: '#1A3E7A'
  },
  chipText: {
    color: colors.textSoft,
    fontWeight: '600',
    fontSize: 12
  },
  chipTextActive: {
    color: '#DBEAFE'
  },
  metaTitle: {
    color: colors.text,
    fontWeight: '700'
  },
  meta: {
    color: colors.textSoft
  }
});
