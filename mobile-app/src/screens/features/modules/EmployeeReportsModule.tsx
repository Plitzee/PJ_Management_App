import React, { useState } from 'react';
import { Alert, Modal, Pressable, Text, TextInput, View } from 'react-native';
import { colors } from '@/theme/colors';
import { sectionStyles } from '@/screens/features/shared';

type ReportStatus = 'pending' | 'reviewed' | 'approved' | 'needs_revision';

type EmployeeReport = {
  title: string;
  status: ReportStatus;
  reviewer: string;
  content: string;
  project: string;
  createdAt: string;
  feedback: string;
};

export function EmployeeReportsModule() {
  const [isManagerMode, setIsManagerMode] = useState(false);
  const [filter, setFilter] = useState<'all' | ReportStatus>('all');
  const [openCreate, setOpenCreate] = useState(false);
  const [selectedReport, setSelectedReport] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [recipient, setRecipient] = useState('');
  const [project, setProject] = useState('');
  const [feedback, setFeedback] = useState('');
  const [reports, setReports] = useState<EmployeeReport[]>([
    { title: 'Báo cáo sprint 12', status: 'pending', reviewer: 'Trần Thị B', content: 'Đã hoàn thành 6/8 task sprint.', project: 'Website Redesign', createdAt: '07/03/2026', feedback: '' },
    { title: 'Báo cáo tuần 2 tháng 3', status: 'approved', reviewer: 'Nguyễn Văn A', content: 'Tiến độ đạt 92%, không có blocker.', project: 'API Integration', createdAt: '05/03/2026', feedback: 'Báo cáo đầy đủ, giữ nhịp độ này.' },
    { title: 'Báo cáo task backend', status: 'needs_revision', reviewer: 'Phạm Thị D', content: 'Cần bổ sung kết quả test API chi tiết.', project: 'Mobile App v2.0', createdAt: '03/03/2026', feedback: 'Thiếu phần benchmark response time.' }
  ]);
  const filtered = reports.filter((report) => (filter === 'all' ? true : report.status === filter));
  const reportDetail = reports.find((report) => report.title === selectedReport) ?? null;

  const updateReport = (targetTitle: string, nextStatus: ReportStatus) => {
    setReports((prev) => prev.map((report) => {
      if (report.title !== targetTitle) {
        return report;
      }
      return {
        ...report,
        status: nextStatus,
        feedback: feedback.trim() || report.feedback
      };
    }));
  };

  return (
    <View style={sectionStyles.card}>
      <Text style={sectionStyles.title}>Báo cáo nhân viên</Text>
      <View style={sectionStyles.row}>
        <Pressable style={[sectionStyles.chip, !isManagerMode && sectionStyles.chipActive]} onPress={() => setIsManagerMode(false)}>
          <Text style={[sectionStyles.chipText, !isManagerMode && sectionStyles.chipTextActive]}>Nhân viên</Text>
        </Pressable>
        <Pressable style={[sectionStyles.chip, isManagerMode && sectionStyles.chipActive]} onPress={() => setIsManagerMode(true)}>
          <Text style={[sectionStyles.chipText, isManagerMode && sectionStyles.chipTextActive]}>Quản lý</Text>
        </Pressable>
      </View>
      <View style={sectionStyles.row}>
        {(['all', 'pending', 'reviewed', 'approved', 'needs_revision'] as const).map((itemStatus) => (
          <Pressable key={itemStatus} style={[sectionStyles.chip, filter === itemStatus && sectionStyles.chipActive]} onPress={() => setFilter(itemStatus)}>
            <Text style={[sectionStyles.chipText, filter === itemStatus && sectionStyles.chipTextActive]}>
              {itemStatus} ({itemStatus === 'all' ? reports.length : reports.filter((report) => report.status === itemStatus).length})
            </Text>
          </Pressable>
        ))}
      </View>
      {filtered.map((report) => (
        <Pressable key={report.title} style={sectionStyles.item} onPress={() => setSelectedReport(report.title)}>
          <Text style={sectionStyles.itemTitle}>{report.title}</Text>
          <Text style={sectionStyles.itemMeta}>{report.status} · Reviewer: {report.reviewer}</Text>
          <Text style={sectionStyles.itemMeta}>{report.project} · {report.createdAt}</Text>
          {report.feedback ? <Text style={sectionStyles.itemMeta}>Phản hồi: {report.feedback}</Text> : null}
        </Pressable>
      ))}
      <Pressable style={sectionStyles.buttonPrimary} onPress={() => setOpenCreate(true)}>
        <Text style={sectionStyles.buttonText}>Tạo báo cáo</Text>
      </Pressable>

      <Modal visible={openCreate} transparent animationType="fade" onRequestClose={() => setOpenCreate(false)}>
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'center', padding: 18 }}>
          <View style={{ backgroundColor: '#0A1325', borderRadius: 14, borderWidth: 1, borderColor: colors.border, padding: 14, gap: 10 }}>
            <Text style={sectionStyles.title}>Tạo báo cáo mới</Text>
            <TextInput style={sectionStyles.input} value={title} onChangeText={setTitle} placeholder="Tiêu đề" placeholderTextColor={colors.textSoft} />
            <TextInput style={sectionStyles.input} value={project} onChangeText={setProject} placeholder="Dự án" placeholderTextColor={colors.textSoft} />
            <TextInput style={sectionStyles.input} value={recipient} onChangeText={setRecipient} placeholder="Người nhận" placeholderTextColor={colors.textSoft} />
            <TextInput style={sectionStyles.input} value={content} onChangeText={setContent} placeholder="Nội dung" placeholderTextColor={colors.textSoft} multiline />
            <View style={sectionStyles.row}>
              <Pressable
                style={[sectionStyles.buttonPrimary, { flex: 1 }]}
                onPress={() => {
                  if (!title.trim() || !recipient.trim() || !content.trim() || !project.trim()) {
                    Alert.alert('Thiếu thông tin', 'Vui lòng nhập đủ tiêu đề, dự án, người nhận và nội dung.');
                    return;
                  }
                  const now = new Date();
                  const createdAt = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`;
                  setReports((prev) => [
                    {
                      title: title.trim(),
                      status: 'pending',
                      reviewer: recipient.trim(),
                      content: content.trim(),
                      project: project.trim(),
                      createdAt,
                      feedback: ''
                    },
                    ...prev
                  ]);
                  setOpenCreate(false);
                  setTitle('');
                  setProject('');
                  setRecipient('');
                  setContent('');
                  Alert.alert('Đã tạo', 'Báo cáo mới đã được thêm vào danh sách.');
                }}
              >
                <Text style={sectionStyles.buttonText}>Gửi</Text>
              </Pressable>
              <Pressable style={[sectionStyles.buttonPrimary, { flex: 1, backgroundColor: '#23334F', borderColor: colors.border }]} onPress={() => setOpenCreate(false)}>
                <Text style={sectionStyles.buttonText}>Đóng</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      <Modal visible={!!reportDetail} transparent animationType="fade" onRequestClose={() => setSelectedReport(null)}>
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'center', padding: 18 }}>
          <View style={{ backgroundColor: '#0A1325', borderRadius: 14, borderWidth: 1, borderColor: colors.border, padding: 14, gap: 10 }}>
            <Text style={sectionStyles.title}>{reportDetail?.title}</Text>
            <Text style={sectionStyles.itemMeta}>{reportDetail?.project} · {reportDetail?.createdAt}</Text>
            <View style={sectionStyles.item}>
              <Text style={sectionStyles.itemMeta}>{reportDetail?.content}</Text>
            </View>

            {isManagerMode ? (
              <>
                <TextInput style={sectionStyles.input} value={feedback} onChangeText={setFeedback} placeholder="Phản hồi cho nhân viên" placeholderTextColor={colors.textSoft} multiline />
                <View style={sectionStyles.row}>
                  <Pressable
                    style={[sectionStyles.chip, { flex: 1, alignItems: 'center' }]}
                    onPress={() => {
                      if (!reportDetail) return;
                      updateReport(reportDetail.title, 'approved');
                      setFeedback('');
                      setSelectedReport(null);
                    }}
                  >
                    <Text style={sectionStyles.chipText}>Duyệt</Text>
                  </Pressable>
                  <Pressable
                    style={[sectionStyles.chip, { flex: 1, alignItems: 'center' }]}
                    onPress={() => {
                      if (!reportDetail) return;
                      updateReport(reportDetail.title, 'needs_revision');
                      setFeedback('');
                      setSelectedReport(null);
                    }}
                  >
                    <Text style={sectionStyles.chipText}>Yêu cầu sửa</Text>
                  </Pressable>
                </View>
              </>
            ) : null}

            <Pressable style={sectionStyles.buttonPrimary} onPress={() => setSelectedReport(null)}>
              <Text style={sectionStyles.buttonText}>Đóng</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}
