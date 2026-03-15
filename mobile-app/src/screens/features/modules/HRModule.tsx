import React, { useMemo, useState } from 'react';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';
import { colors } from '@/theme/colors';
import { sectionStyles } from '@/screens/features/shared';

export function HRModule() {
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState<'all' | 'Kỹ thuật' | 'Thiết kế' | 'Marketing' | 'Nhân sự'>('all');
  const [status, setStatus] = useState<'all' | 'active' | 'leave' | 'remote'>('all');
  const [lastContact, setLastContact] = useState<string>('Chưa có tương tác gần đây');
  const [contactCount, setContactCount] = useState(0);
  const employees = [
    { name: 'Nguyễn Văn A', position: 'Senior Developer', dept: 'Kỹ thuật', status: 'active', email: 'nguyenvana@company.com', phone: '0901234567' },
    { name: 'Trần Thị B', position: 'Project Manager', dept: 'Kỹ thuật', status: 'active', email: 'tranthib@company.com', phone: '0902345678' },
    { name: 'Lê Văn C', position: 'UX Designer', dept: 'Thiết kế', status: 'remote', email: 'levanc@company.com', phone: '0903456789' },
    { name: 'Phạm Thị D', position: 'Marketing Manager', dept: 'Marketing', status: 'active', email: 'phamthid@company.com', phone: '0904567890' },
    { name: 'Hoàng Văn E', position: 'Backend Developer', dept: 'Kỹ thuật', status: 'leave', email: 'hoangvane@company.com', phone: '0905678901' }
  ] as const;

  const filtered = useMemo(() => employees.filter((employee) => {
    const bySearch = `${employee.name} ${employee.position}`.toLowerCase().includes(search.toLowerCase());
    const byDepartment = department === 'all' ? true : employee.dept === department;
    const byStatus = status === 'all' ? true : employee.status === status;
    return bySearch && byDepartment && byStatus;
  }), [department, search, status]);

  const stats = {
    total: employees.length,
    active: employees.filter((employee) => employee.status === 'active').length,
    leave: employees.filter((employee) => employee.status === 'leave').length,
    remote: employees.filter((employee) => employee.status === 'remote').length
  };

  const updateContact = (employeeName: string, method: 'Email' | 'Gọi điện') => {
    const now = new Date();
    const label = `${method} · ${employeeName} · ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setLastContact(label);
    setContactCount((prev) => prev + 1);
  };

  return (
    <View style={sectionStyles.card}>
      <Text style={sectionStyles.title}>Nhân sự</Text>
      <View style={sectionStyles.row}>
        <View style={sectionStyles.metricCard}><Text style={sectionStyles.metricValue}>{stats.total}</Text><Text style={sectionStyles.metricLabel}>Tổng</Text></View>
        <View style={sectionStyles.metricCard}><Text style={sectionStyles.metricValue}>{stats.active}</Text><Text style={sectionStyles.metricLabel}>Đang làm</Text></View>
        <View style={sectionStyles.metricCard}><Text style={sectionStyles.metricValue}>{stats.leave}</Text><Text style={sectionStyles.metricLabel}>Nghỉ phép</Text></View>
        <View style={sectionStyles.metricCard}><Text style={sectionStyles.metricValue}>{stats.remote}</Text><Text style={sectionStyles.metricLabel}>Remote</Text></View>
      </View>
      <View style={sectionStyles.item}>
        <Text style={sectionStyles.itemTitle}>Tương tác nhân sự</Text>
        <Text style={sectionStyles.itemMeta}>Tổng lượt liên hệ: {contactCount}</Text>
        <Text style={sectionStyles.itemMeta}>{lastContact}</Text>
      </View>
      <TextInput value={search} onChangeText={setSearch} placeholder="Tìm nhân sự..." placeholderTextColor={colors.textSoft} style={sectionStyles.input} />
      <View style={sectionStyles.row}>
        {(['all', 'Kỹ thuật', 'Thiết kế', 'Marketing', 'Nhân sự'] as const).map((itemDepartment) => (
          <Pressable key={itemDepartment} style={[sectionStyles.chip, department === itemDepartment && sectionStyles.chipActive]} onPress={() => setDepartment(itemDepartment)}>
            <Text style={[sectionStyles.chipText, department === itemDepartment && sectionStyles.chipTextActive]}>{itemDepartment}</Text>
          </Pressable>
        ))}
      </View>
      <View style={sectionStyles.row}>
        {(['all', 'active', 'leave', 'remote'] as const).map((itemStatus) => (
          <Pressable key={itemStatus} style={[sectionStyles.chip, status === itemStatus && sectionStyles.chipActive]} onPress={() => setStatus(itemStatus)}>
            <Text style={[sectionStyles.chipText, status === itemStatus && sectionStyles.chipTextActive]}>{itemStatus}</Text>
          </Pressable>
        ))}
      </View>
      {filtered.map((employee) => (
        <View key={employee.name} style={sectionStyles.item}>
          <Text style={sectionStyles.itemTitle}>{employee.name}</Text>
          <Text style={sectionStyles.itemMeta}>{employee.position} · {employee.dept} · {employee.status}</Text>
          <Text style={sectionStyles.itemMeta}>{employee.email} · {employee.phone}</Text>
          <View style={sectionStyles.row}>
            <Pressable style={[sectionStyles.chip, { flex: 1, alignItems: 'center' }]} onPress={() => updateContact(employee.name, 'Email')}>
              <Text style={sectionStyles.chipText}>Email</Text>
            </Pressable>
            <Pressable style={[sectionStyles.chip, { flex: 1, alignItems: 'center' }]} onPress={() => updateContact(employee.name, 'Gọi điện')}>
              <Text style={sectionStyles.chipText}>Gọi</Text>
            </Pressable>
          </View>
        </View>
      ))}
    </View>
  );
}
