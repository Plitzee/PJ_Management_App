import React, { useState } from "react";
import {
  Users,
  Activity,
  Clock,
  Coffee,
  Video,
  Plane,
  WifiOff,
  MoreVertical,
  ChevronRight,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  UserCheck,
  Briefcase,
  RefreshCw,
  Filter,
  X as XIcon,
  Star,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
} from "recharts";
import {
  useApp,
  AppUser,
  UserStatus,
  Task,
  TaskStatus,
} from "../context/AppContext";

const statusConfig: Record<
  UserStatus,
  { label: string; color: string; bg: string; icon: React.ElementType; dot: string }
> = {
  working: {
    label: "Đang làm việc",
    color: "text-green-700",
    bg: "bg-green-100 border-green-200",
    icon: Activity,
    dot: "bg-green-500",
  },
  idle: {
    label: "Rảnh rỗi",
    color: "text-blue-700",
    bg: "bg-blue-100 border-blue-200",
    icon: Coffee,
    dot: "bg-blue-500",
  },
  in_meeting: {
    label: "Trong cuộc họp",
    color: "text-purple-700",
    bg: "bg-purple-100 border-purple-200",
    icon: Video,
    dot: "bg-purple-500",
  },
  on_leave: {
    label: "Nghỉ phép",
    color: "text-orange-700",
    bg: "bg-orange-100 border-orange-200",
    icon: Plane,
    dot: "bg-orange-500",
  },
  offline: {
    label: "Ngoại tuyến",
    color: "text-gray-600",
    bg: "bg-gray-100 border-gray-200",
    icon: WifiOff,
    dot: "bg-gray-400",
  },
};

const taskStatusConfig: Record<
  TaskStatus,
  { label: string; color: string }
> = {
  todo: { label: "Chưa làm", color: "bg-gray-100 text-gray-700" },
  inprogress: { label: "Đang làm", color: "bg-blue-100 text-blue-700" },
  review: { label: "Đang review", color: "bg-purple-100 text-purple-700" },
  done: { label: "Hoàn thành", color: "bg-green-100 text-green-700" },
};

const priorityColors: Record<string, string> = {
  low: "text-gray-500",
  medium: "text-yellow-600",
  high: "text-red-500",
  urgent: "text-red-700",
};

function WorkloadBar({ value, max = 100 }: { value: number; max?: number }) {
  const pct = Math.min(100, (value / max) * 100);
  const color =
    pct >= 90
      ? "from-red-500 to-rose-600"
      : pct >= 70
      ? "from-orange-400 to-amber-500"
      : "from-teal-500 to-blue-500";
  return (
    <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
      <motion.div
        className={`h-full rounded-full bg-gradient-to-r ${color}`}
        initial={{ width: 0 }}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      />
    </div>
  );
}

interface EmployeeCardProps {
  user: AppUser;
  tasks: Task[];
  workload: number;
  onChangeStatus: (user: AppUser) => void;
  onAssignTask: (user: AppUser) => void;
}

function EmployeeCard({
  user,
  tasks,
  workload,
  onChangeStatus,
  onAssignTask,
}: EmployeeCardProps) {
  const { getUserById } = useApp();
  const [showMenu, setShowMenu] = useState(false);
  const activeTasks = tasks.filter((t) => t.status !== "done");
  const doneTasks = tasks.filter((t) => t.status === "done");
  const currentTask = user.currentTaskId
    ? tasks.find((t) => t.id === user.currentTaskId)
    : activeTasks[0];
  const sc = statusConfig[user.status];
  const isOverloaded = workload >= 85;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2, boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}
      className="bg-white rounded-2xl border border-gray-200 p-5 relative overflow-hidden"
    >
      {/* Overload warning glow */}
      {isOverloaded && (
        <div className="absolute inset-0 bg-red-500/5 rounded-2xl pointer-events-none" />
      )}

      {/* Top row: avatar + name + menu */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div
              className={`w-12 h-12 rounded-xl bg-gradient-to-br ${user.color} flex items-center justify-center text-white font-bold shadow-lg`}
            >
              {user.initials}
            </div>
            <div
              className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${sc.dot}`}
            />
          </div>
          <div>
            <div className="flex items-center gap-1">
              <p className="font-semibold text-gray-900">{user.name}</p>
              {user.role !== "employee" && (
                <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
              )}
            </div>
            <p className="text-xs text-gray-500">{user.position}</p>
          </div>
        </div>
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <MoreVertical className="w-4 h-4 text-gray-400" />
          </button>
          <AnimatePresence>
            {showMenu && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: -5 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -5 }}
                className="absolute right-0 top-8 bg-white rounded-xl shadow-xl border border-gray-200 py-1 z-30 min-w-[150px]"
              >
                <button
                  onClick={() => {
                    onChangeStatus(user);
                    setShowMenu(false);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-50 text-sm text-gray-700"
                >
                  <RefreshCw className="w-4 h-4" />
                  Đổi trạng thái
                </button>
                <button
                  onClick={() => {
                    onAssignTask(user);
                    setShowMenu(false);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-50 text-sm text-gray-700"
                >
                  <Briefcase className="w-4 h-4" />
                  Phân công việc
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Status badge */}
      <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${sc.bg} ${sc.color} mb-4`}>
        <sc.icon className="w-3 h-3" />
        {sc.label}
      </div>

      {/* Current task */}
      {currentTask ? (
        <div className="bg-gray-50 rounded-xl p-3 mb-4">
          <p className="text-xs text-gray-500 mb-1">Công việc hiện tại</p>
          <p className="text-sm font-medium text-gray-800 line-clamp-1">
            {currentTask.title}
          </p>
          <div className="flex items-center gap-2 mt-2">
            <div className="flex-1">
              <WorkloadBar value={currentTask.progress} />
            </div>
            <span className="text-xs text-gray-500">{currentTask.progress}%</span>
          </div>
        </div>
      ) : (
        <div className="bg-gray-50 rounded-xl p-3 mb-4 text-center">
          <p className="text-xs text-gray-400">Không có công việc hiện tại</p>
        </div>
      )}

      {/* Workload */}
      <div className="mb-3">
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-xs text-gray-500">Khối lượng công việc</span>
          <div className="flex items-center gap-1">
            {isOverloaded && (
              <AlertTriangle className="w-3 h-3 text-red-500" />
            )}
            <span
              className={`text-xs font-semibold ${
                isOverloaded ? "text-red-600" : "text-gray-700"
              }`}
            >
              {workload}%
            </span>
          </div>
        </div>
        <WorkloadBar value={workload} />
      </div>

      {/* Stats row */}
      <div className="flex items-center justify-between text-xs text-gray-500 pt-3 border-t border-gray-100">
        <div className="flex items-center gap-1">
          <Briefcase className="w-3 h-3" />
          <span>{activeTasks.length} đang làm</span>
        </div>
        <div className="flex items-center gap-1">
          <CheckCircle className="w-3 h-3 text-green-500" />
          <span>{doneTasks.length} hoàn thành</span>
        </div>
        <div className="text-gray-400">{user.department}</div>
      </div>
    </motion.div>
  );
}

interface ChangeStatusModalProps {
  user: AppUser;
  onClose: () => void;
}

function ChangeStatusModal({ user, onClose }: ChangeStatusModalProps) {
  const { updateUserStatus } = useApp();
  const statuses = Object.entries(statusConfig) as [UserStatus, typeof statusConfig[UserStatus]][];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-white rounded-2xl shadow-2xl p-5 sm:p-6 w-full max-w-sm"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-bold text-gray-900">Đổi trạng thái</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg">
            <XIcon className="w-4 h-4 text-gray-500" />
          </button>
        </div>
        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl mb-4">
          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${user.color} flex items-center justify-center text-white font-bold`}>
            {user.initials}
          </div>
          <div>
            <p className="font-medium text-gray-900">{user.name}</p>
            <p className="text-xs text-gray-500">{user.position}</p>
          </div>
        </div>
        <div className="space-y-2">
          {statuses.map(([status, cfg]) => (
            <button
              key={status}
              onClick={() => {
                updateUserStatus(user.id, status);
                onClose();
              }}
              className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${
                user.status === status
                  ? `${cfg.bg} border-current ${cfg.color}`
                  : "border-gray-200 hover:border-gray-300 text-gray-700"
              }`}
            >
              <div className={`w-3 h-3 rounded-full ${cfg.dot}`} />
              <cfg.icon className="w-4 h-4" />
              <span className="font-medium">{cfg.label}</span>
              {user.status === status && (
                <CheckCircle className="w-4 h-4 ml-auto text-current" />
              )}
            </button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

interface AssignTaskModalProps {
  user: AppUser;
  onClose: () => void;
}

function AssignTaskModal({ user, onClose }: AssignTaskModalProps) {
  const { tasks, projects, assignTask, updateUserStatus, getUserById } = useApp();
  const [selectedProjectId, setSelectedProjectId] = useState<number | "all">("all");
  const availableTasks = tasks.filter(
    (t) =>
      t.status !== "done" &&
      t.assigneeId !== user.id &&
      (selectedProjectId === "all" || t.projectId === selectedProjectId)
  );

  const handleAssign = (task: Task) => {
    assignTask(task.id, user.id);
    updateUserStatus(user.id, "working", task.id);
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-white rounded-2xl shadow-2xl p-5 sm:p-6 w-full max-w-lg max-h-[80vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-bold text-gray-900">Phân công việc</h3>
            <p className="text-sm text-gray-500">Giao task cho {user.name}</p>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg">
            <XIcon className="w-4 h-4 text-gray-500" />
          </button>
        </div>

        {/* Project filter */}
        <div className="flex gap-2 overflow-x-auto mb-4">
          <button
            onClick={() => setSelectedProjectId("all")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
              selectedProjectId === "all"
                ? "bg-teal-100 text-teal-700"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Tất cả dự án
          </button>
          {projects.map((p) => (
            <button
              key={p.id}
              onClick={() => setSelectedProjectId(p.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all flex items-center gap-1.5 ${
                selectedProjectId === p.id
                  ? "bg-teal-100 text-teal-700"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${p.color}`} />
              {p.name}
            </button>
          ))}
        </div>

        {/* Tasks list */}
        <div className="flex-1 overflow-y-auto space-y-2">
          {availableTasks.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <Briefcase className="w-10 h-10 mx-auto mb-2 opacity-40" />
              <p className="text-sm">Không có task nào phù hợp</p>
            </div>
          ) : (
            availableTasks.map((task) => {
              const project = projects.find((p) => p.id === task.projectId);
              const currentAssignee = getUserById(task.assigneeId);
              return (
                <motion.button
                  key={task.id}
                  whileHover={{ x: 4 }}
                  onClick={() => handleAssign(task)}
                  className="w-full text-left p-3 rounded-xl border border-gray-200 hover:border-teal-300 hover:bg-teal-50/30 transition-all group"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        {project && (
                          <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${project.color} flex-shrink-0`} />
                        )}
                        <span className="text-xs text-gray-500">{project?.name}</span>
                      </div>
                      <p className="font-medium text-gray-900 text-sm line-clamp-1">{task.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`text-xs px-2 py-0.5 rounded-full ${taskStatusConfig[task.status].color}`}>
                          {taskStatusConfig[task.status].label}
                        </span>
                        {currentAssignee && (
                          <span className="text-xs text-gray-400">
                            Hiện: {currentAssignee.name}
                          </span>
                        )}
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-teal-500 flex-shrink-0 mt-1 transition-colors" />
                  </div>
                </motion.button>
              );
            })
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function WorkloadPage() {
  const { users, tasks, projects, getUserWorkload, getTasksByAssignee, updateUserStatus } =
    useApp();
  const [changeStatusFor, setChangeStatusFor] = useState<AppUser | null>(null);
  const [assignTaskFor, setAssignTaskFor] = useState<AppUser | null>(null);
  const [filterStatus, setFilterStatus] = useState<UserStatus | "all">("all");
  const [filterDept, setFilterDept] = useState<string>("all");

  const departments = Array.from(new Set(users.map((u) => u.department)));

  const filteredUsers = users.filter((u) => {
    if (filterStatus !== "all" && u.status !== filterStatus) return false;
    if (filterDept !== "all" && u.department !== filterDept) return false;
    return true;
  });

  // Stats
  const stats = {
    total: users.length,
    working: users.filter((u) => u.status === "working").length,
    idle: users.filter((u) => u.status === "idle").length,
    inMeeting: users.filter((u) => u.status === "in_meeting").length,
    onLeave: users.filter((u) => u.status === "on_leave").length,
    offline: users.filter((u) => u.status === "offline").length,
  };

  // Chart data: workload per person
  const workloadChartData = users.map((u) => ({
    name: u.initials,
    fullName: u.name,
    workload: getUserWorkload(u.id),
    todo: getTasksByAssignee(u.id).filter((t) => t.status === "todo").length,
    inprogress: getTasksByAssignee(u.id).filter((t) => t.status === "inprogress").length,
    review: getTasksByAssignee(u.id).filter((t) => t.status === "review").length,
    done: getTasksByAssignee(u.id).filter((t) => t.status === "done").length,
  }));

  // Status distribution pie chart
  const statusPieData = [
    { name: "Đang làm", value: stats.working, color: "#10b981" },
    { name: "Rảnh", value: stats.idle, color: "#3b82f6" },
    { name: "Họp", value: stats.inMeeting, color: "#8b5cf6" },
    { name: "Nghỉ phép", value: stats.onLeave, color: "#f97316" },
    { name: "Offline", value: stats.offline, color: "#9ca3af" },
  ].filter((d) => d.value > 0);

  // Project task distribution
  const projectTaskData = projects.map((p) => {
    const projectTasks = tasks.filter((t) => t.projectId === p.id);
    return {
      name: p.name.length > 12 ? p.name.substring(0, 12) + "..." : p.name,
      todo: projectTasks.filter((t) => t.status === "todo").length,
      inprogress: projectTasks.filter((t) => t.status === "inprogress").length,
      review: projectTasks.filter((t) => t.status === "review").length,
      done: projectTasks.filter((t) => t.status === "done").length,
    };
  });

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-3 sm:gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1 flex items-center gap-2 sm:gap-3">
            <div className="p-2 bg-gradient-to-br from-teal-500 to-blue-600 rounded-xl">
              <Users className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
            </div>
            Quản lý nhân lực
          </h1>
          <p className="text-gray-500 ml-0 sm:ml-14 text-sm sm:text-base">Theo dõi trạng thái và khối lượng công việc của nhân viên</p>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3">
        {[
          { label: "Tổng nhân viên", value: stats.total, icon: Users, color: "from-gray-500 to-slate-600", bg: "bg-gray-50" },
          { label: "Đang làm việc", value: stats.working, icon: Activity, color: "from-green-500 to-emerald-600", bg: "bg-green-50" },
          { label: "Rảnh rỗi", value: stats.idle, icon: Coffee, color: "from-blue-500 to-sky-600", bg: "bg-blue-50" },
          { label: "Trong họp", value: stats.inMeeting, icon: Video, color: "from-purple-500 to-violet-600", bg: "bg-purple-50" },
          { label: "Nghỉ phép", value: stats.onLeave, icon: Plane, color: "from-orange-500 to-amber-600", bg: "bg-orange-50" },
          { label: "Ngoại tuyến", value: stats.offline, icon: WifiOff, color: "from-gray-400 to-slate-500", bg: "bg-gray-50" },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            whileHover={{ scale: 1.03 }}
            className={`${stat.bg} rounded-2xl p-3 sm:p-4 border border-gray-200`}
          >
            <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center mb-2`}>
              <stat.icon className="w-4 h-4 text-white" />
            </div>
            <p className="text-xl sm:text-2xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-xs text-gray-500">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
        {/* Workload Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-teal-600" />
              <h3 className="font-bold text-gray-900">Khối lượng & nhiệm vụ theo người</h3>
            </div>
            <div className="hidden md:flex items-center gap-3 text-xs text-gray-500">
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-gray-300 inline-block"/> Todo</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-blue-400 inline-block"/> Đang làm</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-purple-400 inline-block"/> Review</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-green-400 inline-block"/> Done</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={workloadChartData} barGap={2}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#6b7280" }} />
              <YAxis tick={{ fontSize: 11, fill: "#6b7280" }} />
              <Tooltip
                contentStyle={{ borderRadius: 12, border: "1px solid #e5e7eb", fontSize: 12 }}
                formatter={(value, name) => {
                  const labels: Record<string, string> = {
                    todo: "Chưa làm",
                    inprogress: "Đang làm",
                    review: "Review",
                    done: "Hoàn thành",
                  };
                  return [value, labels[name as string] || name];
                }}
                labelFormatter={(label) => {
                  const person = workloadChartData.find((d) => d.name === label);
                  return person ? person.fullName : label;
                }}
              />
              <Bar dataKey="todo" stackId="a" fill="#d1d5db" radius={[0, 0, 0, 0]} />
              <Bar dataKey="inprogress" stackId="a" fill="#60a5fa" />
              <Bar dataKey="review" stackId="a" fill="#a78bfa" />
              <Bar dataKey="done" stackId="a" fill="#34d399" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Status Pie + Project Chart */}
        <div className="space-y-4">
          {/* Status Pie */}
          <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-3 text-sm flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-teal-600" />
              Phân bố trạng thái
            </h3>
            <div className="flex items-center gap-3">
              <PieChart width={90} height={90}>
                <Pie data={statusPieData} cx={40} cy={40} innerRadius={25} outerRadius={40} dataKey="value" paddingAngle={3}>
                  {statusPieData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
              <div className="flex-1 space-y-1.5">
                {statusPieData.map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-gray-600">{item.name}</span>
                    </div>
                    <span className="font-semibold text-gray-800">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Project Tasks */}
          <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-3 text-sm flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-blue-600" />
              Task theo dự án
            </h3>
            <div className="space-y-3">
              {projects.map((p) => {
                const projectTasks = tasks.filter((t) => t.projectId === p.id);
                const done = projectTasks.filter((t) => t.status === "done").length;
                const total = projectTasks.length;
                const pct = total > 0 ? Math.round((done / total) * 100) : 0;
                return (
                  <div key={p.id}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <div className="flex items-center gap-1.5">
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${p.color}`} />
                        <span className="text-gray-700 font-medium">{p.name}</span>
                      </div>
                      <span className="text-gray-500">{done}/{total}</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full bg-gradient-to-r ${p.color}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Filter className="w-4 h-4" />
            <span>Lọc:</span>
          </div>
          {/* Status filter */}
          <div className="flex gap-2 overflow-x-auto">
            <button
              onClick={() => setFilterStatus("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                filterStatus === "all"
                  ? "bg-teal-100 text-teal-700"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Tất cả trạng thái
            </button>
            {(Object.entries(statusConfig) as [UserStatus, typeof statusConfig[UserStatus]][]).map(
              ([status, cfg]) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all flex items-center gap-1.5 ${
                    filterStatus === status
                      ? `${cfg.bg} ${cfg.color} border border-current`
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  <div className={`w-2 h-2 rounded-full ${cfg.dot}`} />
                  {cfg.label}
                </button>
              )
            )}
          </div>
          <div className="w-px h-5 bg-gray-200" />
          {/* Dept filter */}
          <div className="flex gap-2 overflow-x-auto">
            <button
              onClick={() => setFilterDept("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                filterDept === "all"
                  ? "bg-blue-100 text-blue-700"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Tất cả bộ phận
            </button>
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setFilterDept(dept)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                  filterDept === dept
                    ? "bg-blue-100 text-blue-700"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Employee Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        <AnimatePresence>
          {filteredUsers.map((user) => (
            <EmployeeCard
              key={user.id}
              user={user}
              tasks={getTasksByAssignee(user.id)}
              workload={getUserWorkload(user.id)}
              onChangeStatus={(u) => setChangeStatusFor(u)}
              onAssignTask={(u) => setAssignTaskFor(u)}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {changeStatusFor && (
          <ChangeStatusModal
            user={changeStatusFor}
            onClose={() => setChangeStatusFor(null)}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {assignTaskFor && (
          <AssignTaskModal
            user={assignTaskFor}
            onClose={() => setAssignTaskFor(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}