import React, { useEffect, useState } from 'react';
import { Alert, Modal, Pressable, Text, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors } from '@/theme/colors';
import { sectionStyles } from '@/screens/features/shared';
import { RootStackParamList } from '@/navigation/types';
import { ProjectStatus, useProjectStore } from '@/store/projectStore';
import { useAuthStore } from '@/store/authStore';

export function ProjectsModule() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const projects = useProjectStore((state) => state.projects);
  const initialized = useProjectStore((state) => state.initialized);
  const initializeProjects = useProjectStore((state) => state.initializeProjects);
  const createProject = useProjectStore((state) => state.createProject);
  const user = useAuthStore((state) => state.user);
  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    void initializeProjects();
  }, [initializeProjects]);

  const [openCreate, setOpenCreate] = useState(false);
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'card' | 'list'>('card');
  const [sortBy, setSortBy] = useState<'progress_desc' | 'progress_asc' | 'name_asc'>('progress_desc');
  const [status, setStatus] = useState<'all' | ProjectStatus>('all');
  const [projectName, setProjectName] = useState('');
  const [projectDeadline, setProjectDeadline] = useState('');
  const [projectManager, setProjectManager] = useState('');
  const [projectStatus, setProjectStatus] = useState<ProjectStatus>('planning');

  const filtered = projects.filter((project) => {
    const byStatus = status === 'all' ? true : project.status === status;
    const bySearch = project.name.toLowerCase().includes(search.toLowerCase()) || project.manager.toLowerCase().includes(search.toLowerCase());
    return byStatus && bySearch;
  }).sort((a, b) => {
    if (sortBy === 'progress_desc') return b.progress - a.progress;
    if (sortBy === 'progress_asc') return a.progress - b.progress;
    return a.name.localeCompare(b.name, 'vi');
  });
  const stats = {
    total: projects.length,
    active: projects.filter((project) => project.status === 'active').length,
    completed: projects.filter((project) => project.status === 'completed').length
  };

  if (!initialized) {
    return (
      <View style={sectionStyles.card}>
        <Text style={sectionStyles.title}>Quản lý dự án</Text>
        <Text style={sectionStyles.itemMeta}>Đang đồng bộ dữ liệu dự án...</Text>
      </View>
    );
  }

  return (
    <View style={sectionStyles.card}>
      <Text style={sectionStyles.title}>Quản lý dự án</Text>
      <View style={sectionStyles.row}>
        <View style={sectionStyles.metricCard}>
          <Text style={sectionStyles.metricValue}>{stats.total}</Text>
          <Text style={sectionStyles.metricLabel}>Tổng dự án</Text>
        </View>
        <View style={sectionStyles.metricCard}>
          <Text style={sectionStyles.metricValue}>{stats.active}</Text>
          <Text style={sectionStyles.metricLabel}>Đang thực hiện</Text>
        </View>
        <View style={sectionStyles.metricCard}>
          <Text style={sectionStyles.metricValue}>{stats.completed}</Text>
          <Text style={sectionStyles.metricLabel}>Hoàn thành</Text>
        </View>
      </View>
      <TextInput value={search} onChangeText={setSearch} placeholder="Tìm dự án theo tên/manager..." placeholderTextColor={colors.textSoft} style={sectionStyles.input} />
      <View style={sectionStyles.row}>
        {([
          { key: 'card', label: 'Card' },
          { key: 'list', label: 'List' }
        ] as const).map((item) => (
          <Pressable key={item.key} style={[sectionStyles.chip, viewMode === item.key && sectionStyles.chipActive]} onPress={() => setViewMode(item.key)}>
            <Text style={[sectionStyles.chipText, viewMode === item.key && sectionStyles.chipTextActive]}>{item.label}</Text>
          </Pressable>
        ))}
      </View>
      <View style={sectionStyles.row}>
        {([
          { key: 'progress_desc', label: 'Tiến độ ↓' },
          { key: 'progress_asc', label: 'Tiến độ ↑' },
          { key: 'name_asc', label: 'A-Z' }
        ] as const).map((option) => (
          <Pressable key={option.key} style={[sectionStyles.chip, sortBy === option.key && sectionStyles.chipActive]} onPress={() => setSortBy(option.key)}>
            <Text style={[sectionStyles.chipText, sortBy === option.key && sectionStyles.chipTextActive]}>{option.label}</Text>
          </Pressable>
        ))}
      </View>
      <View style={sectionStyles.row}>
        {(['all', 'planning', 'active', 'on_hold', 'completed'] as const).map((itemStatus) => (
          <Pressable key={itemStatus} style={[sectionStyles.chip, status === itemStatus && sectionStyles.chipActive]} onPress={() => setStatus(itemStatus)}>
            <Text style={[sectionStyles.chipText, status === itemStatus && sectionStyles.chipTextActive]}>{itemStatus}</Text>
          </Pressable>
        ))}
      </View>
      {filtered.length === 0 ? (
        <View style={sectionStyles.item}>
          <Text style={sectionStyles.itemTitle}>Không có dự án phù hợp</Text>
          <Text style={sectionStyles.itemMeta}>Hãy đổi bộ lọc hoặc từ khoá tìm kiếm.</Text>
        </View>
      ) : (
        filtered.map((project) => (
          <Pressable key={project.id} style={sectionStyles.item} onPress={() => navigation.navigate('ProjectDetail', { projectId: project.id })}>
            <Text style={sectionStyles.itemTitle}>{project.name}</Text>
            <Text style={sectionStyles.itemMeta}>Manager: {project.manager} · {project.status}</Text>
            {viewMode === 'card' ? (
              <>
                <View style={{ height: 8, backgroundColor: '#1A2944', borderRadius: 999 }}>
                  <View style={{ height: 8, width: `${project.progress}%`, backgroundColor: project.progress >= 80 ? colors.success : colors.primary, borderRadius: 999 }} />
                </View>
                <Text style={sectionStyles.itemMeta}>Tiến độ: {project.progress}%</Text>
              </>
            ) : (
              <Text style={sectionStyles.itemMeta}>Tiến độ hiện tại {project.progress}%</Text>
            )}
            <Text style={sectionStyles.itemMeta}>Nhấn để xem chi tiết dự án</Text>
          </Pressable>
        ))
      )}
      {isAdmin ? (
        <Pressable style={sectionStyles.buttonPrimary} onPress={() => setOpenCreate(true)}>
          <Text style={sectionStyles.buttonText}>Tạo dự án mới</Text>
        </Pressable>
      ) : (
        <View style={sectionStyles.item}>
          <Text style={sectionStyles.itemMeta}>Bạn đang ở vai trò nhân viên: chỉ được xem danh sách và theo dõi tiến độ dự án.</Text>
        </View>
      )}

      <Modal visible={openCreate} transparent animationType="fade" onRequestClose={() => setOpenCreate(false)}>
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'center', padding: 18 }}>
          <View style={{ backgroundColor: '#0A1325', borderRadius: 14, borderWidth: 1, borderColor: colors.border, padding: 14, gap: 10 }}>
            <Text style={sectionStyles.title}>Tạo dự án mới</Text>
            <TextInput style={sectionStyles.input} value={projectName} onChangeText={setProjectName} placeholder="Tên dự án" placeholderTextColor={colors.textSoft} />
            <TextInput style={sectionStyles.input} value={projectManager} onChangeText={setProjectManager} placeholder="Quản lý dự án" placeholderTextColor={colors.textSoft} />
            <TextInput style={sectionStyles.input} value={projectDeadline} onChangeText={setProjectDeadline} placeholder="Deadline (dd/mm/yyyy)" placeholderTextColor={colors.textSoft} />
            <View style={sectionStyles.row}>
              {(['planning', 'active', 'on_hold', 'completed'] as const).map((itemStatus) => (
                <Pressable key={itemStatus} style={[sectionStyles.chip, projectStatus === itemStatus && sectionStyles.chipActive]} onPress={() => setProjectStatus(itemStatus)}>
                  <Text style={[sectionStyles.chipText, projectStatus === itemStatus && sectionStyles.chipTextActive]}>{itemStatus}</Text>
                </Pressable>
              ))}
            </View>
            <View style={sectionStyles.row}>
              <Pressable
                style={[sectionStyles.buttonPrimary, { flex: 1 }]}
                onPress={() => {
                  if (!projectName.trim() || !projectDeadline.trim() || !projectManager.trim()) {
                    Alert.alert('Thiếu thông tin', 'Vui lòng nhập tên dự án, quản lý và deadline.');
                    return;
                  }
                    void createProject(
                      {
                        name: user?.name ?? 'Unknown',
                        role: user?.role ?? 'user'
                      },
                      {
                      name: projectName,
                      manager: projectManager,
                      deadline: projectDeadline,
                      status: projectStatus
                      }
                    ).then((result) => {
                      if (!result.ok) {
                        Alert.alert('Không thể tạo dự án', result.reason ?? 'Đã xảy ra lỗi.');
                        return;
                      }
                  setOpenCreate(false);
                  setProjectName('');
                  setProjectDeadline('');
                  setProjectManager('');
                  setProjectStatus('planning');
                  Alert.alert('Đã tạo', 'Dự án mới đã được thêm vào danh sách.');
                    });
                }}
              >
                <Text style={sectionStyles.buttonText}>Tạo</Text>
              </Pressable>
              <Pressable style={[sectionStyles.buttonPrimary, { flex: 1, backgroundColor: '#23334F', borderColor: colors.border }]} onPress={() => setOpenCreate(false)}>
                <Text style={sectionStyles.buttonText}>Đóng</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
