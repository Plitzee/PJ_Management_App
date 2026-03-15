import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { colors } from '@/theme/colors';
import { sectionStyles } from '@/screens/features/shared';

export function ReportsModule() {
  const [period, setPeriod] = useState<'week' | 'month' | 'quarter'>('week');
  const [lastExportAt, setLastExportAt] = useState<string | null>(null);
  const [exportCount, setExportCount] = useState(0);
  const [exporting, setExporting] = useState(false);
  const performance = [
    { name: 'Kỹ thuật', value: 87 },
    { name: 'Thiết kế', value: 92 },
    { name: 'Marketing', value: 78 },
    { name: 'Nhân sự', value: 85 }
  ];

  const handleExportReport = () => {
    if (exporting) return;
    setExporting(true);
    setTimeout(() => {
      const now = new Date();
      setLastExportAt(`${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')} · ${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}`);
      setExportCount((prev) => prev + 1);
      setExporting(false);
    }, 350);
  };

  return (
    <View style={sectionStyles.card}>
      <Text style={sectionStyles.title}>Báo cáo & Thống kê</Text>
      <View style={sectionStyles.row}>
        {([
          { key: 'week', label: 'Tuần này' },
          { key: 'month', label: 'Tháng này' },
          { key: 'quarter', label: 'Quý này' }
        ] as const).map((item) => (
          <Pressable key={item.key} style={[sectionStyles.chip, period === item.key && sectionStyles.chipActive]} onPress={() => setPeriod(item.key)}>
            <Text style={[sectionStyles.chipText, period === item.key && sectionStyles.chipTextActive]}>{item.label}</Text>
          </Pressable>
        ))}
      </View>
      <View style={sectionStyles.row}>
        <View style={sectionStyles.metricCard}><Text style={sectionStyles.metricValue}>142</Text><Text style={sectionStyles.metricLabel}>Task hoàn thành</Text></View>
        <View style={sectionStyles.metricCard}><Text style={sectionStyles.metricValue}>87%</Text><Text style={sectionStyles.metricLabel}>Hiệu suất TB</Text></View>
        <View style={sectionStyles.metricCard}><Text style={sectionStyles.metricValue}>9.3h</Text><Text style={sectionStyles.metricLabel}>Giờ làm TB</Text></View>
      </View>
      <View style={sectionStyles.item}>
        <Text style={sectionStyles.itemTitle}>Xuất báo cáo</Text>
        <Text style={sectionStyles.itemMeta}>Số lần xuất: {exportCount}</Text>
        <Text style={sectionStyles.itemMeta}>Lần gần nhất: {lastExportAt ?? 'Chưa xuất'}</Text>
      </View>
      {performance.map((item) => (
        <View key={item.name} style={sectionStyles.item}>
          <Text style={sectionStyles.itemTitle}>{item.name}</Text>
          <View style={{ height: 8, backgroundColor: colors.cardLight, borderRadius: 999 }}>
            <View style={{ height: 8, width: `${item.value}%`, backgroundColor: colors.cyan, borderRadius: 999 }} />
          </View>
          <Text style={sectionStyles.itemMeta}>{item.value}%</Text>
        </View>
      ))}
      <View style={sectionStyles.item}>
        <Text style={sectionStyles.itemTitle}>Phân bố chấm công</Text>
        <Text style={sectionStyles.itemMeta}>Đúng giờ 75% · Đi muộn 15% · Nghỉ phép 10%</Text>
      </View>
      <View style={sectionStyles.item}>
        <Text style={sectionStyles.itemTitle}>Xu hướng giờ làm</Text>
        <Text style={sectionStyles.itemMeta}>T2: 9.5h · T3: 9.2h · T4: 8.8h · T5: 9.7h · T6: 9.3h</Text>
      </View>
      <Pressable style={sectionStyles.buttonPrimary} onPress={handleExportReport}>
        <Text style={sectionStyles.buttonText}>{exporting ? 'Đang xuất...' : 'Xuất báo cáo'}</Text>
      </Pressable>
    </View>
  );
}
