import React, { useState } from 'react';
import { Alert, Modal, Pressable, Text, TextInput, View } from 'react-native';
import { colors } from '@/theme/colors';
import { sectionStyles } from '@/screens/features/shared';

type LeaveRequestStatus = 'pending' | 'approved' | 'rejected';

type LeaveRequest = {
  type: string;
  days: number;
  status: LeaveRequestStatus;
  reason?: string;
  dateRange?: string;
};

export function LeaveModule() {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState<'all' | LeaveRequestStatus>('all');
  const [type, setType] = useState('');
  const [dateRange, setDateRange] = useState('');
  const [reason, setReason] = useState('');
  const [requestedDays, setRequestedDays] = useState('1');
  const [requests, setRequests] = useState<LeaveRequest[]>([
    { type: 'Nghỉ phép năm', days: 3, status: 'pending' },
    { type: 'Nghỉ ốm', days: 2, status: 'approved' },
    { type: 'Nghỉ không lương', days: 1, status: 'rejected' }
  ]);
  const filtered = requests.filter((item) => (filter === 'all' ? true : item.status === filter));
  const pendingCount = requests.filter((item) => item.status === 'pending').length;

  return (
    <View style={sectionStyles.card}>
      <Text style={sectionStyles.title}>Nghỉ phép</Text>
      <View style={sectionStyles.row}>
        <View style={sectionStyles.metricCard}>
          <Text style={sectionStyles.metricValue}>15</Text>
          <Text style={sectionStyles.metricLabel}>Tổng ngày phép</Text>
        </View>
        <View style={sectionStyles.metricCard}>
          <Text style={sectionStyles.metricValue}>12</Text>
          <Text style={sectionStyles.metricLabel}>Còn lại</Text>
        </View>
        <View style={sectionStyles.metricCard}>
          <Text style={sectionStyles.metricValue}>{pendingCount}</Text>
          <Text style={sectionStyles.metricLabel}>Chờ duyệt</Text>
        </View>
      </View>

      <View style={sectionStyles.row}>
        {(['all', 'pending', 'approved', 'rejected'] as const).map((itemStatus) => (
          <Pressable key={itemStatus} style={[sectionStyles.chip, filter === itemStatus && sectionStyles.chipActive]} onPress={() => setFilter(itemStatus)}>
            <Text style={[sectionStyles.chipText, filter === itemStatus && sectionStyles.chipTextActive]}>{itemStatus}</Text>
          </Pressable>
        ))}
      </View>

      {filtered.map((request) => (
        <View key={`${request.type}-${request.days}`} style={sectionStyles.item}>
          <Text style={sectionStyles.itemTitle}>{request.type}</Text>
          <Text style={sectionStyles.itemMeta}>{request.days} ngày · {request.status}</Text>
          {request.dateRange ? <Text style={sectionStyles.itemMeta}>{request.dateRange}</Text> : null}
          {request.reason ? <Text style={sectionStyles.itemMeta}>{request.reason}</Text> : null}
        </View>
      ))}

      <Pressable style={sectionStyles.buttonPrimary} onPress={() => setOpen(true)}>
        <Text style={sectionStyles.buttonText}>Tạo đơn nghỉ phép</Text>
      </Pressable>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'center', padding: 18 }}>
          <View style={{ backgroundColor: '#0A1325', borderRadius: 14, borderWidth: 1, borderColor: colors.border, padding: 14, gap: 10 }}>
            <Text style={sectionStyles.title}>Đơn nghỉ phép mới</Text>
            <TextInput style={sectionStyles.input} value={type} onChangeText={setType} placeholder="Loại nghỉ phép" placeholderTextColor={colors.textSoft} />
            <TextInput style={sectionStyles.input} value={dateRange} onChangeText={setDateRange} placeholder="Từ ngày - Đến ngày" placeholderTextColor={colors.textSoft} />
            <TextInput style={sectionStyles.input} value={requestedDays} onChangeText={setRequestedDays} placeholder="Số ngày nghỉ" placeholderTextColor={colors.textSoft} keyboardType="number-pad" />
            <TextInput style={sectionStyles.input} value={reason} onChangeText={setReason} placeholder="Lý do nghỉ..." placeholderTextColor={colors.textSoft} multiline />
            <View style={sectionStyles.row}>
              <Pressable
                style={[sectionStyles.buttonPrimary, { flex: 1 }]}
                onPress={() => {
                  const totalDays = Number(requestedDays);
                  if (!type.trim() || !dateRange.trim() || !reason.trim() || !Number.isFinite(totalDays) || totalDays <= 0) {
                    Alert.alert('Thiếu thông tin', 'Vui lòng nhập đủ loại nghỉ, thời gian, số ngày và lý do.');
                    return;
                  }
                  setRequests((prev) => [
                    {
                      type: type.trim(),
                      days: totalDays,
                      status: 'pending',
                      reason: reason.trim(),
                      dateRange: dateRange.trim()
                    },
                    ...prev
                  ]);
                  setOpen(false);
                  setType('');
                  setDateRange('');
                  setReason('');
                  setRequestedDays('1');
                  Alert.alert('Đã gửi', 'Đơn nghỉ phép đã được thêm vào danh sách chờ duyệt.');
                }}
              >
                <Text style={sectionStyles.buttonText}>Gửi đơn</Text>
              </Pressable>
              <Pressable style={[sectionStyles.buttonPrimary, { flex: 1, backgroundColor: '#23334F', borderColor: colors.border }]} onPress={() => setOpen(false)}>
                <Text style={sectionStyles.buttonText}>Đóng</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
