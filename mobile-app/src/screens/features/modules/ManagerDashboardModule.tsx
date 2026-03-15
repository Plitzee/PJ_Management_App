import React from 'react';
import { Alert, Pressable, Text, View } from 'react-native';
import { sectionStyles } from '@/screens/features/shared';

export function ManagerDashboardModule() {
  const stats = [
    { label: 'Tổng nhân viên', value: '24' },
    { label: 'Task sắp trễ', value: '5' },
    { label: 'Đang nghỉ phép', value: '2' }
  ];
  const alerts = [
    'Hoàn thiện module thanh toán trễ hạn 1 ngày',
    '2 nhân sự chưa check-in trước 9:00',
    'Dự án Mobile App v2.0 đang thấp hơn kế hoạch 8%'
  ];
  const projectProgress = [
    { name: 'Website Redesign', progress: 75, team: 6, deadline: '15 Mar' },
    { name: 'Mobile App v2.0', progress: 45, team: 8, deadline: '30 Mar' },
    { name: 'API Integration', progress: 90, team: 4, deadline: '10 Mar' }
  ];
  const overdueTasks = [
    { title: 'Hoàn thiện module thanh toán', assignee: 'Trần Thị B', due: '06 Mar' },
    { title: 'Review thiết kế giao diện', assignee: 'Lê Văn C', due: '06 Mar' }
  ];
  const attendanceIssues = [
    { name: 'Nguyễn Văn E', issue: 'Chưa check-in', time: '08:45' },
    { name: 'Hoàng Thị F', issue: 'Đi muộn', time: '09:15' }
  ];
  const onLeave = [
    { name: 'Trần Văn G', reason: 'Nghỉ phép năm', duration: '07-09 Mar' },
    { name: 'Lê Thị H', reason: 'Nghỉ ốm', duration: '07 Mar' }
  ];
  const meetings = [
    { title: 'Review Sprint 12', time: '10:00', attendees: 8 },
    { title: '1-on-1 với CEO', time: '14:00', attendees: 2 }
  ];

  return (
    <View style={sectionStyles.card}>
      <Text style={sectionStyles.title}>Manager Dashboard</Text>
      <View style={sectionStyles.row}>
        {stats.map((item) => (
          <View key={item.label} style={sectionStyles.metricCard}>
            <Text style={sectionStyles.metricValue}>{item.value}</Text>
            <Text style={sectionStyles.metricLabel}>{item.label}</Text>
          </View>
        ))}
      </View>
      {alerts.map((alert) => (
        <View key={alert} style={sectionStyles.item}>
          <Text style={sectionStyles.itemMeta}>⚠️ {alert}</Text>
        </View>
      ))}

      <Text style={sectionStyles.itemMeta}>Tiến độ dự án</Text>
      {projectProgress.map((project) => (
        <View key={project.name} style={sectionStyles.item}>
          <Text style={sectionStyles.itemTitle}>{project.name}</Text>
          <Text style={sectionStyles.itemMeta}>{project.team} thành viên · Deadline {project.deadline}</Text>
          <View style={{ height: 8, backgroundColor: '#1A2944', borderRadius: 999 }}>
            <View style={{ height: 8, width: `${project.progress}%`, backgroundColor: project.progress >= 75 ? '#22C55E' : '#F59E0B', borderRadius: 999 }} />
          </View>
          <Text style={sectionStyles.itemMeta}>{project.progress}%</Text>
        </View>
      ))}

      <Text style={sectionStyles.itemMeta}>Task sắp trễ hạn</Text>
      {overdueTasks.map((task) => (
        <View key={task.title} style={sectionStyles.item}>
          <Text style={sectionStyles.itemTitle}>{task.title}</Text>
          <Text style={sectionStyles.itemMeta}>{task.assignee} · Hạn {task.due}</Text>
        </View>
      ))}

      <Text style={sectionStyles.itemMeta}>Chấm công hôm nay</Text>
      {attendanceIssues.map((item) => (
        <View key={item.name} style={sectionStyles.item}>
          <Text style={sectionStyles.itemTitle}>{item.name}</Text>
          <Text style={sectionStyles.itemMeta}>{item.issue} · {item.time}</Text>
        </View>
      ))}

      <Text style={sectionStyles.itemMeta}>Đang nghỉ phép</Text>
      {onLeave.map((item) => (
        <View key={item.name} style={sectionStyles.item}>
          <Text style={sectionStyles.itemTitle}>{item.name}</Text>
          <Text style={sectionStyles.itemMeta}>{item.reason} · {item.duration}</Text>
        </View>
      ))}

      <Text style={sectionStyles.itemMeta}>Lịch họp hôm nay</Text>
      {meetings.map((meeting) => (
        <View key={meeting.title} style={sectionStyles.item}>
          <Text style={sectionStyles.itemTitle}>{meeting.title}</Text>
          <Text style={sectionStyles.itemMeta}>{meeting.time} · {meeting.attendees} người</Text>
        </View>
      ))}

      <View style={sectionStyles.item}>
        <Text style={sectionStyles.itemTitle}>Tổng kết nhanh</Text>
        <Text style={sectionStyles.itemMeta}>Hiệu suất team 87% · Task hoàn thành 142 · Chấm công đúng giờ 92%</Text>
      </View>

      <Pressable style={sectionStyles.buttonPrimary} onPress={() => Alert.alert('Đã đồng bộ', 'Dashboard quản lý đã được làm mới.')}>
        <Text style={sectionStyles.buttonText}>Làm mới dashboard</Text>
      </Pressable>
    </View>
  );
}
