import React, { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { colors } from '@/theme/colors';
import { sectionStyles } from '@/screens/features/shared';

export function DocumentsModule() {
  const [tab, setTab] = useState<'all' | 'important' | 'recent'>('all');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | 'Kỹ thuật' | 'Thiết kế' | 'Marketing' | 'Nhân sự'>('all');
  const [activity, setActivity] = useState<{ action: 'Xem' | 'Tải' | null; name: string; count: number }>({ action: null, name: '', count: 0 });
  const docs = [
    { name: 'Quy định làm việc 2026.pdf', category: 'Nhân sự', important: true, recent: true, size: '2.4MB', uploadedAt: 4 },
    { name: 'Báo cáo tháng 2.xlsx', category: 'Kỹ thuật', important: false, recent: true, size: '1.8MB', uploadedAt: 3 },
    { name: 'Brand Guidelines.pdf', category: 'Marketing', important: true, recent: false, size: '5.2MB', uploadedAt: 2 },
    { name: 'Design System.fig', category: 'Thiết kế', important: false, recent: false, size: '12.1MB', uploadedAt: 1 }
  ];
  const filtered = docs.filter((doc) => {
    const byTab = tab === 'all' ? true : tab === 'important' ? doc.important : doc.recent;
    const byCategory = category === 'all' ? true : doc.category === category;
    const bySearch = doc.name.toLowerCase().includes(query.toLowerCase());
    return byTab && byCategory && bySearch;
  }).sort((a, b) => (tab === 'recent' ? b.uploadedAt - a.uploadedAt : 0));

  const handleDocumentAction = (name: string, action: 'Xem' | 'Tải') => {
    setActivity((prev) => ({ action, name, count: prev.count + 1 }));
  };

  return (
    <View style={sectionStyles.card}>
      <Text style={sectionStyles.title}>Thư viện tài liệu</Text>
      <View style={sectionStyles.row}>
        <View style={sectionStyles.metricCard}><Text style={sectionStyles.metricValue}>8.5GB</Text><Text style={sectionStyles.metricLabel}>Đã dùng</Text></View>
        <View style={sectionStyles.metricCard}><Text style={sectionStyles.metricValue}>50GB</Text><Text style={sectionStyles.metricLabel}>Tổng dung lượng</Text></View>
      </View>
      <View style={sectionStyles.item}>
        <Text style={sectionStyles.itemTitle}>Hoạt động tài liệu</Text>
        <Text style={sectionStyles.itemMeta}>Tổng thao tác: {activity.count}</Text>
        <Text style={sectionStyles.itemMeta}>{activity.action ? `${activity.action}: ${activity.name}` : 'Chưa có thao tác gần đây'}</Text>
      </View>
      <TextInput value={query} onChangeText={setQuery} placeholder="Tìm tài liệu..." placeholderTextColor={colors.textSoft} style={sectionStyles.input} />
      <View style={sectionStyles.row}>
        {(['all', 'important', 'recent'] as const).map((itemTab) => (
          <Pressable key={itemTab} style={[sectionStyles.chip, tab === itemTab && sectionStyles.chipActive]} onPress={() => setTab(itemTab)}>
            <Text style={[sectionStyles.chipText, tab === itemTab && sectionStyles.chipTextActive]}>{itemTab}</Text>
          </Pressable>
        ))}
      </View>
      <View style={sectionStyles.row}>
        {(['all', 'Kỹ thuật', 'Thiết kế', 'Marketing', 'Nhân sự'] as const).map((itemCategory) => (
          <Pressable key={itemCategory} style={[sectionStyles.chip, category === itemCategory && sectionStyles.chipActive]} onPress={() => setCategory(itemCategory)}>
            <Text style={[sectionStyles.chipText, category === itemCategory && sectionStyles.chipTextActive]}>{itemCategory}</Text>
          </Pressable>
        ))}
      </View>
      {filtered.map((doc) => (
        <View key={doc.name} style={sectionStyles.item}>
          <Text style={sectionStyles.itemTitle}>{doc.name}</Text>
          <Text style={sectionStyles.itemMeta}>{doc.category} · {doc.size} {doc.important ? '· Quan trọng' : ''}</Text>
          <View style={sectionStyles.row}>
            <Pressable style={[sectionStyles.chip, { flex: 1, alignItems: 'center' }]} onPress={() => handleDocumentAction(doc.name, 'Xem')}>
              <Text style={sectionStyles.chipText}>Xem</Text>
            </Pressable>
            <Pressable style={[sectionStyles.chip, { flex: 1, alignItems: 'center' }]} onPress={() => handleDocumentAction(doc.name, 'Tải')}>
              <Text style={sectionStyles.chipText}>Tải</Text>
            </Pressable>
          </View>
        </View>
      ))}
    </View>
  );
}
