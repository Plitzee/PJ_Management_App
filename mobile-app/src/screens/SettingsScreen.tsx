import React, { useState } from 'react';
import { Alert, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { ScreenContainer } from '@/components/ScreenContainer';
import { AppButton } from '@/components/AppButton';
import { AppTextInput } from '@/components/AppTextInput';
import { colors } from '@/theme/colors';
import { useAuthStore } from '@/store/authStore';
import { useThemeStore } from '@/store/themeStore';

export function SettingsScreen() {
  const logout = useAuthStore((state) => state.logout);
  const mode = useThemeStore((state) => state.mode);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [autoSyncEnabled, setAutoSyncEnabled] = useState(true);
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [themeChanging, setThemeChanging] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const [passwordUpdatedAt, setPasswordUpdatedAt] = useState<string | null>(null);

  const getNowLabel = () => {
    const now = new Date();
    return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')} · ${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}`;
  };

  const handleSyncNow = () => {
    if (syncing) return;
    setSyncing(true);
    setTimeout(() => {
      setSyncing(false);
      setLastSyncedAt(getNowLabel());
      Alert.alert('Đồng bộ thành công', 'Dữ liệu đã được đồng bộ xong.');
    }, 450);
  };

  const handleSavePassword = () => {
    if (currentPassword.length < 4 || newPassword.length < 4) {
      Alert.alert('Không hợp lệ', 'Mật khẩu phải từ 4 ký tự trở lên.');
      return;
    }
    setPasswordModalOpen(false);
    setCurrentPassword('');
    setNewPassword('');
    setPasswordUpdatedAt(getNowLabel());
    Alert.alert('Thành công', 'Đổi mật khẩu thành công.');
  };

  const handleLogout = () => {
    Alert.alert('Đăng xuất', 'Bạn có chắc muốn đăng xuất?', [
      { text: 'Hủy', style: 'cancel' },
      { text: 'Đăng xuất', style: 'destructive', onPress: logout }
    ]);
  };

  const handleToggleTheme = async () => {
    try {
      setThemeChanging(true);
      const nextMode = await toggleTheme();
      Alert.alert('Đã cập nhật giao diện', `Ứng dụng chuyển sang chế độ ${nextMode === 'dark' ? 'Tối' : 'Sáng'}.`);
    } finally {
      setThemeChanging(false);
    }
  };

  return (
    <ScreenContainer>
      <View style={styles.headerCard}>
        <Text style={styles.title}>Cài đặt</Text>
        <Text style={styles.subtitle}>Quản lý tuỳ chọn ứng dụng và tài khoản.</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Ứng dụng</Text>

        <Pressable style={styles.itemRow} onPress={() => setNotificationsEnabled((prev) => !prev)}>
          <Text style={styles.itemLabel}>Thông báo</Text>
          <Text style={styles.itemValue}>{notificationsEnabled ? 'Bật' : 'Tắt'}</Text>
        </Pressable>

        <Pressable style={styles.itemRow} onPress={() => setAutoSyncEnabled((prev) => !prev)}>
          <Text style={styles.itemLabel}>Đồng bộ dữ liệu</Text>
          <Text style={styles.itemValue}>{autoSyncEnabled ? 'Tự động' : 'Thủ công'}</Text>
        </Pressable>

        <View style={styles.itemRow}>
          <Text style={styles.itemLabel}>Lần đồng bộ gần nhất</Text>
          <Text style={styles.itemValue}>{lastSyncedAt ?? 'Chưa có'}</Text>
        </View>

        <View style={styles.itemRow}>
          <Text style={styles.itemLabel}>Ngôn ngữ</Text>
          <Text style={styles.itemValue}>Tiếng Việt</Text>
        </View>

        <Pressable style={styles.itemRow} onPress={handleToggleTheme}>
          <Text style={styles.itemLabel}>Giao diện sáng/tối</Text>
          <Text style={styles.itemValue}>{themeChanging ? 'Đang đổi...' : mode === 'dark' ? 'Tối' : 'Sáng'}</Text>
        </Pressable>

        <Pressable style={styles.itemRow} onPress={() => setPasswordModalOpen(true)}>
          <Text style={styles.itemLabel}>Đổi mật khẩu</Text>
          <Text style={styles.itemValue}>Mở</Text>
        </Pressable>

        <View style={styles.itemRow}>
          <Text style={styles.itemLabel}>Cập nhật mật khẩu</Text>
          <Text style={styles.itemValue}>{passwordUpdatedAt ?? 'Chưa cập nhật'}</Text>
        </View>
      </View>

      <AppButton title={syncing ? 'Đang đồng bộ...' : 'Đồng bộ ngay'} variant="secondary" onPress={handleSyncNow} />
      <AppButton title="Đăng xuất" variant="danger" onPress={handleLogout} />

      <Modal visible={passwordModalOpen} transparent animationType="slide" onRequestClose={() => setPasswordModalOpen(false)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Đổi mật khẩu</Text>
            <AppTextInput label="Mật khẩu hiện tại" value={currentPassword} onChangeText={setCurrentPassword} secureTextEntry />
            <AppTextInput label="Mật khẩu mới" value={newPassword} onChangeText={setNewPassword} secureTextEntry />
            <View style={styles.modalActions}>
              <View style={styles.flex1}>
                <AppButton title="Hủy" variant="secondary" onPress={() => setPasswordModalOpen(false)} />
              </View>
              <View style={styles.flex1}>
                <AppButton title="Lưu" onPress={handleSavePassword} />
              </View>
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
  },
  card: {
    backgroundColor: colors.surfaceAlt,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    gap: 12
  },
  sectionTitle: {
    color: colors.text,
    fontWeight: '700',
    marginBottom: 2
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.cardLight,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12
  },
  itemLabel: {
    color: colors.textSoft
  },
  itemValue: {
    color: colors.text,
    fontWeight: '600'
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
  modalActions: {
    flexDirection: 'row',
    gap: 10
  },
  flex1: {
    flex: 1
  }
});
