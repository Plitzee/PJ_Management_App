import { createContext, useContext, useState, ReactNode } from "react";

export type UserRole = "admin" | "manager" | "employee";
export type UserStatus = "working" | "idle" | "in_meeting" | "on_leave" | "offline";
export type TaskStatus = "todo" | "inprogress" | "review" | "done";
export type TaskPriority = "low" | "medium" | "high" | "urgent";
export type ProjectStatus = "planning" | "active" | "on_hold" | "completed";
export type DocumentType = "pdf" | "doc" | "xls" | "ppt" | "zip" | "other";
export type ReportStatus = "pending" | "reviewed" | "approved" | "needs_revision";

export interface AppUser {
  id: string;
  name: string;
  initials: string;
  color: string;
  role: UserRole;
  department: string;
  email: string;
  status: UserStatus;
  currentTaskId?: string;
  position: string;
  phone?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  assigneeId: string;
  reporterId: string;
  projectId: number;
  startDate: string;
  dueDate: string;
  progress: number;
  tags: string[];
  comments: number;
  attachments: number;
  estimatedHours: number;
  loggedHours: number;
  createdAt: string;
}

export interface Project {
  id: number;
  name: string;
  description: string;
  color: string;
  status: ProjectStatus;
  managerId: string;
  memberIds: string[];
  startDate: string;
  endDate: string;
  progress: number;
  priority: "low" | "medium" | "high";
}

export interface Document {
  id: string;
  projectId: number;
  name: string;
  type: DocumentType;
  size: string; // "2.5 MB"
  url: string; // mock URL
  uploadedBy: string;
  uploadedAt: string;
  description?: string;
}

export interface Report {
  id: string;
  title: string;
  content: string;
  authorId: string;
  recipientId: string; // manager/admin
  projectId?: number;
  status: ReportStatus;
  createdAt: string;
  reviewedAt?: string;
  feedback?: string;
}

export interface Comment {
  id: string;
  taskId: string;
  userId: string;
  content: string;
  createdAt: string;
}

interface AppContextType {
  currentUser: AppUser;
  setCurrentUser: (user: AppUser) => void;
  users: AppUser[];
  setUsers: (users: AppUser[]) => void;
  projects: Project[];
  setProjects: (projects: Project[]) => void;
  tasks: Task[];
  setTasks: (tasks: Task[]) => void;
  documents: Document[];
  setDocuments: (documents: Document[]) => void;
  reports: Report[];
  setReports: (reports: Report[]) => void;
  updateTaskStatus: (taskId: string, status: TaskStatus) => void;
  updateTaskProgress: (taskId: string, progress: number) => void;
  assignTask: (taskId: string, assigneeId: string) => void;
  createTask: (task: Omit<Task, "id" | "createdAt">) => void;
  updateTask: (taskId: string, updates: Partial<Task>) => void;
  deleteTask: (taskId: string) => void;
  updateUserStatus: (userId: string, status: UserStatus, currentTaskId?: string) => void;
  createProject: (project: Omit<Project, "id">) => void;
  canCreateProject: boolean;
  canManageProject: (projectId: number) => boolean;
  getUserById: (id: string) => AppUser | undefined;
  getTasksByProject: (projectId: number) => Task[];
  getTasksByAssignee: (userId: string) => Task[];
  getUserWorkload: (userId: string) => number;
  // Documents
  createDocument: (doc: Omit<Document, "id" | "uploadedAt">) => void;
  deleteDocument: (docId: string) => void;
  getDocumentsByProject: (projectId: number) => Document[];
  // Reports
  createReport: (report: Omit<Report, "id" | "createdAt">) => void;
  updateReport: (reportId: string, updates: Partial<Report>) => void;
  deleteReport: (reportId: string) => void;
  getReportsByRecipient: (userId: string) => Report[];
  getReportsByAuthor: (userId: string) => Report[];
  getPendingReportsCount: (userId: string) => number;
}

const AppContext = createContext<AppContextType | null>(null);

const initialUsers: AppUser[] = [
  {
    id: "u1",
    name: "Nguyễn Văn An",
    initials: "AN",
    color: "from-purple-500 to-indigo-600",
    role: "admin",
    department: "Ban Giám Đốc",
    email: "an.nguyen@workaday.vn",
    status: "working",
    position: "Giám đốc điều hành",
    phone: "0901 234 567",
  },
  {
    id: "u2",
    name: "Trần Thị Bích",
    initials: "TB",
    color: "from-pink-500 to-rose-600",
    role: "manager",
    department: "Phát triển sản phẩm",
    email: "bich.tran@workaday.vn",
    status: "working",
    currentTaskId: "t2",
    position: "Trưởng nhóm Frontend",
    phone: "0912 345 678",
  },
  {
    id: "u3",
    name: "Lê Văn Cường",
    initials: "LC",
    color: "from-teal-500 to-cyan-600",
    role: "manager",
    department: "Kỹ thuật",
    email: "cuong.le@workaday.vn",
    status: "in_meeting",
    position: "Trưởng nhóm Backend",
    phone: "0923 456 789",
  },
  {
    id: "u4",
    name: "Phạm Thị Dung",
    initials: "PD",
    color: "from-orange-500 to-amber-600",
    role: "employee",
    department: "Phát triển sản phẩm",
    email: "dung.pham@workaday.vn",
    status: "working",
    currentTaskId: "t4",
    position: "Frontend Developer",
    phone: "0934 567 890",
  },
  {
    id: "u5",
    name: "Hoàng Văn Em",
    initials: "HE",
    color: "from-green-500 to-emerald-600",
    role: "employee",
    department: "Kỹ thuật",
    email: "em.hoang@workaday.vn",
    status: "working",
    currentTaskId: "t5",
    position: "Backend Developer",
    phone: "0945 678 901",
  },
  {
    id: "u6",
    name: "Vũ Thị Phương",
    initials: "VP",
    color: "from-violet-500 to-purple-600",
    role: "employee",
    department: "Thiết kế",
    email: "phuong.vu@workaday.vn",
    status: "idle",
    position: "UI/UX Designer",
    phone: "0956 789 012",
  },
  {
    id: "u7",
    name: "Đặng Văn Giang",
    initials: "DG",
    color: "from-blue-500 to-sky-600",
    role: "employee",
    department: "QA",
    email: "giang.dang@workaday.vn",
    status: "working",
    currentTaskId: "t7",
    position: "QA Engineer",
    phone: "0967 890 123",
  },
  {
    id: "u8",
    name: "Ngô Thị Hương",
    initials: "NH",
    color: "from-red-500 to-orange-600",
    role: "employee",
    department: "DevOps",
    email: "huong.ngo@workaday.vn",
    status: "on_leave",
    position: "DevOps Engineer",
    phone: "0978 901 234",
  },
];

const initialProjects: Project[] = [
  {
    id: 1,
    name: "Website Redesign",
    description: "Thiết kế lại website công ty tăng UX và hiệu năng",
    color: "from-purple-500 to-pink-500",
    status: "active",
    managerId: "u2",
    memberIds: ["u2", "u4", "u6", "u7"],
    startDate: "2026-03-01",
    endDate: "2026-03-30",
    progress: 65,
    priority: "high",
  },
  {
    id: 2,
    name: "Mobile App v2",
    description: "Phát triển phiên bản mới ứng dụng di động",
    color: "from-teal-500 to-blue-500",
    status: "active",
    managerId: "u3",
    memberIds: ["u3", "u5", "u4", "u6"],
    startDate: "2026-03-05",
    endDate: "2026-04-15",
    progress: 40,
    priority: "high",
  },
  {
    id: 3,
    name: "DevOps Infrastructure",
    description: "Nâng cấp hạ tầng CI/CD và monitoring",
    color: "from-orange-500 to-red-500",
    status: "active",
    managerId: "u1",
    memberIds: ["u5", "u7", "u8"],
    startDate: "2026-03-08",
    endDate: "2026-03-25",
    progress: 30,
    priority: "medium",
  },
];

const initialTasks: Task[] = [
  {
    id: "t1",
    title: "Thiết kế UI trang chủ mới",
    description: "Tạo mockup và wireframe cho trang chủ theo brand guidelines mới",
    status: "done",
    priority: "high",
    assigneeId: "u6",
    reporterId: "u2",
    projectId: 1,
    startDate: "2026-03-01",
    dueDate: "2026-03-05",
    progress: 100,
    tags: ["design", "ui"],
    comments: 5,
    attachments: 3,
    estimatedHours: 16,
    loggedHours: 14,
    createdAt: "2026-03-01",
  },
  {
    id: "t2",
    title: "Implement trang chủ (React)",
    description: "Xây dựng trang chủ theo design đã được duyệt với React + Tailwind",
    status: "inprogress",
    priority: "high",
    assigneeId: "u2",
    reporterId: "u2",
    projectId: 1,
    startDate: "2026-03-05",
    dueDate: "2026-03-12",
    progress: 70,
    tags: ["frontend", "react"],
    comments: 8,
    attachments: 2,
    estimatedHours: 24,
    loggedHours: 17,
    createdAt: "2026-03-04",
  },
  {
    id: "t3",
    title: "SEO optimization & meta tags",
    description: "Tối ưu SEO cho toàn bộ website, thêm structured data",
    status: "todo",
    priority: "medium",
    assigneeId: "u4",
    reporterId: "u2",
    projectId: 1,
    startDate: "2026-03-13",
    dueDate: "2026-03-17",
    progress: 0,
    tags: ["seo", "marketing"],
    comments: 2,
    attachments: 0,
    estimatedHours: 8,
    loggedHours: 0,
    createdAt: "2026-03-05",
  },
  {
    id: "t4",
    title: "Responsive design mobile",
    description: "Đảm bảo website hiển thị tốt trên mọi màn hình",
    status: "review",
    priority: "high",
    assigneeId: "u4",
    reporterId: "u2",
    projectId: 1,
    startDate: "2026-03-08",
    dueDate: "2026-03-11",
    progress: 90,
    tags: ["frontend", "responsive"],
    comments: 4,
    attachments: 1,
    estimatedHours: 12,
    loggedHours: 11,
    createdAt: "2026-03-06",
  },
  {
    id: "t5",
    title: "API Authentication module",
    description: "Implement JWT authentication và refresh token cho mobile app",
    status: "inprogress",
    priority: "urgent",
    assigneeId: "u5",
    reporterId: "u3",
    projectId: 2,
    startDate: "2026-03-07",
    dueDate: "2026-03-12",
    progress: 60,
    tags: ["backend", "security"],
    comments: 6,
    attachments: 1,
    estimatedHours: 20,
    loggedHours: 12,
    createdAt: "2026-03-06",
  },
  {
    id: "t6",
    title: "Design hệ thống component",
    description: "Xây dựng design system cho mobile app với Figma",
    status: "done",
    priority: "high",
    assigneeId: "u6",
    reporterId: "u3",
    projectId: 2,
    startDate: "2026-03-05",
    dueDate: "2026-03-08",
    progress: 100,
    tags: ["design", "figma"],
    comments: 3,
    attachments: 5,
    estimatedHours: 16,
    loggedHours: 16,
    createdAt: "2026-03-04",
  },
  {
    id: "t7",
    title: "QA testing authentication flow",
    description: "Test toàn bộ luồng đăng nhập, đăng ký, quên mật khẩu",
    status: "inprogress",
    priority: "high",
    assigneeId: "u7",
    reporterId: "u3",
    projectId: 2,
    startDate: "2026-03-10",
    dueDate: "2026-03-13",
    progress: 45,
    tags: ["qa", "testing"],
    comments: 2,
    attachments: 0,
    estimatedHours: 10,
    loggedHours: 5,
    createdAt: "2026-03-09",
  },
  {
    id: "t8",
    title: "Push notification service",
    description: "Tích hợp Firebase Cloud Messaging cho push notifications",
    status: "todo",
    priority: "medium",
    assigneeId: "u5",
    reporterId: "u3",
    projectId: 2,
    startDate: "2026-03-14",
    dueDate: "2026-03-20",
    progress: 0,
    tags: ["backend", "firebase"],
    comments: 1,
    attachments: 0,
    estimatedHours: 12,
    loggedHours: 0,
    createdAt: "2026-03-07",
  },
  {
    id: "t9",
    title: "Setup GitLab CI/CD pipeline",
    description: "Cấu hình CI/CD với GitLab cho tự động build, test, deploy",
    status: "review",
    priority: "high",
    assigneeId: "u8",
    reporterId: "u1",
    projectId: 3,
    startDate: "2026-03-08",
    dueDate: "2026-03-11",
    progress: 85,
    tags: ["devops", "ci/cd"],
    comments: 7,
    attachments: 4,
    estimatedHours: 16,
    loggedHours: 14,
    createdAt: "2026-03-07",
  },
  {
    id: "t10",
    title: "Prometheus + Grafana monitoring",
    description: "Cài đặt hệ thống monitoring với Prometheus và Grafana dashboard",
    status: "todo",
    priority: "medium",
    assigneeId: "u5",
    reporterId: "u1",
    projectId: 3,
    startDate: "2026-03-12",
    dueDate: "2026-03-16",
    progress: 0,
    tags: ["devops", "monitoring"],
    comments: 2,
    attachments: 0,
    estimatedHours: 12,
    loggedHours: 0,
    createdAt: "2026-03-09",
  },
  {
    id: "t11",
    title: "Load testing với k6",
    description: "Kiểm tra hiệu năng hệ thống với load test scenarios",
    status: "todo",
    priority: "low",
    assigneeId: "u7",
    reporterId: "u1",
    projectId: 3,
    startDate: "2026-03-15",
    dueDate: "2026-03-18",
    progress: 0,
    tags: ["qa", "performance"],
    comments: 1,
    attachments: 0,
    estimatedHours: 8,
    loggedHours: 0,
    createdAt: "2026-03-09",
  },
  {
    id: "t12",
    title: "Code review & refactoring",
    description: "Review code chất lượng và refactor những phần cần cải thiện",
    status: "inprogress",
    priority: "medium",
    assigneeId: "u4",
    reporterId: "u2",
    projectId: 1,
    startDate: "2026-03-09",
    dueDate: "2026-03-14",
    progress: 35,
    tags: ["code-quality"],
    comments: 3,
    attachments: 0,
    estimatedHours: 10,
    loggedHours: 4,
    createdAt: "2026-03-08",
  },
];

const initialDocuments: Document[] = [
  {
    id: "d1",
    projectId: 1,
    name: "Tài liệu thiết kế UI-UX v2.pdf",
    type: "pdf",
    size: "3.2 MB",
    url: "https://storage.workaday.vn/docs/design-ui-ux-v2.pdf",
    uploadedBy: "u2",
    uploadedAt: "2026-03-02",
    description: "Tài liệu thiết kế chi tiết cho Website Redesign project",
  },
  {
    id: "d2",
    projectId: 1,
    name: "Brand Guidelines 2026.pdf",
    type: "pdf",
    size: "5.8 MB",
    url: "https://storage.workaday.vn/docs/brand-guidelines-2026.pdf",
    uploadedBy: "u2",
    uploadedAt: "2026-03-01",
    description: "Hướng dẫn sử dụng thương hiệu và màu sắc",
  },
  {
    id: "d3",
    projectId: 2,
    name: "API Documentation v2.docx",
    type: "doc",
    size: "1.2 MB",
    url: "https://storage.workaday.vn/docs/api-docs-v2.docx",
    uploadedBy: "u3",
    uploadedAt: "2026-03-06",
    description: "Tài liệu API đầy đủ cho Mobile App",
  },
  {
    id: "d4",
    projectId: 3,
    name: "Infrastructure Setup Guide.pdf",
    type: "pdf",
    size: "2.1 MB",
    url: "https://storage.workaday.vn/docs/infra-setup.pdf",
    uploadedBy: "u1",
    uploadedAt: "2026-03-08",
  },
];

const initialReports: Report[] = [
  {
    id: "r1",
    title: "Báo cáo tiến độ tuần 10 - Website Redesign",
    content: "Trong tuần này, team đã hoàn thành:\n\n✅ Design UI trang chủ (100%)\n✅ Implement trang chủ với React (70%)\n✅ Responsive design cho mobile (90%)\n\nVấn đề gặp phải:\n- Cần thêm thời gian để optimize performance\n- Đang chờ feedback từ client về màu sắc\n\nKế hoạch tuần sau:\n- Hoàn thiện trang chủ\n- Bắt đầu implement các trang con\n- Testing cross-browser",
    authorId: "u4",
    recipientId: "u2",
    projectId: 1,
    status: "pending",
    createdAt: "2026-03-08",
  },
  {
    id: "r2",
    title: "Báo cáo Authentication Module",
    content: "Backend team đã hoàn thành JWT authentication module với các tính năng:\n\n- Login/Logout với JWT\n- Refresh token mechanism\n- Password hashing với bcrypt\n- Rate limiting cho API\n\nModule đã được test kỹ lưỡng và sẵn sàng cho integration testing.\n\nNext steps: Tích hợp với frontend và testing end-to-end.",
    authorId: "u5",
    recipientId: "u3",
    projectId: 2,
    status: "approved",
    createdAt: "2026-03-07",
    reviewedAt: "2026-03-07",
    feedback: "Excellent work! Module rất solid. Hãy tiếp tục với notification service.",
  },
  {
    id: "r3",
    title: "QA Report - Mobile App Week 10",
    content: "Kết quả testing trong tuần:\n\nTotal test cases: 45\n✅ Passed: 38\n❌ Failed: 5\n⏳ Blocked: 2\n\nCác bugs quan trọng:\n- [HIGH] Login screen crash trên Android 11\n- [MEDIUM] UI không hiển thị đúng trên tablet\n- [LOW] Typo trong error messages\n\nĐề xuất: Cần thêm 2 ngày để fix critical bugs trước khi release.",
    authorId: "u7",
    recipientId: "u3",
    projectId: 2,
    status: "reviewed",
    createdAt: "2026-03-08",
    reviewedAt: "2026-03-08",
    feedback: "Cảm ơn báo cáo chi tiết. Hãy ưu tiên fix HIGH priority bugs trước.",
  },
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<AppUser>(initialUsers[0]);
  const [users, setUsers] = useState<AppUser[]>(initialUsers);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [documents, setDocuments] = useState<Document[]>(initialDocuments);
  const [reports, setReports] = useState<Report[]>(initialReports);

  const updateTaskStatus = (taskId: string, status: TaskStatus) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? { ...t, status, progress: status === "done" ? 100 : t.progress }
          : t
      )
    );
  };

  const updateTaskProgress = (taskId: string, progress: number) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, progress } : t))
    );
  };

  const assignTask = (taskId: string, assigneeId: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, assigneeId } : t))
    );
  };

  const createTask = (taskData: Omit<Task, "id" | "createdAt">) => {
    const newTask: Task = {
      ...taskData,
      id: `t${Date.now()}`,
      createdAt: new Date().toISOString().split("T")[0],
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const updateTask = (taskId: string, updates: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, ...updates } : t))
    );
  };

  const deleteTask = (taskId: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  };

  const updateUserStatus = (
    userId: string,
    status: UserStatus,
    currentTaskId?: string
  ) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId ? { ...u, status, currentTaskId } : u
      )
    );
  };

  const createProject = (projectData: Omit<Project, "id">) => {
    const newProject: Project = {
      ...projectData,
      id: Date.now(),
    };
    setProjects((prev) => [...prev, newProject]);
  };

  const canCreateProject =
    currentUser.role === "admin" || currentUser.role === "manager";

  const canManageProject = (projectId: number) => {
    if (currentUser.role === "admin") return true;
    const project = projects.find((p) => p.id === projectId);
    return project?.managerId === currentUser.id;
  };

  const getUserById = (id: string) => users.find((u) => u.id === id);

  const getTasksByProject = (projectId: number) =>
    tasks.filter((t) => t.projectId === projectId);

  const getTasksByAssignee = (userId: string) =>
    tasks.filter((t) => t.assigneeId === userId);

  const getUserWorkload = (userId: string) => {
    const userTasks = tasks.filter(
      (t) => t.assigneeId === userId && t.status !== "done"
    );
    const totalHours = userTasks.reduce((sum, t) => sum + t.estimatedHours, 0);
    return Math.min(100, Math.round((totalHours / 40) * 100));
  };

  // Documents
  const createDocument = (docData: Omit<Document, "id" | "uploadedAt">) => {
    const newDocument: Document = {
      ...docData,
      id: `d${Date.now()}`,
      uploadedAt: new Date().toISOString().split("T")[0],
    };
    setDocuments((prev) => [...prev, newDocument]);
  };

  const deleteDocument = (docId: string) => {
    setDocuments((prev) => prev.filter((d) => d.id !== docId));
  };

  const getDocumentsByProject = (projectId: number) =>
    documents.filter((d) => d.projectId === projectId);

  // Reports
  const createReport = (reportData: Omit<Report, "id" | "createdAt">) => {
    const newReport: Report = {
      ...reportData,
      id: `r${Date.now()}`,
      createdAt: new Date().toISOString().split("T")[0],
    };
    setReports((prev) => [...prev, newReport]);
  };

  const updateReport = (reportId: string, updates: Partial<Report>) => {
    setReports((prev) =>
      prev.map((r) => (r.id === reportId ? { ...r, ...updates } : r))
    );
  };

  const deleteReport = (reportId: string) => {
    setReports((prev) => prev.filter((r) => r.id !== reportId));
  };

  const getReportsByRecipient = (userId: string) =>
    reports.filter((r) => r.recipientId === userId);

  const getReportsByAuthor = (userId: string) =>
    reports.filter((r) => r.authorId === userId);

  const getPendingReportsCount = (userId: string) =>
    reports.filter((r) => r.recipientId === userId && r.status === "pending").length;

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        users,
        setUsers,
        projects,
        setProjects,
        tasks,
        setTasks,
        documents,
        setDocuments,
        reports,
        setReports,
        updateTaskStatus,
        updateTaskProgress,
        assignTask,
        createTask,
        updateTask,
        deleteTask,
        updateUserStatus,
        createProject,
        canCreateProject,
        canManageProject,
        getUserById,
        getTasksByProject,
        getTasksByAssignee,
        getUserWorkload,
        // Documents
        createDocument,
        deleteDocument,
        getDocumentsByProject,
        // Reports
        createReport,
        updateReport,
        deleteReport,
        getReportsByRecipient,
        getReportsByAuthor,
        getPendingReportsCount,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}