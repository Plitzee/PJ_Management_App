import React, { useState } from 'react';
import { Alert, Pressable, Text, View } from 'react-native';
import { sectionStyles } from '@/screens/features/shared';

export function AttendanceModule() {
  const [checkedIn, setCheckedIn] = useState(false);
  const [checkInAt, setCheckInAt] = useState<string | null>(null);
  const history = [
    { day: 'T2', in: '08:00', out: '17:30', status: 'Đúng giờ' },
    { day: 'T3', in: '08:15', out: '17:40', status: 'Đi muộn' },
    { day: 'T4', in: '07:58', out: '17:30', status: 'Đúng giờ' },
    { day: 'T5', in: '-', out: '-', status: 'Nghỉ phép' }
  ];

  return (
    <View style={sectionStyles.card}>
      <Text style={sectionStyles.title}>Chấm công</Text>
      <View style={sectionStyles.row}>
        <View style={sectionStyles.metricCard}>
          <Text style={sectionStyles.metricValue}>92%</Text>
          <Text style={sectionStyles.metricLabel}>Đúng giờ tháng này</Text>
        </View>
        <View style={sectionStyles.metricCard}>
          <Text style={sectionStyles.metricValue}>9h 20m</Text>
          <Text style={sectionStyles.metricLabel}>TB giờ làm/ngày</Text>
        </View>
        <View style={sectionStyles.metricCard}>
          <Text style={sectionStyles.metricValue}>12</Text>
          <Text style={sectionStyles.metricLabel}>Chuỗi đúng giờ</Text>
        </View>
      </View>

      <Pressable
        style={sectionStyles.buttonPrimary}
        onPress={() => {
          if (!checkedIn) {
            const time = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
            setCheckInAt(time);
            setCheckedIn(true);
            Alert.alert('Check-in thành công', `Bạn đã check-in lúc ${time}`);
            return;
          }
          setCheckedIn(false);
          Alert.alert('Check-out thành công', 'Hẹn gặp lại bạn vào ngày mai!');
        }}
      >
        <Text style={sectionStyles.buttonText}>{checkedIn ? 'Check-out' : 'Check-in'}</Text>
      </Pressable>

      <Text style={sectionStyles.itemMeta}>{checkedIn && checkInAt ? `Đã check-in lúc ${checkInAt}` : 'Chưa check-in hôm nay'}</Text>

      <View style={sectionStyles.row}>
        <View style={sectionStyles.metricCard}><Text style={sectionStyles.metricValue}>15</Text><Text style={sectionStyles.metricLabel}>Đúng giờ</Text></View>
        <View style={sectionStyles.metricCard}><Text style={sectionStyles.metricValue}>3</Text><Text style={sectionStyles.metricLabel}>Đi muộn</Text></View>
        <View style={sectionStyles.metricCard}><Text style={sectionStyles.metricValue}>2</Text><Text style={sectionStyles.metricLabel}>Nghỉ phép</Text></View>
      </View>

      {history.map((item) => (
        <View key={item.day} style={sectionStyles.item}>
          <Text style={sectionStyles.itemTitle}>{item.day}</Text>
          <Text style={sectionStyles.itemMeta}>{item.in} - {item.out} · {item.status}</Text>
        </View>
      ))}
    </View>
  );
}
