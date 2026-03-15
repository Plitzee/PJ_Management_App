import React, { useState } from 'react';
import { Alert, Modal, Pressable, Text, TextInput, View } from 'react-native';
import { colors } from '@/theme/colors';
import { sectionStyles } from '@/screens/features/shared';

type MeetingMode = 'Online' | 'Offline';

type MeetingItem = {
  title: string;
  time: string;
  mode: MeetingMode;
  attendees: number;
};

export function MeetingsModule() {
  const [openCreate, setOpenCreate] = useState(false);
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('');
  const [attendees, setAttendees] = useState('1');
  const [mode, setMode] = useState<MeetingMode>('Online');
  const [todayMeetings] = useState<MeetingItem[]>([
    { title: 'Daily Standup', time: '09:00', mode: 'Online', attendees: 8 },
    { title: 'Sprint Planning', time: '10:00', mode: 'Offline', attendees: 12 },
    { title: 'Client Meeting', time: '14:00', mode: 'Online', attendees: 5 }
  ]);
  const [upcomingMeetings, setUpcomingMeetings] = useState<MeetingItem[]>([
    { title: 'Weekly Review', time: '10 Mar · 15:00', mode: 'Online', attendees: 10 },
    { title: 'Team Building Planning', time: '12 Mar · 10:00', mode: 'Offline', attendees: 15 }
  ]);
  const [joinedMeetings, setJoinedMeetings] = useState<string[]>([]);
  const calendarDays = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

  const handleJoinMeeting = (meetingTitle: string) => {
    setJoinedMeetings((prev) => (prev.includes(meetingTitle) ? prev : [...prev, meetingTitle]));
  };

  return (
    <View style={sectionStyles.card}>
      <Text style={sectionStyles.title}>Lịch họp</Text>
      <View style={sectionStyles.row}>
        <View style={sectionStyles.metricCard}><Text style={sectionStyles.metricValue}>{todayMeetings.length}</Text><Text style={sectionStyles.metricLabel}>Họp hôm nay</Text></View>
        <View style={sectionStyles.metricCard}><Text style={sectionStyles.metricValue}>{upcomingMeetings.length}</Text><Text style={sectionStyles.metricLabel}>Sắp tới</Text></View>
        <View style={sectionStyles.metricCard}><Text style={sectionStyles.metricValue}>{joinedMeetings.length}</Text><Text style={sectionStyles.metricLabel}>Đã tham gia</Text></View>
      </View>
      <Text style={sectionStyles.itemMeta}>Hôm nay</Text>
      {todayMeetings.map((meeting) => (
        <View key={meeting.title} style={sectionStyles.item}>
          <Text style={sectionStyles.itemTitle}>{meeting.title}</Text>
          <Text style={sectionStyles.itemMeta}>{meeting.time} · {meeting.mode} · {meeting.attendees} người</Text>
          {meeting.mode === 'Online' ? (
            <Pressable style={[sectionStyles.chip, joinedMeetings.includes(meeting.title) && sectionStyles.chipActive, { alignSelf: 'flex-start' }]} onPress={() => handleJoinMeeting(meeting.title)}>
              <Text style={[sectionStyles.chipText, joinedMeetings.includes(meeting.title) && sectionStyles.chipTextActive]}>{joinedMeetings.includes(meeting.title) ? 'Đã tham gia' : 'Tham gia'}</Text>
            </Pressable>
          ) : null}
        </View>
      ))}
      <Text style={sectionStyles.itemMeta}>Sắp tới</Text>
      {upcomingMeetings.map((meeting) => (
        <View key={meeting.title} style={sectionStyles.item}>
          <Text style={sectionStyles.itemTitle}>{meeting.title}</Text>
          <Text style={sectionStyles.itemMeta}>{meeting.time} · {meeting.mode} · {meeting.attendees} người</Text>
        </View>
      ))}
      <View style={sectionStyles.item}>
        <Text style={sectionStyles.itemTitle}>Tháng 3, 2026</Text>
        <Text style={sectionStyles.itemMeta}>{calendarDays.join(' · ')}</Text>
        <Text style={sectionStyles.itemMeta}>07 08 09 10 11 12 13</Text>
      </View>
      <Pressable style={sectionStyles.buttonPrimary} onPress={() => setOpenCreate(true)}>
        <Text style={sectionStyles.buttonText}>Tạo lịch họp</Text>
      </Pressable>

      <Modal visible={openCreate} transparent animationType="fade" onRequestClose={() => setOpenCreate(false)}>
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'center', padding: 18 }}>
          <View style={{ backgroundColor: colors.surface, borderRadius: 14, borderWidth: 1, borderColor: colors.border, padding: 14, gap: 10 }}>
            <Text style={sectionStyles.title}>Tạo lịch họp mới</Text>
            <TextInput style={sectionStyles.input} value={title} onChangeText={setTitle} placeholder="Tiêu đề cuộc họp" placeholderTextColor={colors.textSoft} />
            <TextInput style={sectionStyles.input} value={time} onChangeText={setTime} placeholder="Thời gian (vd: 16 Mar · 09:30)" placeholderTextColor={colors.textSoft} />
            <TextInput style={sectionStyles.input} value={attendees} onChangeText={setAttendees} placeholder="Số người tham gia" placeholderTextColor={colors.textSoft} keyboardType="number-pad" />
            <View style={sectionStyles.row}>
              {(['Online', 'Offline'] as const).map((itemMode) => (
                <Pressable key={itemMode} style={[sectionStyles.chip, mode === itemMode && sectionStyles.chipActive]} onPress={() => setMode(itemMode)}>
                  <Text style={[sectionStyles.chipText, mode === itemMode && sectionStyles.chipTextActive]}>{itemMode}</Text>
                </Pressable>
              ))}
            </View>
            <View style={sectionStyles.row}>
              <Pressable
                style={[sectionStyles.buttonPrimary, { flex: 1 }]}
                onPress={() => {
                  const totalAttendees = Number(attendees);
                  if (!title.trim() || !time.trim() || !Number.isFinite(totalAttendees) || totalAttendees <= 0) {
                    Alert.alert('Thiếu thông tin', 'Vui lòng nhập đủ tiêu đề, thời gian và số người tham gia hợp lệ.');
                    return;
                  }
                  setUpcomingMeetings((prev) => [
                    {
                      title: title.trim(),
                      time: time.trim(),
                      mode,
                      attendees: totalAttendees
                    },
                    ...prev
                  ]);
                  setOpenCreate(false);
                  setTitle('');
                  setTime('');
                  setAttendees('1');
                  setMode('Online');
                }}
              >
                <Text style={sectionStyles.buttonText}>Tạo</Text>
              </Pressable>
              <Pressable style={[sectionStyles.buttonPrimary, { flex: 1, backgroundColor: colors.surfaceAlt, borderColor: colors.border }]} onPress={() => setOpenCreate(false)}>
                <Text style={sectionStyles.buttonText}>Đóng</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
