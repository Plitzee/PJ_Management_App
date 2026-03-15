import React from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useQuery } from '@tanstack/react-query';
import { ScreenContainer } from '@/components/ScreenContainer';
import { LoadingState } from '@/components/LoadingState';
import { useAuthStore } from '@/store/authStore';
import { taskService } from '@/services/taskService';
import { colors } from '@/theme/colors';
import { RootStackParamList } from '@/navigation/types';

type NavType = NativeStackNavigationProp<RootStackParamList>;

export function ProfileScreen() {
  const navigation = useNavigation<NavType>();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const tasksQuery = useQuery({
    queryKey: ['tasks'],
    queryFn: taskService.getTasks
  });

  if (tasksQuery.isLoading) {
    return (
      <ScreenContainer>
        <LoadingState />
      </ScreenContainer>
    );
  }

  const total = tasksQuery.data?.length ?? 0;
  const done = tasksQuery.data?.filter((task) => task.status === 'done').length ?? 0;
  const progress = total > 0 ? Math.round((done / total) * 100) : 0;

  const handleOpenMainReport = () => {
    navigation.navigate('Feature', { feature: user?.role === 'admin' ? 'managerDashboard' : 'employeeReports' });
  };

  const handleLogout = () => {
    Alert.alert('Đăng xuất', 'Bạn có chắc muốn đăng xuất?', [
      { text: 'Hủy', style: 'cancel' },
      { text: 'Đăng xuất', style: 'destructive', onPress: logout }
    ]);
  };

  return (
    <ScreenContainer>
      <View style={styles.headerCard}>
        <Text style={styles.title}>Hồ sơ</Text>
        <Text style={styles.subtitle}>Thông tin tài khoản và hiệu suất làm việc cá nhân.</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.avatarPlaceholder}>
          <Text style={styles.avatarText}>{user?.name?.[0] ?? 'U'}</Text>
        </View>
        <Text style={styles.name}>{user?.name}</Text>
        <Text style={styles.email}>{user?.email}</Text>
        <View style={styles.roleBadge}>
          <Text style={styles.role}>Vai trò: {user?.role}</Text>
        </View>
      </View>

      <View style={[styles.card, styles.statsCard]}>
        <Text style={styles.sectionTitle}>Thống kê cá nhân</Text>

        <View style={styles.statRow}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{total}</Text>
            <Text style={styles.statLabel}>Tổng task</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{done}</Text>
            <Text style={styles.statLabel}>Đã xong</Text>
          </View>
        </View>

        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>
        <Text style={styles.progressLabel}>Tiến độ hoàn thành: {progress}%</Text>

        <View style={styles.actionRow}>
          <Pressable style={styles.actionBtn} onPress={handleOpenMainReport}>
            <Text style={styles.actionBtnText}>{user?.role === 'admin' ? 'Mở Manager Dashboard' : 'Mở Báo cáo cá nhân'}</Text>
          </Pressable>
          <Pressable style={[styles.actionBtn, styles.actionBtnGhost]} onPress={() => navigation.navigate('Feature', { feature: 'projects' })}>
            <Text style={[styles.actionBtnText, styles.actionBtnGhostText]}>Mở module Dự án</Text>
          </Pressable>
        </View>

        <Pressable style={styles.logoutInline} onPress={handleLogout}>
          <Text style={styles.logoutInlineText}>Đăng xuất tài khoản</Text>
        </Pressable>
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
  card: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 8
  },
  avatarPlaceholder: {
    width: 62,
    height: 62,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1A3E7A',
    borderWidth: 1,
    borderColor: '#2E58A6'
  },
  avatarText: {
    color: '#DBEAFE',
    fontSize: 24,
    fontWeight: '800'
  },
  name: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700'
  },
  email: {
    color: colors.textSoft
  },
  roleBadge: {
    alignSelf: 'flex-start',
    marginTop: 4,
    backgroundColor: '#1A2C4A',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6
  },
  role: {
    color: colors.cyan,
    fontWeight: '600'
  },
  statsCard: {
    gap: 12
  },
  sectionTitle: {
    color: colors.text,
    fontWeight: '700',
    marginBottom: 2
  },
  statRow: {
    flexDirection: 'row',
    gap: 10
  },
  statBox: {
    flex: 1,
    backgroundColor: colors.cardLight,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 12,
    gap: 4
  },
  statValue: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '800'
  },
  statLabel: {
    color: colors.textSoft,
    fontSize: 12
  },
  progressTrack: {
    marginTop: 4,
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
  progressLabel: {
    color: colors.textSoft,
    fontSize: 12
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4
  },
  actionBtn: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    backgroundColor: colors.primarySoft,
    borderColor: colors.primary
  },
  actionBtnGhost: {
    backgroundColor: '#13233E',
    borderColor: colors.border
  },
  actionBtnText: {
    color: '#EAF1FF',
    fontWeight: '700',
    fontSize: 12,
    textAlign: 'center'
  },
  actionBtnGhostText: {
    color: colors.text
  },
  logoutInline: {
    marginTop: 8,
    alignSelf: 'flex-end'
  },
  logoutInlineText: {
    color: colors.danger,
    fontWeight: '700'
  }
});
