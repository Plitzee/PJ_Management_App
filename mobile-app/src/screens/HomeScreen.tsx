import React, { useMemo, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ScreenContainer } from '@/components/ScreenContainer';
import { LoadingState } from '@/components/LoadingState';
import { EmptyState } from '@/components/EmptyState';
import { ErrorState } from '@/components/ErrorState';
import { TaskCard } from '@/components/TaskCard';
import { AppButton } from '@/components/AppButton';
import { AppTextInput } from '@/components/AppTextInput';
import { TaskFilter } from '@/models/Task';
import { RootStackParamList } from '@/navigation/types';
import { taskService } from '@/services/taskService';
import { colors } from '@/theme/colors';

type NavType = NativeStackNavigationProp<RootStackParamList>;

export function HomeScreen() {
  const navigation = useNavigation<NavType>();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<TaskFilter>('all');
  const [openCreate, setOpenCreate] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');

  const tasksQuery = useQuery({
    queryKey: ['tasks'],
    queryFn: taskService.getTasks
  });

  const createMutation = useMutation({
    mutationFn: () =>
      taskService.createTask({
        title: newTitle,
        description: newDescription,
        status: 'todo',
        category: 'work'
      }),
    onSuccess: async () => {
      // Keep UI data fresh after create.
      await queryClient.invalidateQueries({ queryKey: ['tasks'] });
      setOpenCreate(false);
      setNewTitle('');
      setNewDescription('');
    }
  });

  const filteredTasks = useMemo(() => {
    // Local search + filter to keep interaction snappy on mobile.
    const source = tasksQuery.data ?? [];
    return source.filter((task) => {
      const byFilter = filter === 'all' ? true : task.status === filter;
      const bySearch = task.title.toLowerCase().includes(search.toLowerCase());
      return byFilter && bySearch;
    });
  }, [tasksQuery.data, filter, search]);

  const statusLabels: Record<TaskFilter, string> = {
    all: 'Tất cả',
    todo: 'Cần làm',
    in_progress: 'Đang làm',
    done: 'Hoàn thành'
  };

  return (
    <ScreenContainer>
      <View style={styles.heroCard}>
        <View style={styles.heroBadge}>
          <Text style={styles.heroBadgeText}>WORKSPACE</Text>
        </View>
        <Text style={styles.title}>Xin chào 👋</Text>
        <Text style={styles.subtitle}>Giữ nhịp công việc của bạn luôn rõ ràng và tập trung.</Text>

        <View style={styles.heroStatsRow}>
          <View style={styles.heroStatCard}>
            <Text style={styles.heroStatValue}>{tasksQuery.data?.length ?? 0}</Text>
            <Text style={styles.heroStatLabel}>Tổng task</Text>
          </View>
          <View style={styles.heroStatCard}>
            <Text style={styles.heroStatValue}>{filteredTasks.length}</Text>
            <Text style={styles.heroStatLabel}>Theo bộ lọc</Text>
          </View>
        </View>
      </View>

      <View style={styles.searchBox}>
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Tìm theo tiêu đề..."
          placeholderTextColor={colors.textSoft}
          style={styles.searchInput}
        />
      </View>

      <View style={styles.filterRow}>
        {(['all', 'todo', 'in_progress', 'done'] as TaskFilter[]).map((item) => (
          <Pressable
            key={item}
            onPress={() => setFilter(item)}
            style={[styles.filterChip, filter === item && styles.filterChipActive]}
          >
            <Text style={[styles.filterText, filter === item && styles.filterTextActive]}>{statusLabels[item]}</Text>
          </Pressable>
        ))}
      </View>

      <AppButton title="Tạo task mới" onPress={() => setOpenCreate(true)} />

      {tasksQuery.isLoading && <LoadingState />}

      {tasksQuery.isError && (
        <ErrorState
          message={(tasksQuery.error as Error).message}
          onRetry={() => tasksQuery.refetch()}
        />
      )}

      {!tasksQuery.isLoading && !tasksQuery.isError && filteredTasks.length === 0 && (
        <EmptyState title="Không có dữ liệu" subtitle="Hãy tạo task mới hoặc đổi bộ lọc" />
      )}

      {filteredTasks.map((task) => (
        <TaskCard key={task.id} task={task} onPress={() => navigation.navigate('Detail', { taskId: task.id })} />
      ))}

      <Modal visible={openCreate} transparent animationType="slide" onRequestClose={() => setOpenCreate(false)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Tạo task mới</Text>
            <Text style={styles.modalSubtitle}>Điền nhanh thông tin để lên kế hoạch ngay.</Text>
            <AppTextInput label="Tiêu đề" value={newTitle} onChangeText={setNewTitle} />
            <AppTextInput label="Mô tả" value={newDescription} onChangeText={setNewDescription} multiline />
            <View style={styles.modalActions}>
              <View style={styles.flex1}>
                <AppButton title="Hủy" variant="secondary" onPress={() => setOpenCreate(false)} />
              </View>
              <View style={styles.flex1}>
                <AppButton
                  title="Lưu"
                  onPress={() => createMutation.mutate()}
                  loading={createMutation.isPending}
                />
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    backgroundColor: colors.surface,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 10,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.07,
    shadowRadius: 16,
    elevation: 3
  },
  heroBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: '#E6F8FE',
    borderWidth: 1,
    borderColor: colors.border
  },
  heroBadgeText: {
    color: colors.cyan,
    fontWeight: '700',
    fontSize: 11,
    letterSpacing: 0.8
  },
  heroStatsRow: {
    flexDirection: 'row',
    gap: 10
  },
  heroStatCard: {
    flex: 1,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.cardLight,
    paddingVertical: 10,
    paddingHorizontal: 12,
    gap: 2
  },
  heroStatValue: {
    color: colors.text,
    fontWeight: '800',
    fontSize: 20
  },
  heroStatLabel: {
    color: colors.textSoft,
    fontSize: 12
  },
  title: {
    color: colors.text,
    fontSize: 30,
    fontWeight: '800'
  },
  subtitle: {
    color: colors.textSoft,
    lineHeight: 20
  },
  searchBox: {
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14
  },
  searchInput: {
    color: colors.text,
    paddingHorizontal: 14,
    paddingVertical: 13
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8
  },
  filterChip: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
    backgroundColor: colors.surfaceAlt
  },
  filterChipActive: {
    borderColor: '#A9D9F8',
    backgroundColor: colors.primarySoft
  },
  filterText: {
    color: colors.textSoft,
    fontSize: 12,
    fontWeight: '600'
  },
  filterTextActive: {
    color: '#0369A1'
  },
  modalBackdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.45)'
  },
  modalCard: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    padding: 16,
    borderTopWidth: 1,
    borderColor: colors.border,
    gap: 12
  },
  modalTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '800'
  },
  modalSubtitle: {
    color: colors.textSoft,
    marginTop: -4
  },
  modalActions: {
    flexDirection: 'row',
    gap: 10
  },
  flex1: {
    flex: 1
  }
});
