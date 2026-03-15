import { RootStackParamList } from '@/navigation/types';

export type FeatureKey = RootStackParamList['Feature']['feature'];

type FeatureMeta = {
  title: string;
  subtitle: string;
  icon: string;
  health: 'good' | 'warning' | 'critical';
  count: string;
};

export const featureRegistry: Record<FeatureKey, FeatureMeta> = {
  communication: {
    title: 'Truyền thông',
    subtitle: 'Thông báo & trao đổi',
    icon: '💬',
    health: 'warning',
    count: '28 chưa đọc'
  },
  projects: {
    title: 'Dự án',
    subtitle: 'Theo dõi tiến độ dự án',
    icon: '📁',
    health: 'good',
    count: '7 dự án active'
  },
  workload: {
    title: 'Khối lượng việc',
    subtitle: 'Phân bổ năng lực team',
    icon: '📊',
    health: 'critical',
    count: '2 team quá tải'
  },
  hr: {
    title: 'Nhân sự',
    subtitle: 'Thông tin nhân sự',
    icon: '🧑‍💼',
    health: 'good',
    count: '68 nhân sự'
  },
  attendance: {
    title: 'Chấm công',
    subtitle: 'Check-in/check-out',
    icon: '⏱️',
    health: 'warning',
    count: '4 đi muộn'
  },
  leave: {
    title: 'Nghỉ phép',
    subtitle: 'Yêu cầu & phê duyệt phép',
    icon: '🌴',
    health: 'warning',
    count: '5 chờ duyệt'
  },
  meetings: {
    title: 'Cuộc họp',
    subtitle: 'Lịch họp & nhắc việc',
    icon: '📅',
    health: 'good',
    count: '6 lịch hôm nay'
  },
  documents: {
    title: 'Tài liệu',
    subtitle: 'Kho tài liệu nội bộ',
    icon: '📄',
    health: 'warning',
    count: '4 cần cập nhật'
  },
  reports: {
    title: 'Báo cáo',
    subtitle: 'KPI & tổng quan hiệu suất',
    icon: '📈',
    health: 'good',
    count: '11 báo cáo tuần'
  },
  employeeReports: {
    title: 'Báo cáo cá nhân',
    subtitle: 'Theo dõi đóng góp cá nhân',
    icon: '🧾',
    health: 'good',
    count: '8 top performer'
  },
  managerDashboard: {
    title: 'Manager Dashboard',
    subtitle: 'Bảng điều hành quản lý',
    icon: '🧭',
    health: 'critical',
    count: '2 rủi ro cao'
  }
};

export const featureKeys = Object.keys(featureRegistry) as FeatureKey[];
