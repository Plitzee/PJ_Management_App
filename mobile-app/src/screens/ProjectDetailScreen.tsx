import React, { useMemo, useState } from 'react';
import { Alert, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@/navigation/types';
import { ScreenContainer } from '@/components/ScreenContainer';
import { colors } from '@/theme/colors';
import { ProjectStatus, TaskStatus, useProjectStore } from '@/store/projectStore';
import { sectionStyles } from '@/screens/features/shared';
import { useAuthStore } from '@/store/authStore';

type Props = NativeStackScreenProps<RootStackParamList, 'ProjectDetail'>;
type Tab = 'overview' | 'tasks' | 'team' | 'documents' | 'activity';

const statusMap: Record<ProjectStatus, string> = {
  planning: 'Lên kế hoạch',
  active: 'Đang thực hiện',
  on_hold: 'Tạm dừng',
  completed: 'Hoàn thành'
};

const taskStatusMap: Record<TaskStatus, string> = {
  todo: 'Chưa làm',
  inprogress: 'Đang làm',
  review: 'Review',
  done: 'Hoàn thành'
};

const docTypeMap: Record<'pdf' | 'doc' | 'xls' | 'ppt' | 'zip' | 'other', string> = {
  pdf: 'PDF',
  doc: 'DOC',
  xls: 'XLS',
  ppt: 'PPT',
  zip: 'ZIP',
  other: 'OTHER'
};

export function ProjectDetailScreen({ route }: Props) {
  const { projectId } = route.params;
  const projects = useProjectStore((state) => state.projects);
  const initialized = useProjectStore((state) => state.initialized);
  const initializeProjects = useProjectStore((state) => state.initializeProjects);
  const updateTaskStatus = useProjectStore((state) => state.updateTaskStatus);
  const updateTaskProgress = useProjectStore((state) => state.updateTaskProgress);
  const addTaskToProject = useProjectStore((state) => state.addTaskToProject);
  const addProjectMember = useProjectStore((state) => state.addProjectMember);
  const user = useAuthStore((state) => state.user);
  const actor = {
    name: user?.name ?? 'Unknown User',
    role: user?.role ?? 'user'
  } as const;
  const canManage = user?.role === 'admin';

  React.useEffect(() => {
    void initializeProjects();
  }, [initializeProjects]);

  const project = projects.find((item) => item.id === projectId);
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [taskKeyword, setTaskKeyword] = useState('');
  const [taskFilter, setTaskFilter] = useState<'all' | TaskStatus>('all');
  const [openAddTask, setOpenAddTask] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskAssignee, setNewTaskAssignee] = useState('');
  const [newTaskDueDate, setNewTaskDueDate] = useState('');
  const [newMemberName, setNewMemberName] = useState('');

  const cycleStatus = (status: TaskStatus): TaskStatus => {
    if (status === 'todo') return 'inprogress';
    if (status === 'inprogress') return 'review';
    if (status === 'review') return 'done';
    return 'todo';
  };

  if (!initialized) {
    return (
      <ScreenContainer>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Đang tải dữ liệu dự án...</Text>
        </View>
      </ScreenContainer>
    );
  }

  if (!project) {
    return (
      <ScreenContainer>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Không tìm thấy dự án</Text>
          <Text style={styles.empty}>Dự án có thể đã bị xoá hoặc dữ liệu chưa đồng bộ.</Text>
        </View>
      </ScreenContainer>
    );
  }

  const stats = useMemo(() => {
    const total = project.tasks.length;
    const done = project.tasks.filter((task) => task.status === 'done').length;
    const inprogress = project.tasks.filter((task) => task.status === 'inprogress').length;
    const review = project.tasks.filter((task) => task.status === 'review').length;
    const todo = project.tasks.filter((task) => task.status === 'todo').length;
    return { total, done, inprogress, review, todo };
  }, [project.tasks]);

  const visibleTasks = project.tasks.filter((task) => {
    const byKeyword = task.title.toLowerCase().includes(taskKeyword.toLowerCase()) || task.assignee.toLowerCase().includes(taskKeyword.toLowerCase());
    const byStatus = taskFilter === 'all' ? true : task.status === taskFilter;
    return byKeyword && byStatus;
  });

  return (
    <ScreenContainer>
      <View style={styles.headerCard}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>{project.name}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{statusMap[project.status]}</Text>
          </View>
        </View>
        <Text style={styles.subtitle}>Manager: {project.manager}</Text>
        <Text style={styles.subtitle}>Deadline: {project.deadline || 'Chưa đặt'}</Text>

        <View style={styles.progressWrap}>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${project.progress}%` }]} />
          </View>
          <Text style={styles.progressText}>{project.progress}%</Text>
        </View>

        <View style={styles.statRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{stats.total}</Text>
            <Text style={styles.statLabel}>Task</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{stats.done}</Text>
            <Text style={styles.statLabel}>Done</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{project.team.length}</Text>
            <Text style={styles.statLabel}>Member</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{project.documents.length}</Text>
            <Text style={styles.statLabel}>Docs</Text>
          </View>
        </View>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabRow}>
        {([
          { key: 'overview', label: 'Tổng quan' },
          { key: 'tasks', label: 'Công việc' },
          { key: 'team', label: 'Team' },
          { key: 'documents', label: 'Tài liệu' },
          { key: 'activity', label: 'Activity' }
        ] as const).map((tab) => (
          <Pressable
            key={tab.key}
            onPress={() => setActiveTab(tab.key)}
            style={[styles.tabChip, activeTab === tab.key && styles.tabChipActive]}
          >
            <Text style={[styles.tabText, activeTab === tab.key && styles.tabTextActive]}>{tab.label}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {activeTab === 'overview' && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tình trạng công việc</Text>
          <View style={styles.overviewGrid}>
            <View style={styles.overviewItem}>
              <Text style={styles.overviewNumber}>{stats.todo}</Text>
              <Text style={styles.overviewLabel}>Chưa làm</Text>
            </View>
            <View style={styles.overviewItem}>
              <Text style={styles.overviewNumber}>{stats.inprogress}</Text>
              <Text style={styles.overviewLabel}>Đang làm</Text>
            </View>
            <View style={styles.overviewItem}>
              <Text style={styles.overviewNumber}>{stats.review}</Text>
              <Text style={styles.overviewLabel}>Review</Text>
            </View>
            <View style={styles.overviewItem}>
              <Text style={styles.overviewNumber}>{stats.done}</Text>
              <Text style={styles.overviewLabel}>Hoàn thành</Text>
            </View>
          </View>
          <Text style={styles.note}>MVP mobile: chế độ xem read-only để bám dashboard desktop.</Text>
        </View>
      )}

      {activeTab === 'tasks' && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Danh sách task</Text>
          <TextInput
            value={taskKeyword}
            onChangeText={setTaskKeyword}
            placeholder="Tìm theo task hoặc assignee..."
            placeholderTextColor={colors.textSoft}
            style={sectionStyles.input}
          />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabRow}>
            {(['all', 'todo', 'inprogress', 'review', 'done'] as const).map((status) => (
              <Pressable key={status} style={[styles.tabChip, taskFilter === status && styles.tabChipActive]} onPress={() => setTaskFilter(status)}>
                <Text style={[styles.tabText, taskFilter === status && styles.tabTextActive]}>
                  {status === 'all' ? 'Tất cả' : taskStatusMap[status]}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
          {canManage ? (
            <Pressable style={sectionStyles.buttonPrimary} onPress={() => setOpenAddTask(true)}>
              <Text style={sectionStyles.buttonText}>+ Thêm task</Text>
            </Pressable>
          ) : (
            <View style={styles.lockedHint}>
              <Text style={styles.lockedHintText}>Bạn chỉ được cập nhật task được giao cho mình.</Text>
            </View>
          )}
          {visibleTasks.length === 0 ? (
            <Text style={styles.empty}>Chưa có task.</Text>
          ) : (
            visibleTasks.map((task) => (
              <View key={task.id} style={styles.itemCard}>
                <Text style={styles.itemTitle}>{task.title}</Text>
                <Text style={styles.itemMeta}>{taskStatusMap[task.status]} · {task.assignee}</Text>
                <Text style={styles.itemMeta}>Hạn: {task.dueDate}</Text>
                <View style={styles.itemProgressTrack}>
                  <View style={[styles.itemProgressFill, { width: `${task.progress}%` }]} />
                </View>
                <View style={styles.actionRow}>
                  <Pressable
                    style={styles.actionButton}
                    onPress={() => {
                      void updateTaskStatus(actor, project.id, task.id, cycleStatus(task.status)).then((result) => {
                        if (!result.ok) {
                          Alert.alert('Không đủ quyền', result.reason ?? 'Bạn không thể cập nhật task này.');
                        }
                      });
                    }}
                  >
                    <Text style={styles.actionText}>Đổi trạng thái</Text>
                  </Pressable>
                  <Pressable
                    style={styles.actionButton}
                    onPress={() => {
                      void updateTaskProgress(actor, project.id, task.id, Math.min(100, task.progress + 10)).then((result) => {
                        if (!result.ok) {
                          Alert.alert('Không đủ quyền', result.reason ?? 'Bạn không thể cập nhật task này.');
                        }
                      });
                    }}
                  >
                    <Text style={styles.actionText}>+10%</Text>
                  </Pressable>
                  <Pressable
                    style={styles.actionButton}
                    onPress={() => {
                      void updateTaskProgress(actor, project.id, task.id, Math.max(0, task.progress - 10)).then((result) => {
                        if (!result.ok) {
                          Alert.alert('Không đủ quyền', result.reason ?? 'Bạn không thể cập nhật task này.');
                        }
                      });
                    }}
                  >
                    <Text style={styles.actionText}>-10%</Text>
                  </Pressable>
                </View>
              </View>
            ))
          )}
        </View>
      )}

      {activeTab === 'team' && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Thành viên dự án</Text>
          {canManage && (
            <>
              <TextInput
                value={newMemberName}
                onChangeText={setNewMemberName}
                placeholder="Thêm thành viên theo tên..."
                placeholderTextColor={colors.textSoft}
                style={sectionStyles.input}
              />
              <Pressable
                style={sectionStyles.buttonPrimary}
                onPress={() => {
                  void addProjectMember(actor, project.id, newMemberName).then((result) => {
                    if (!result.ok) {
                      Alert.alert('Không thể thêm', result.reason ?? 'Dữ liệu không hợp lệ.');
                      return;
                    }
                    setNewMemberName('');
                  });
                }}
              >
                <Text style={sectionStyles.buttonText}>Thêm thành viên</Text>
              </Pressable>
            </>
          )}
          {project.team.map((member) => (
            <View key={member} style={styles.itemCard}>
              <Text style={styles.itemTitle}>{member}</Text>
            </View>
          ))}
        </View>
      )}

      {activeTab === 'documents' && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tài liệu dự án</Text>
          {project.documents.length === 0 ? (
            <Text style={styles.empty}>Chưa có tài liệu.</Text>
          ) : (
            project.documents.map((doc) => (
              <View key={doc.id} style={styles.itemCard}>
                <Text style={styles.itemTitle}>{doc.name}</Text>
                <Text style={styles.itemMeta}>{docTypeMap[doc.type]} · {doc.size}</Text>
                <Text style={styles.itemMeta}>Cập nhật: {doc.updatedAt}</Text>
              </View>
            ))
          )}
        </View>
      )}

      {activeTab === 'activity' && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Lịch sử hoạt động</Text>
          {project.activities.length === 0 ? (
            <Text style={styles.empty}>Chưa có hoạt động nào.</Text>
          ) : (
            project.activities.map((item) => (
              <View key={item.id} style={styles.itemCard}>
                <Text style={styles.itemTitle}>{item.actor}</Text>
                <Text style={styles.itemMeta}>{item.detail}</Text>
                <Text style={styles.itemMeta}>{new Date(item.at).toLocaleString('vi-VN')}</Text>
              </View>
            ))
          )}
        </View>
      )}

      <Modal visible={openAddTask} transparent animationType="fade" onRequestClose={() => setOpenAddTask(false)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.sectionTitle}>Tạo task mới</Text>
            <TextInput
              value={newTaskTitle}
              onChangeText={setNewTaskTitle}
              placeholder="Tên task"
              placeholderTextColor={colors.textSoft}
              style={sectionStyles.input}
            />
            <TextInput
              value={newTaskAssignee}
              onChangeText={setNewTaskAssignee}
              placeholder="Người phụ trách"
              placeholderTextColor={colors.textSoft}
              style={sectionStyles.input}
            />
            <TextInput
              value={newTaskDueDate}
              onChangeText={setNewTaskDueDate}
              placeholder="Deadline (dd/mm/yyyy)"
              placeholderTextColor={colors.textSoft}
              style={sectionStyles.input}
            />
            <View style={styles.actionRow}>
              <Pressable style={styles.actionButton} onPress={() => setOpenAddTask(false)}>
                <Text style={styles.actionText}>Huỷ</Text>
              </Pressable>
              <Pressable
                style={sectionStyles.buttonPrimary}
                onPress={() => {
                  if (!newTaskTitle.trim() || !newTaskAssignee.trim() || !newTaskDueDate.trim()) {
                    Alert.alert('Thiếu thông tin', 'Vui lòng nhập đủ tên task, người phụ trách và deadline.');
                    return;
                  }
                  void addTaskToProject(actor, project.id, {
                    title: newTaskTitle,
                    assignee: newTaskAssignee,
                    dueDate: newTaskDueDate
                  }).then((result) => {
                    if (!result.ok) {
                      Alert.alert('Không thể tạo task', result.reason ?? 'Bạn không có quyền thực hiện thao tác này.');
                      return;
                    }
                    setNewTaskTitle('');
                    setNewTaskAssignee('');
                    setNewTaskDueDate('');
                    setOpenAddTask(false);
                  });
                }}
              >
                <Text style={sectionStyles.buttonText}>Tạo task</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  headerCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    padding: 14,
    gap: 8
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8
  },
  title: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '800',
    flex: 1
  },
  subtitle: {
    color: colors.textSoft,
    fontSize: 13
  },
  badge: {
    borderWidth: 1,
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5
  },
  badgeText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '700'
  },
  progressWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 4
  },
  progressTrack: {
    flex: 1,
    height: 8,
    borderRadius: 999,
    backgroundColor: '#1A2944',
    overflow: 'hidden'
  },
  progressFill: {
    height: 8,
    borderRadius: 999,
    backgroundColor: colors.primary
  },
  progressText: {
    color: colors.text,
    fontWeight: '700',
    fontSize: 12
  },
  statRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4
  },
  statCard: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceAlt,
    borderRadius: 12,
    paddingVertical: 8,
    alignItems: 'center'
  },
  statValue: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800'
  },
  statLabel: {
    color: colors.textSoft,
    fontSize: 11
  },
  tabRow: {
    gap: 8,
    paddingVertical: 6
  },
  tabChip: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    backgroundColor: colors.surfaceAlt,
    paddingHorizontal: 12,
    paddingVertical: 7
  },
  tabChipActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft
  },
  tabText: {
    color: colors.textSoft,
    fontSize: 12,
    fontWeight: '700'
  },
  tabTextActive: {
    color: colors.primary
  },
  section: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    padding: 12,
    gap: 8
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '800'
  },
  overviewGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8
  },
  overviewItem: {
    width: '48%',
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceAlt,
    borderRadius: 12,
    padding: 10,
    alignItems: 'center'
  },
  overviewNumber: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800'
  },
  overviewLabel: {
    color: colors.textSoft,
    fontSize: 12
  },
  note: {
    color: colors.textSoft,
    fontSize: 12,
    marginTop: 2
  },
  itemCard: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceAlt,
    borderRadius: 12,
    padding: 10,
    gap: 3
  },
  itemTitle: {
    color: colors.text,
    fontWeight: '700'
  },
  itemMeta: {
    color: colors.textSoft,
    fontSize: 12
  },
  itemProgressTrack: {
    height: 6,
    borderRadius: 999,
    backgroundColor: '#1A2944',
    overflow: 'hidden',
    marginTop: 3
  },
  itemProgressFill: {
    height: 6,
    borderRadius: 999,
    backgroundColor: colors.success
  },
  actionRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
    flexWrap: 'wrap'
  },
  actionButton: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    backgroundColor: colors.surface,
    paddingHorizontal: 10,
    paddingVertical: 8
  },
  actionText: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '700'
  },
  lockedHint: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceAlt,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8
  },
  lockedHintText: {
    color: colors.textSoft,
    fontSize: 12
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    justifyContent: 'center',
    padding: 16
  },
  modalCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    padding: 12,
    gap: 8
  },
  empty: {
    color: colors.textSoft,
    fontSize: 13
  }
});
