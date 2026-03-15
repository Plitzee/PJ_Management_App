import React, { useState } from "react";
import {
  CheckSquare,
  Clock,
  AlertCircle,
  CheckCircle2,
  Circle,
  Eye,
  Loader,
  X as XIcon,
  Filter,
  TrendingUp,
  Briefcase,
  Kanban,
  List as ListIcon,
  ChevronRight,
  Calendar,
  Tag,
  User,
  SlidersHorizontal,
  ArrowRight,
  Inbox,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router";
import { useApp, Task, TaskStatus } from "../context/AppContext";

const STATUS_CONFIG: Record<TaskStatus, {
  label: string; color: string; bg: string; border: string; dot: string;
  icon: React.ElementType; lightBg: string;
}> = {
  todo: { label: "Chưa làm", color: "text-muted-foreground", bg: "bg-muted", border: "border-border", dot: "bg-muted-foreground", icon: Circle, lightBg: "bg-muted/30" },
  inprogress: { label: "Đang làm", color: "text-info", bg: "bg-info/20", border: "border-info", dot: "bg-info", icon: Loader, lightBg: "bg-info/10" },
  review: { label: "Đang review", color: "text-purple", bg: "bg-purple/20", border: "border-purple", dot: "bg-purple", icon: Eye, lightBg: "bg-purple/10" },
  done: { label: "Hoàn thành", color: "text-success", bg: "bg-success/20", border: "border-success", dot: "bg-success", icon: CheckCircle2, lightBg: "bg-success/10" },
};

const PRIORITY_CONFIG = {
  low: { label: "Thấp", color: "text-muted-foreground", bg: "bg-muted", icon: "↓" },
  medium: { label: "Trung bình", color: "text-warning", bg: "bg-warning/20", icon: "→" },
  high: { label: "Cao", color: "text-destructive", bg: "bg-destructive/20", icon: "↑" },
  urgent: { label: "Khẩn cấp", color: "text-destructive", bg: "bg-destructive/30", icon: "🔥" },
};

const COLUMNS: TaskStatus[] = ["todo", "inprogress", "review", "done"];

// ─── Task Detail Drawer ────────────────────────────────────────────────────
function TaskDetailDrawer({ task, onClose }: { task: Task; onClose: () => void }) {
  const { getUserById, projects, updateTask, updateTaskStatus } = useApp();
  const [progress, setProgress] = useState(task.progress);
  const [isDragging, setIsDragging] = useState(false);
  const assignee = getUserById(task.assigneeId);
  const reporter = getUserById(task.reporterId);
  const project = projects.find(p => p.id === task.projectId);
  const isOverdue = new Date(task.dueDate) < new Date() && task.status !== "done";

  const handleSaveProgress = () => {
    updateTask(task.id, { progress });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-end"
      onClick={onClose}
    >
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
        className="h-full w-full max-w-lg bg-card border-l border-sharp border-border shadow-2xl overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className={`p-5 bg-gradient-to-r ${project?.color || "from-primary to-accent"} text-white sticky top-0 z-10 border-b border-sharp border-white/20`}>
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-2 text-white/70 text-xs">
              <Briefcase className="w-3.5 h-3.5" />
              <span>{project?.name || "Dự án"}</span>
            </div>
            <button onClick={onClose} className="p-1.5 bg-white/20 rounded-lg hover:bg-white/30 transition-colors border border-sharp border-white/20">
              <XIcon className="w-4 h-4" />
            </button>
          </div>
          <h2 className="font-bold text-lg sm:text-xl mb-3 leading-snug">{task.title}</h2>
          <div className="flex flex-wrap gap-2">
            <span className={`px-2.5 py-1 bg-white/20 rounded-full text-xs font-medium border border-sharp border-white/20`}>
              {STATUS_CONFIG[task.status].label}
            </span>
            <span className="px-2.5 py-1 bg-white/20 rounded-full text-xs font-medium border border-sharp border-white/20">
              {PRIORITY_CONFIG[task.priority].icon} {PRIORITY_CONFIG[task.priority].label}
            </span>
            {isOverdue && (
              <span className="px-2.5 py-1 bg-red-500/60 rounded-full text-xs font-medium flex items-center gap-1 border border-sharp border-red-400/30">
                <AlertCircle className="w-3 h-3" /> Quá hạn
              </span>
            )}
          </div>
        </div>

        <div className="p-5 space-y-6">
          {/* Update status */}
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              Cập nhật trạng thái
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {COLUMNS.map(s => {
                const cfg = STATUS_CONFIG[s];
                const Icon = cfg.icon;
                return (
                  <button
                    key={s}
                    onClick={() => updateTaskStatus(task.id, s)}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border border-sharp text-sm font-medium transition-all ${
                      task.status === s
                        ? `${cfg.bg} ${cfg.color} ${cfg.border} shadow-sm`
                        : "bg-secondary/10 text-muted-foreground border-border hover:border-primary/50"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {cfg.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Update progress */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Tiến độ</p>
              <span className="font-bold text-foreground text-lg tabular-nums font-mono">{progress}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              value={progress}
              onChange={e => setProgress(Number(e.target.value))}
              className="w-full h-2 bg-secondary rounded-full appearance-none cursor-pointer accent-primary"
              onMouseDown={() => setIsDragging(true)}
              onMouseUp={() => { setIsDragging(false); handleSaveProgress(); }}
              onTouchEnd={() => handleSaveProgress()}
            />
            <div className="mt-2 w-full bg-secondary rounded-full h-3 overflow-hidden border border-sharp border-border">
              <motion.div
                className={`h-full rounded-full bg-gradient-to-r ${project?.color || "from-primary to-accent"}`}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.2 }}
              />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground mt-1 font-mono">
              <span>0%</span>
              <span>50%</span>
              <span>100%</span>
            </div>
            {!isDragging && progress !== task.progress && (
              <motion.button
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={handleSaveProgress}
                className="mt-3 w-full py-2 gradient-primary text-white rounded-xl text-sm font-medium flex items-center justify-center gap-2 shadow-lg border border-sharp border-primary/30"
              >
                <CheckCircle2 className="w-4 h-4" /> Lưu tiến độ ({progress}%)
              </motion.button>
            )}
          </div>

          {/* Description */}
          {task.description && (
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Mô tả</p>
              <p className="text-sm text-foreground bg-secondary/20 rounded-xl p-3.5 leading-relaxed border border-sharp border-border">{task.description}</p>
            </div>
          )}

          {/* Info grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-secondary/20 rounded-xl p-3.5 border border-sharp border-border">
              <p className="text-xs text-muted-foreground mb-1.5">Người thực hiện</p>
              {assignee ? (
                <div className="flex items-center gap-2">
                  <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${assignee.color} flex items-center justify-center text-white text-xs font-bold`}>
                    {assignee.initials[0]}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{assignee.name}</p>
                    <p className="text-xs text-muted-foreground">{assignee.position}</p>
                  </div>
                </div>
              ) : <p className="text-sm text-muted-foreground">Chưa phân công</p>}
            </div>
            <div className={`rounded-xl p-3.5 border border-sharp ${isOverdue ? "bg-destructive/10 border-destructive/30" : "bg-secondary/20 border-border"}`}>
              <p className="text-xs text-muted-foreground mb-1.5">Deadline</p>
              <p className={`font-semibold text-sm font-mono ${isOverdue ? "text-destructive" : "text-foreground"}`}>
                {new Date(task.dueDate).toLocaleDateString("vi-VN")}
              </p>
              {isOverdue && <p className="text-xs text-destructive mt-0.5">Đã quá hạn</p>}
            </div>
            <div className="bg-secondary/20 rounded-xl p-3.5 border border-sharp border-border">
              <p className="text-xs text-muted-foreground mb-1.5">Ngày bắt đầu</p>
              <p className="font-semibold text-sm text-foreground font-mono">
                {new Date(task.startDate).toLocaleDateString("vi-VN")}
              </p>
            </div>
            <div className="bg-secondary/20 rounded-xl p-3.5 border border-sharp border-border">
              <p className="text-xs text-muted-foreground mb-1.5">Người báo cáo</p>
              {reporter ? (
                <p className="text-sm font-medium text-foreground">{reporter.name}</p>
              ) : <p className="text-sm text-muted-foreground">—</p>}
            </div>
            <div className="bg-secondary/20 rounded-xl p-3.5 border border-sharp border-border">
              <p className="text-xs text-muted-foreground mb-1.5">Ước tính</p>
              <p className="font-semibold text-sm text-foreground font-mono">{task.estimatedHours}h</p>
            </div>
            <div className="bg-secondary/20 rounded-xl p-3.5 border border-sharp border-border">
              <p className="text-xs text-muted-foreground mb-1.5">Đã thực hiện</p>
              <div>
                <p className="font-semibold text-sm text-foreground font-mono">{task.loggedHours}h</p>
                <div className="mt-1 bg-secondary rounded-full h-1.5 overflow-hidden border border-sharp border-border">
                  <div
                    className="h-full gradient-primary rounded-full"
                    style={{ width: `${Math.min(100, (task.loggedHours / task.estimatedHours) * 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Tags */}
          {task.tags.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Tags</p>
              <div className="flex flex-wrap gap-1.5">
                {task.tags.map(tag => (
                  <span key={tag} className="px-2.5 py-1 bg-primary/20 text-primary rounded-full text-xs font-medium border border-sharp border-primary/30">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Task Card ──────��──────────────────────────────────────────────────────
function TaskCard({ task, onClick }: { task: Task; onClick: () => void }) {
  const { projects } = useApp();
  const project = projects.find(p => p.id === task.projectId);
  const pc = PRIORITY_CONFIG[task.priority];
  const sc = STATUS_CONFIG[task.status];
  const isOverdue = new Date(task.dueDate) < new Date() && task.status !== "done";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -2 }}
      onClick={onClick}
      className="bg-card rounded-xl border border-sharp border-border p-4 shadow-sm hover:shadow-md hover:border-primary/50 transition-all cursor-pointer group"
    >
      {/* Project badge */}
      {project && (
        <div className="flex items-center gap-1.5 mb-2.5">
          <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${project.color}`} />
          <span className="text-xs text-muted-foreground truncate">{project.name}</span>
        </div>
      )}

      {/* Title */}
      <h4 className="font-semibold text-foreground text-sm mb-2 line-clamp-2 group-hover:text-primary transition-colors">
        {task.title}
      </h4>

      {/* Progress */}
      {task.status === "inprogress" && (
        <div className="mb-3">
          <div className="flex justify-between text-xs text-muted-foreground mb-1">
            <span>Tiến độ</span>
            <span className="font-medium text-foreground font-mono">{task.progress}%</span>
          </div>
          <div className="w-full bg-secondary/30 rounded-full h-1.5 overflow-hidden border border-sharp border-border">
            <div
              className="h-full rounded-full gradient-primary"
              style={{ width: `${task.progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium border border-sharp ${pc.bg} ${pc.color}`}>
            {pc.icon} {pc.label}
          </span>
        </div>
        <div className={`flex items-center gap-1 text-xs font-mono ${isOverdue ? "text-destructive" : "text-muted-foreground"}`}>
          <Clock className="w-3 h-3" />
          <span>{new Date(task.dueDate).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit" })}</span>
          {isOverdue && <AlertCircle className="w-3 h-3" />}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main TasksPage ────────────────────────────────────────────────────────
export function TasksPage() {
  const navigate = useNavigate();
  const { currentUser, tasks, projects, getTasksByAssignee } = useApp();
  const [viewMode, setViewMode] = useState<"kanban" | "list">("kanban");
  const [filterStatus, setFilterStatus] = useState<"all" | TaskStatus>("all");
  const [filterProject, setFilterProject] = useState<"all" | number>("all");
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  // Only show current user's tasks
  const myTasks = getTasksByAssignee(currentUser.id).filter(t => {
    const matchStatus = filterStatus === "all" || t.status === filterStatus;
    const matchProject = filterProject === "all" || t.projectId === filterProject;
    return matchStatus && matchProject;
  });

  const myProjects = projects.filter(p => p.memberIds.includes(currentUser.id));

  const stats = {
    total: myTasks.length,
    todo: myTasks.filter(t => t.status === "todo").length,
    inprogress: myTasks.filter(t => t.status === "inprogress").length,
    review: myTasks.filter(t => t.status === "review").length,
    done: myTasks.filter(t => t.status === "done").length,
    overdue: myTasks.filter(t => new Date(t.dueDate) < new Date() && t.status !== "done").length,
  };

  // For kanban, use unfiltered myTasks split by status
  const allMyTasks = getTasksByAssignee(currentUser.id).filter(t =>
    filterProject === "all" || t.projectId === filterProject
  );

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6 sm:mb-7">
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground flex items-center gap-2 sm:gap-3 mb-1.5">
          <div className="w-9 h-9 sm:w-10 sm:h-10 gradient-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 border border-sharp border-primary/30">
            <CheckSquare className="w-5 h-5 text-white" />
          </div>
          Công việc của tôi
        </h1>
        <p className="text-muted-foreground ml-0 sm:ml-[52px] text-sm sm:text-base">
          Theo dõi và cập nhật trạng thái công việc được giao cho bạn
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-2 sm:gap-3 mb-6 sm:mb-7">
        {[
          { label: "Tổng", value: stats.total, color: "from-gray-500 to-gray-600" },
          { label: "Chưa làm", value: stats.todo, color: "from-gray-400 to-gray-500" },
          { label: "Đang làm", value: stats.inprogress, color: "from-primary to-accent" },
          { label: "Review", value: stats.review, color: "from-purple-500 to-violet-600" },
          { label: "Hoàn thành", value: stats.done, color: "from-success to-emerald-600" },
          { label: "Quá hạn", value: stats.overdue, color: "from-destructive to-red-600" },
        ].map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className={`bg-card rounded-xl p-4 border border-sharp shadow-sm ${s.value > 0 && i === 5 ? "border-destructive/30" : "border-border"}`}
          >
            <p className="text-xl sm:text-2xl font-bold text-foreground font-mono">{s.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
            <div className={`h-0.5 mt-2 rounded-full bg-gradient-to-r ${s.color} opacity-80`} />
          </motion.div>
        ))}
      </div>

      {/* Controls */}
      <div className="flex items-center gap-2 sm:gap-3 mb-5 flex-wrap">
        {/* Project filter */}
        <select
          value={filterProject}
          onChange={e => setFilterProject(e.target.value === "all" ? "all" : Number(e.target.value))}
          className="px-3 py-2 border border-sharp border-border rounded-xl text-sm bg-input-background text-foreground focus:ring-2 focus:ring-primary outline-none w-full sm:w-auto"
        >
          <option value="all">Tất cả dự án</option>
          {myProjects.map(p => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>

        {/* Status filter (only for list view) */}
        {viewMode === "list" && (
          <div className="flex gap-1.5 flex-wrap">
            {(["all", ...COLUMNS] as const).map(s => (
              <button
                key={s}
                onClick={() => setFilterStatus(s as "all" | TaskStatus)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all border border-sharp ${
                  filterStatus === s
                    ? "gradient-primary text-white shadow-sm border-primary/30"
                    : "bg-secondary/10 text-muted-foreground hover:bg-secondary/20 border-border"
                }`}
              >
                {s === "all" ? "Tất cả" : STATUS_CONFIG[s].label}
              </button>
            ))}
          </div>
        )}

        {/* View toggle */}
        <div className="flex gap-1 bg-secondary/20 rounded-lg p-1 border border-sharp border-border sm:ml-auto">
          <button
            onClick={() => setViewMode("kanban")}
            className={`p-1.5 rounded-md transition-all flex items-center gap-1.5 px-2.5 text-xs font-medium ${viewMode === "kanban" ? "bg-card shadow-sm text-primary border border-sharp border-primary/30" : "text-muted-foreground hover:text-foreground"}`}
          >
            <Kanban className="w-4 h-4" />
            Kanban
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-1.5 rounded-md transition-all flex items-center gap-1.5 px-2.5 text-xs font-medium ${viewMode === "list" ? "bg-card shadow-sm text-primary border border-sharp border-primary/30" : "text-muted-foreground hover:text-foreground"}`}
          >
            <ListIcon className="w-4 h-4" />
            Danh sách
          </button>
        </div>
      </div>

      {/* No tasks */}
      {myTasks.length === 0 && viewMode === "list" && (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-20 h-20 bg-secondary/20 rounded-2xl flex items-center justify-center mb-5 border border-sharp border-border">
            <Inbox className="w-9 h-9 text-muted-foreground" />
          </div>
          <p className="text-foreground font-medium mb-1">Không có công việc nào</p>
          <p className="text-muted-foreground text-sm mb-6">
            {filterStatus !== "all" || filterProject !== "all"
              ? "Thử bỏ bộ lọc để xem tất cả"
              : "Bạn chưa được phân công công việc nào"}
          </p>
          {myProjects.length > 0 && (
            <div className="text-sm text-muted-foreground">
              Bạn đang tham gia{" "}
              <button
                onClick={() => navigate(`/dashboard/projects/${myProjects[0].id}`)}
                className="text-primary hover:text-accent hover:underline font-medium transition-colors"
              >
                {myProjects[0].name}
              </button>
            </div>
          )}
        </div>
      )}

      {/* ── KANBAN VIEW ── */}
      {viewMode === "kanban" && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {COLUMNS.map(col => {
            const colTasks = allMyTasks.filter(t => t.status === col);
            const cfg = STATUS_CONFIG[col];
            const Icon = cfg.icon;
            return (
              <div key={col} className="flex flex-col">
                {/* Column header */}
                <div className={`flex items-center gap-2 px-3 py-2.5 rounded-xl ${cfg.lightBg} mb-3 border border-sharp ${cfg.border}`}>
                  <Icon className={`w-4 h-4 ${cfg.color}`} />
                  <span className={`text-sm font-semibold ${cfg.color}`}>{cfg.label}</span>
                  <span className={`ml-auto text-xs font-bold px-2 py-0.5 rounded-full font-mono ${cfg.bg} ${cfg.color}`}>
                    {colTasks.length}
                  </span>
                </div>

                {/* Tasks */}
                <div className="space-y-2.5 min-h-[120px]">
                  <AnimatePresence>
                    {colTasks.length === 0 ? (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex flex-col items-center justify-center py-8 text-center border-2 border-dashed border-border rounded-xl bg-secondary/5"
                      >
                        <p className="text-xs text-muted-foreground">Không có task</p>
                      </motion.div>
                    ) : (
                      colTasks.map(task => (
                        <TaskCard key={task.id} task={task} onClick={() => setSelectedTask(task)} />
                      ))
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── LIST VIEW ── */}
      {viewMode === "list" && myTasks.length > 0 && (
        <div className="bg-card rounded-2xl border border-sharp border-border shadow-sm overflow-hidden">
          <div className="divide-y divide-border">
            {myTasks.map((task, i) => {
              const project = projects.find(p => p.id === task.projectId);
              const pc = PRIORITY_CONFIG[task.priority];
              const sc = STATUS_CONFIG[task.status];
              const isOverdue = new Date(task.dueDate) < new Date() && task.status !== "done";
              return (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  whileHover={{ backgroundColor: "rgba(59, 130, 246, 0.05)" }}
                  onClick={() => setSelectedTask(task)}
                  className="flex items-center gap-3 sm:gap-4 px-3 sm:px-5 py-3 sm:py-4 cursor-pointer transition-colors group"
                >
                  {/* Status dot */}
                  <div className={`w-3 h-3 rounded-full flex-shrink-0 ${sc.dot}`} />

                  {/* Project badge */}
                  {project && (
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${project.color}`} />
                      <span className="text-xs text-muted-foreground hidden md:block truncate max-w-[100px]">{project.name}</span>
                    </div>
                  )}

                  {/* Title & description */}
                  <div className="flex-1 min-w-0">
                    <p className={`font-medium text-foreground group-hover:text-primary transition-colors truncate ${task.status === "done" ? "line-through text-muted-foreground" : ""}`}>
                      {task.title}
                    </p>
                    {task.status === "inprogress" && (
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex-1 max-w-[120px] bg-secondary/30 rounded-full h-1.5 overflow-hidden border border-sharp border-border">
                          <div
                            className="h-full rounded-full gradient-primary"
                            style={{ width: `${task.progress}%` }}
                          />
                        </div>
                        <span className="text-xs text-muted-foreground font-mono">{task.progress}%</span>
                      </div>
                    )}
                  </div>

                  {/* Priority */}
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0 hidden sm:inline-flex border border-sharp ${pc.bg} ${pc.color}`}>
                    {pc.icon} {pc.label}
                  </span>

                  {/* Status badge */}
                  <span className={`text-xs px-2.5 py-1 rounded-full font-semibold flex-shrink-0 hidden md:inline-flex border border-sharp ${sc.bg} ${sc.color} ${sc.border}`}>
                    {sc.label}
                  </span>

                  {/* Due date */}
                  <div className={`flex items-center gap-1 text-xs flex-shrink-0 font-mono ${isOverdue ? "text-destructive" : "text-muted-foreground"}`}>
                    <Clock className="w-3.5 h-3.5" />
                    <span>{new Date(task.dueDate).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit" })}</span>
                    {isOverdue && <AlertCircle className="w-3.5 h-3.5" />}
                  </div>

                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0 hidden sm:block" />
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* Empty kanban message for all columns empty */}
      {viewMode === "kanban" && allMyTasks.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center col-span-4 mt-8">
          <div className="w-20 h-20 bg-secondary/20 rounded-2xl flex items-center justify-center mb-5 mx-auto border border-sharp border-border">
            <Inbox className="w-9 h-9 text-muted-foreground" />
          </div>
          <p className="text-foreground font-medium mb-1">Không có công việc nào</p>
          <p className="text-muted-foreground text-sm">Bạn chưa được phân công công việc nào</p>
        </div>
      )}

      {/* Task detail drawer */}
      <AnimatePresence>
        {selectedTask && (
          <TaskDetailDrawer
            task={selectedTask}
            onClose={() => setSelectedTask(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}