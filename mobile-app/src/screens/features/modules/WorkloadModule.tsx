import React, { useState } from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import { colors } from '@/theme/colors';
import { sectionStyles } from '@/screens/features/shared';

export function WorkloadModule() {
  const [filter, setFilter] = useState<'all' | 'overload'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'working' | 'idle' | 'in_meeting' | 'on_leave' | 'offline'>('all');
  const [deptFilter, setDeptFilter] = useState<'all' | 'Kỹ thuật' | 'Thiết kế' | 'Marketing' | 'Nhân sự'>('all');
  const [statusModalFor, setStatusModalFor] = useState<string | null>(null);
  const [assignModalFor, setAssignModalFor] = useState<string | null>(null);
  const [memberStatus, setMemberStatus] = useState<Record<string, 'working' | 'idle' | 'in_meeting' | 'on_leave' | 'offline'>>({
    'Nguyễn Văn A': 'working',
    'Trần Thị B': 'in_meeting',
    'Lê Văn C': 'idle',
    'Phạm Thị D': 'working'
  });
  const members = [
    { name: 'Nguyễn Văn A', load: 92, status: 'working', dept: 'Kỹ thuật' },
    { name: 'Trần Thị B', load: 74, status: 'in_meeting', dept: 'Kỹ thuật' },
    { name: 'Lê Văn C', load: 58, status: 'idle', dept: 'Thiết kế' },
    { name: 'Phạm Thị D', load: 88, status: 'working', dept: 'Marketing' }
  ];
  const filtered = members.filter((member) => {
    const byLoad = filter === 'overload' ? member.load >= 85 : true;
    const currentStatus = memberStatus[member.name] ?? member.status;
    const byStatus = statusFilter === 'all' ? true : currentStatus === statusFilter;
    const byDept = deptFilter === 'all' ? true : member.dept === deptFilter;
    return byLoad && byStatus && byDept;
  });
  const stats = {
    total: members.length,
    overload: members.filter((member) => member.load >= 85).length,
    avgLoad: Math.round(members.reduce((acc, member) => acc + member.load, 0) / members.length)
  };
  const statusDistribution = {
    working: Object.values(memberStatus).filter((status) => status === 'working').length,
    idle: Object.values(memberStatus).filter((status) => status === 'idle').length,
    inMeeting: Object.values(memberStatus).filter((status) => status === 'in_meeting').length,
    leave: Object.values(memberStatus).filter((status) => status === 'on_leave').length,
    offline: Object.values(memberStatus).filter((status) => status === 'offline').length
  };

  return (
    <View style={sectionStyles.card}>
      <Text style={sectionStyles.title}>Khối lượng công việc</Text>
      <View style={sectionStyles.row}>
        <View style={sectionStyles.metricCard}>
          <Text style={sectionStyles.metricValue}>{stats.total}</Text>
          <Text style={sectionStyles.metricLabel}>Nhân sự</Text>
        </View>
        <View style={sectionStyles.metricCard}>
          <Text style={sectionStyles.metricValue}>{stats.overload}</Text>
          <Text style={sectionStyles.metricLabel}>Quá tải</Text>
        </View>
        <View style={sectionStyles.metricCard}>
          <Text style={sectionStyles.metricValue}>{stats.avgLoad}%</Text>
          <Text style={sectionStyles.metricLabel}>Tải TB</Text>
        </View>
      </View>
      <View style={sectionStyles.item}>
        <Text style={sectionStyles.itemTitle}>Phân bố trạng thái nhân sự</Text>
        <Text style={sectionStyles.itemMeta}>Working {statusDistribution.working} · Idle {statusDistribution.idle} · Meeting {statusDistribution.inMeeting} · Leave {statusDistribution.leave} · Offline {statusDistribution.offline}</Text>
      </View>
      <View style={sectionStyles.item}>
        <Text style={sectionStyles.itemTitle}>Phân bố task theo dự án</Text>
        <Text style={sectionStyles.itemMeta}>Website Redesign: 5 todo · 4 inprogress · 2 review · 8 done</Text>
        <Text style={sectionStyles.itemMeta}>Mobile App v2.0: 7 todo · 6 inprogress · 3 review · 4 done</Text>
      </View>
      <View style={sectionStyles.row}>
        {(['all', 'overload'] as const).map((item) => (
          <Pressable key={item} style={[sectionStyles.chip, filter === item && sectionStyles.chipActive]} onPress={() => setFilter(item)}>
            <Text style={[sectionStyles.chipText, filter === item && sectionStyles.chipTextActive]}>{item === 'all' ? 'Tất cả' : 'Quá tải'}</Text>
          </Pressable>
        ))}
      </View>
      <View style={sectionStyles.row}>
        {(['all', 'working', 'idle', 'in_meeting'] as const).map((item) => (
          <Pressable key={item} style={[sectionStyles.chip, statusFilter === item && sectionStyles.chipActive]} onPress={() => setStatusFilter(item)}>
            <Text style={[sectionStyles.chipText, statusFilter === item && sectionStyles.chipTextActive]}>{item}</Text>
          </Pressable>
        ))}
      </View>
      <View style={sectionStyles.row}>
        {(['all', 'Kỹ thuật', 'Thiết kế', 'Marketing', 'Nhân sự'] as const).map((itemDept) => (
          <Pressable key={itemDept} style={[sectionStyles.chip, deptFilter === itemDept && sectionStyles.chipActive]} onPress={() => setDeptFilter(itemDept)}>
            <Text style={[sectionStyles.chipText, deptFilter === itemDept && sectionStyles.chipTextActive]}>{itemDept}</Text>
          </Pressable>
        ))}
      </View>
      {filtered.map((member) => (
        <View key={member.name} style={sectionStyles.item}>
          <Text style={sectionStyles.itemTitle}>{member.name}</Text>
          <Text style={sectionStyles.itemMeta}>{member.dept} · Trạng thái: {memberStatus[member.name] ?? member.status}</Text>
          <View style={{ height: 8, backgroundColor: '#1A2944', borderRadius: 999 }}>
            <View style={{ height: 8, width: `${member.load}%`, backgroundColor: member.load >= 85 ? colors.danger : colors.primary, borderRadius: 999 }} />
          </View>
          <Text style={sectionStyles.itemMeta}>Tải: {member.load}%</Text>
          <View style={sectionStyles.row}>
            <Pressable style={[sectionStyles.chip, { flex: 1, alignItems: 'center' }]} onPress={() => setStatusModalFor(member.name)}>
              <Text style={sectionStyles.chipText}>Đổi trạng thái</Text>
            </Pressable>
            <Pressable style={[sectionStyles.chip, { flex: 1, alignItems: 'center' }]} onPress={() => setAssignModalFor(member.name)}>
              <Text style={sectionStyles.chipText}>Phân công việc</Text>
            </Pressable>
          </View>
        </View>
      ))}

      <Modal visible={!!statusModalFor} transparent animationType="fade" onRequestClose={() => setStatusModalFor(null)}>
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'center', padding: 18 }}>
          <View style={{ backgroundColor: '#0A1325', borderRadius: 14, borderWidth: 1, borderColor: colors.border, padding: 14, gap: 10 }}>
            <Text style={sectionStyles.title}>Đổi trạng thái: {statusModalFor}</Text>
            {(['working', 'idle', 'in_meeting', 'on_leave', 'offline'] as const).map((newStatus) => (
              <Pressable
                key={newStatus}
                style={[sectionStyles.item, memberStatus[statusModalFor ?? ''] === newStatus && { borderColor: colors.primary }]}
                onPress={() => {
                  if (!statusModalFor) return;
                  setMemberStatus((prev) => ({ ...prev, [statusModalFor]: newStatus }));
                  setStatusModalFor(null);
                }}
              >
                <Text style={sectionStyles.itemTitle}>{newStatus}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </Modal>

      <Modal visible={!!assignModalFor} transparent animationType="fade" onRequestClose={() => setAssignModalFor(null)}>
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'center', padding: 18 }}>
          <View style={{ backgroundColor: '#0A1325', borderRadius: 14, borderWidth: 1, borderColor: colors.border, padding: 14, gap: 10 }}>
            <Text style={sectionStyles.title}>Phân công cho {assignModalFor}</Text>
            {['Review code module payment', 'Cập nhật tài liệu API', 'Chuẩn bị báo cáo sprint'].map((task) => (
              <Pressable key={task} style={sectionStyles.item} onPress={() => { setAssignModalFor(null); }}>
                <Text style={sectionStyles.itemTitle}>{task}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </Modal>
    </View>
  );
}
