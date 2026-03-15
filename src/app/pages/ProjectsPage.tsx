import React, { useState } from "react";
import {
  Briefcase,
  Plus,
  Users,
  Calendar,
  ChevronRight,
  X,
  AlertCircle,
  CheckCircle2,
  Clock,
  Target,
  Grid3x3,
  List as ListIcon,
  Search,
  Inbox,
  Star,
  TrendingUp,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router";
import { useApp, ProjectStatus } from "../context/AppContext";

const COLOR_OPTIONS = [
  "from-teal-500 to-blue-500",
  "from-purple-500 to-pink-500",
  "from-orange-500 to-red-500",
  "from-green-500 to-teal-500",
  "from-blue-500 to-indigo-600",
  "from-pink-500 to-rose-500",
  "from-amber-500 to-orange-500",
  "from-violet-500 to-purple-600",
  "from-cyan-500 to-blue-400",
  "from-emerald-500 to-green-600",
];

const STATUS_CONFIG = {
  planning: { label: "Lên kế hoạch", color: "bg-muted/80 text-muted-foreground", dot: "bg-muted-foreground", border: "border-border" },
  active: { label: "Đang thực hiện", color: "bg-info/20 text-info", dot: "bg-info", border: "border-info" },
  on_hold: { label: "Tạm dừng", color: "bg-warning/20 text-warning", dot: "bg-warning", border: "border-warning" },
  completed: { label: "Hoàn thành", color: "bg-success/20 text-success", dot: "bg-success", border: "border-success" },
};

function CreateProjectModal({ onClose }: { onClose: () => void }) {
  const { users, createProject, currentUser } = useApp();
  const [form, setForm] = useState({
    name: "",
    description: "",
    color: "from-teal-500 to-blue-500",
    status: "planning" as ProjectStatus,
    managerId: currentUser.id,
    memberIds: [currentUser.id] as string[],
    startDate: new Date().toISOString().split("T")[0],
    endDate: "",
    priority: "medium" as "low" | "medium" | "high",
  });
  const [error, setError] = useState("");
  const [step, setStep] = useState<1 | 2>(1);

  const handleSubmit = () => {
    if (!form.name.trim()) { setError("Vui lòng nhập tên dự án"); return; }
    if (!form.endDate) { setError("Vui lòng chọn deadline"); return; }
    if (form.memberIds.length === 0) { setError("Vui lòng chọn ít nhất một thành viên"); return; }
    createProject({
      name: form.name,
      description: form.description,
      color: form.color,
      status: form.status,
      managerId: form.managerId,
      memberIds: form.memberIds,
      startDate: form.startDate,
      endDate: form.endDate,
      progress: 0,
      priority: form.priority,
    });
    onClose();
  };

  const toggleMember = (uid: string) => {
    setForm(prev => ({
      ...prev,
      memberIds: prev.memberIds.includes(uid)
        ? prev.memberIds.filter(id => id !== uid)
        : [...prev.memberIds, uid],
    }));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, y: 24 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 24 }}
        className="bg-card rounded-3xl shadow-playful-xl border-bold w-full max-w-2xl max-h-[92vh] flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b-2 border-dashed border-border">
          <div className="flex items-center gap-3">
            <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${form.color} flex items-center justify-center shadow-playful-sm border-bold`}>
              <Briefcase className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-black text-foreground text-xl">Tạo dự án mới ✨</h2>
              <p className="text-xs text-muted-foreground font-bold">Bước {step} / 2</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-muted rounded-xl transition-colors border-2 border-transparent hover:border-border">
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {/* Steps indicator */}
        <div className="flex items-center gap-2 px-6 pt-4">
          <div className={`flex-1 h-2 rounded-full transition-all border-2 border-border ${step >= 1 ? "gradient-coral" : "bg-muted"}`} />
          <div className={`flex-1 h-2 rounded-full transition-all border-2 border-border ${step >= 2 ? "gradient-coral" : "bg-muted"}`} />
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {error && (
            <div className="flex items-center gap-2 p-3 bg-destructive/10 border-bold border-destructive rounded-2xl text-destructive text-sm font-bold">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              {error}
            </div>
          )}

          {step === 1 ? (
            <>
              {/* Project name */}
              <div>
                <label className="block text-sm font-black text-foreground mb-2">
                  Tên dự án <span className="text-destructive">*</span>
                </label>
                <input
                  autoFocus
                  type="text"
                  value={form.name}
                  onChange={e => { setForm({ ...form, name: e.target.value }); setError(""); }}
                  placeholder="VD: Website Redesign 2026..."
                  className="w-full px-4 py-3 border-bold rounded-2xl focus:ring-2 focus:ring-primary outline-none transition-all text-foreground bg-input-background font-bold shadow-playful-sm"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-black text-foreground mb-2">Mô tả</label>
                <textarea
                  value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })}
                  rows={3}
                  placeholder="Mô tả ngắn về mục tiêu dự án..."
                  className="w-full px-4 py-3 border-bold rounded-2xl focus:ring-2 focus:ring-primary outline-none transition-all resize-none text-foreground bg-input-background font-medium shadow-playful-sm"
                />
              </div>

              {/* Color */}
              <div>
                <label className="block text-sm font-black text-foreground mb-2">Màu dự án 🎨</label>
                <div className="flex gap-2 flex-wrap">
                  {COLOR_OPTIONS.map(c => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setForm({ ...form, color: c })}
                      className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${c} transition-all border-bold ${form.color === c ? "ring-4 ring-primary ring-offset-2 scale-110 shadow-playful" : "hover:scale-105 opacity-70 hover:opacity-100"}`}
                    />
                  ))}
                </div>
              </div>

              {/* Priority + Status */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-black text-foreground mb-2">Độ ưu tiên</label>
                  <select
                    value={form.priority}
                    onChange={e => setForm({ ...form, priority: e.target.value as "low" | "medium" | "high" })}
                    className="w-full px-4 py-3 border-bold rounded-2xl focus:ring-2 focus:ring-primary outline-none bg-input-background text-foreground font-bold shadow-playful-sm"
                  >
                    <option value="low">↓ Thấp</option>
                    <option value="medium">→ Trung bình</option>
                    <option value="high">↑ Cao</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-black text-foreground mb-2">Trạng thái ban đầu</label>
                  <select
                    value={form.status}
                    onChange={e => setForm({ ...form, status: e.target.value as ProjectStatus })}
                    className="w-full px-4 py-3 border-bold rounded-2xl focus:ring-2 focus:ring-primary outline-none bg-input-background text-foreground font-bold shadow-playful-sm"
                  >
                    <option value="planning">📋 Lên kế hoạch</option>
                    <option value="active">🟢 Đang thực hiện</option>
                    <option value="on_hold">⏸ Tạm dừng</option>
                    <option value="completed">✅ Hoàn thành</option>
                  </select>
                </div>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-black text-foreground mb-2">Ngày bắt đầu</label>
                  <input
                    type="date"
                    value={form.startDate}
                    onChange={e => setForm({ ...form, startDate: e.target.value })}
                    className="w-full px-4 py-3 border-bold rounded-2xl focus:ring-2 focus:ring-primary outline-none text-foreground bg-input-background font-mono font-bold shadow-playful-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-black text-foreground mb-2">
                    Deadline <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="date"
                    value={form.endDate}
                    onChange={e => { setForm({ ...form, endDate: e.target.value }); setError(""); }}
                    className="w-full px-4 py-3 border-bold rounded-2xl focus:ring-2 focus:ring-primary outline-none text-foreground bg-input-background font-mono font-bold shadow-playful-sm"
                  />
                </div>
              </div>

              {/* Manager (admin only) */}
              {currentUser.role === "admin" && (
                <div>
                  <label className="block text-sm font-black text-foreground mb-2">Trưởng dự án</label>
                  <select
                    value={form.managerId}
                    onChange={e => setForm({ ...form, managerId: e.target.value })}
                    className="w-full px-4 py-3 border-bold rounded-2xl focus:ring-2 focus:ring-primary outline-none bg-input-background text-foreground font-bold shadow-playful-sm"
                  >
                    {users.filter(u => u.role === "admin" || u.role === "manager").map(u => (
                      <option key={u.id} value={u.id}>{u.name} — {u.position}</option>
                    ))}
                  </select>
                </div>
              )}
            </>
          ) : (
            /* Step 2: Members */
            <div>
              <div className="mb-4">
                <h3 className="font-black text-foreground mb-1 flex items-center gap-2">
                  Phân công thành viên 👥
                </h3>
                <p className="text-sm text-muted-foreground font-bold">Chọn những người tham gia dự án này</p>
              </div>

              <div className="grid grid-cols-1 gap-2">
                {users.map(u => {
                  const selected = form.memberIds.includes(u.id);
                  return (
                    <motion.button
                      key={u.id}
                      whileHover={{ x: 2 }}
                      type="button"
                      onClick={() => toggleMember(u.id)}
                      className={`flex items-center gap-3 p-3 rounded-2xl border-bold transition-all text-left shadow-playful-sm ${
                        selected ? "border-primary bg-primary/10" : "border-border hover:border-primary/50 bg-card"
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${u.color} flex items-center justify-center text-white text-sm font-black flex-shrink-0 shadow-playful-sm border-2 border-white`}>
                        {u.initials}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-foreground">{u.name}</p>
                        <p className="text-xs text-muted-foreground font-bold">{u.position} · {u.department}</p>
                      </div>
                      <div className={`w-6 h-6 rounded-full border-bold flex items-center justify-center flex-shrink-0 transition-all ${
                        selected ? "border-primary bg-primary" : "border-border"
                      }`}>
                        {selected && <CheckCircle2 className="w-4 h-4 text-white" />}
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              <div className="mt-3 p-3 gradient-teal rounded-2xl border-bold shadow-playful-sm">
                <p className="text-sm text-white font-black">
                  ✨ <strong>{form.memberIds.length}</strong> thành viên được chọn
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-between gap-3 px-6 py-4 border-t-2 border-dashed border-border">
          <button
            onClick={() => step === 1 ? onClose() : setStep(1)}
            className="px-5 py-2.5 rounded-2xl border-bold text-foreground hover:bg-muted font-bold transition-colors shadow-playful-sm"
          >
            {step === 1 ? "Huỷ" : "← Quay lại"}
          </button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              if (step === 1) {
                if (!form.name.trim()) { setError("Vui lòng nhập tên dự án"); return; }
                if (!form.endDate) { setError("Vui lòng chọn deadline"); return; }
                setError("");
                setStep(2);
              } else {
                handleSubmit();
              }
            }}
            className="px-6 py-2.5 rounded-2xl gradient-coral text-white font-black shadow-playful-lg border-bold hover:scale-105 transition-all flex items-center gap-2"
          >
            {step === 1 ? (
              <>Tiếp theo →</>
            ) : (
              <><Plus className="w-4 h-4" /> Tạo dự án</>
            )}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ProjectsPage() {
  const navigate = useNavigate();
  const { projects, getUserById, getTasksByProject, canCreateProject } = useApp();
  const [viewMode, setViewMode] = useState<"card" | "list">("card");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState<"all" | ProjectStatus>("all");
  const [search, setSearch] = useState("");

  const filteredProjects = projects.filter(p => {
    const matchStatus = filterStatus === "all" || p.status === filterStatus;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const stats = {
    total: projects.length,
    active: projects.filter(p => p.status === "active").length,
    completed: projects.filter(p => p.status === "completed").length,
    planning: projects.filter(p => p.status === "planning").length,
    on_hold: projects.filter(p => p.status === "on_hold").length,
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between mb-6 sm:mb-8 flex-wrap gap-3 sm:gap-4">
        <div className="relative">
          <div className="absolute -top-2 -left-2 text-2xl">📁</div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-foreground flex items-center gap-2 sm:gap-3 mb-1.5">
            <div className="w-10 h-10 sm:w-12 sm:h-12 gradient-coral rounded-3xl flex items-center justify-center shadow-playful-lg border-bold wobble">
              <Briefcase className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            Quản lý dự án
          </h1>
          <p className="text-muted-foreground ml-0 sm:ml-[60px] font-bold text-sm sm:text-base">
            Tất cả dự án của công ty — nhấn vào dự án để xem chi tiết
          </p>
        </div>
        {canCreateProject && (
          <motion.button
            whileHover={{ scale: 1.05, rotate: 2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 gradient-coral text-white rounded-2xl font-black shadow-playful-lg border-bold text-sm sm:text-base"
          >
            <Plus className="w-5 h-5" />
            Tạo dự án mới
          </motion.button>
        )}
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 sm:gap-4 mb-6 sm:mb-7">
        {[
          { label: "Tổng dự án", value: stats.total, icon: Briefcase, gradient: "gradient-blue", emoji: "📊" },
          { label: "Đang thực hiện", value: stats.active, icon: Target, gradient: "gradient-teal", emoji: "🎯" },
          { label: "Lên kế hoạch", value: stats.planning, icon: Clock, gradient: "gradient-sunshine", emoji: "📝" },
          { label: "Tạm dừng", value: stats.on_hold, icon: AlertCircle, gradient: "gradient-orange", emoji: "⏸️" },
          { label: "Hoàn thành", value: stats.completed, icon: CheckCircle2, gradient: "gradient-green", emoji: "✅" },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            whileHover={{ scale: 1.05, rotate: -2 }}
            className="bg-card rounded-3xl p-4 sm:p-5 border-bold shadow-playful relative overflow-hidden"
          >
            <div className="absolute top-2 right-2 text-3xl opacity-20">{stat.emoji}</div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-muted-foreground font-black uppercase">{stat.label}</p>
              <div className={`w-8 h-8 ${stat.gradient} rounded-2xl flex items-center justify-center shadow-playful-sm border-2 border-white`}>
                <stat.icon className="w-4 h-4 text-white" />
              </div>
            </div>
            <p className="text-2xl sm:text-3xl font-black text-foreground font-mono">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Controls */}
      <div className="flex items-center gap-2 sm:gap-3 mb-5 flex-wrap">
        {/* Search */}
        <div className="relative flex-1 min-w-[160px] sm:min-w-[200px] w-full sm:w-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Tìm kiếm dự án..."
            className="w-full pl-10 pr-4 py-2.5 border-bold rounded-2xl text-sm focus:ring-2 focus:ring-primary outline-none bg-input-background text-foreground font-bold shadow-playful-sm"
          />
        </div>

        {/* Status filter */}
        <div className="flex gap-2 flex-wrap">
          {(["all", "active", "planning", "on_hold", "completed"] as const).map(s => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`px-3 py-2 rounded-2xl text-xs font-black transition-all border-bold shadow-playful-sm ${
                filterStatus === s
                  ? "gradient-primary text-white"
                  : "bg-card text-muted-foreground hover:bg-primary/10 hover:text-primary"
              }`}
            >
              {s === "all" ? "Tất cả" : STATUS_CONFIG[s].label}
            </button>
          ))}
        </div>

        {/* View toggle */}
        <div className="flex gap-1 bg-muted rounded-2xl p-1 border-bold sm:ml-auto">
          <button
            onClick={() => setViewMode("card")}
            className={`p-2 rounded-xl transition-all ${viewMode === "card" ? "bg-card shadow-playful-sm text-primary border-2 border-primary" : "text-muted-foreground hover:text-foreground"}`}
          >
            <Grid3x3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-2 rounded-xl transition-all ${viewMode === "list" ? "bg-card shadow-playful-sm text-primary border-2 border-primary" : "text-muted-foreground hover:text-foreground"}`}
          >
            <ListIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Projects */}
      {filteredProjects.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-24 h-24 bg-muted rounded-3xl flex items-center justify-center mb-5 border-bold shadow-playful">
            <Briefcase className="w-12 h-12 text-muted-foreground" />
          </div>
          <p className="text-foreground font-black text-xl mb-2">
            {search ? `Không tìm thấy dự án "${search}"` : "Chưa có dự án nào"}
          </p>
          <p className="text-muted-foreground text-sm mb-6 font-bold">
            {search ? "Thử từ khoá khác" : "Tạo dự án đầu tiên để bắt đầu"}
          </p>
          {canCreateProject && !search && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => setShowCreateModal(true)}
              className="px-6 py-3 gradient-coral text-white rounded-2xl font-black shadow-playful-lg border-bold flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Tạo dự án mới
            </motion.button>
          )}
        </div>
      ) : viewMode === "card" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProjects.map((project, i) => {
            const manager = getUserById(project.managerId);
            const projTasks = getTasksByProject(project.id);
            const doneTasks = projTasks.filter(t => t.status === "done").length;
            const progress = projTasks.length > 0 ? Math.round((doneTasks / projTasks.length) * 100) : project.progress;
            const statusCfg = STATUS_CONFIG[project.status];
            const isOverdue = project.endDate && new Date(project.endDate) < new Date() && project.status !== "completed";
            const daysLeft = project.endDate ? Math.ceil((new Date(project.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)) : null;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ y: -4, rotate: 1 }}
                onClick={() => navigate(`/dashboard/projects/${project.id}`)}
                className="bg-card rounded-3xl border-bold hover:border-primary shadow-playful hover:shadow-playful-lg transition-all cursor-pointer group overflow-hidden"
              >
                {/* Color banner */}
                <div className={`h-2 bg-gradient-to-r ${project.color} border-b-2 border-border`} />

                  <div className="p-4 sm:p-5">
                  {/* Top row */}
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${project.color} flex items-center justify-center shadow-playful-sm border-bold`}>
                      <Briefcase className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex items-center gap-2 flex-wrap justify-end">
                      {isOverdue && (
                        <span className="text-xs px-2 py-1 bg-destructive/20 text-destructive rounded-full font-black border-2 border-destructive">
                          ⏰ Quá hạn
                        </span>
                      )}
                      <span className={`px-3 py-1 rounded-full text-xs font-black border-2 ${statusCfg.color} ${statusCfg.border}`}>
                        {statusCfg.label}
                      </span>
                    </div>
                  </div>

                    <h3 className="font-black text-foreground text-base sm:text-lg mb-2 group-hover:text-primary transition-colors line-clamp-1">
                    {project.name}
                  </h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2 min-h-[36px] sm:min-h-[40px] font-bold">
                    {project.description || "Chưa có mô tả"}
                  </p>

                  {/* Progress */}
                  <div className="mb-4">
                    <div className="flex justify-between text-xs mb-2">
                      <span className="text-muted-foreground font-bold">Hoàn thành</span>
                      <span className="font-black text-foreground font-mono">
                        {doneTasks}/{projTasks.length} task · {progress}%
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-3 overflow-hidden border-bold shadow-playful-sm">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.9, delay: i * 0.07, ease: "easeOut" }}
                        className={`h-full rounded-full bg-gradient-to-r ${project.color}`}
                      />
                    </div>
                  </div>

                  {/* Meta */}
                  <div className="space-y-2 text-xs border-t-2 border-dashed border-border pt-3">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-muted-foreground font-bold">
                        <Users className="w-3.5 h-3.5" />
                        Trưởng dự án
                      </span>
                      <span className="font-black text-foreground truncate max-w-[110px] sm:max-w-[140px]">
                        {manager?.name || "Chưa phân công"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-muted-foreground font-bold">
                        <Users className="w-3.5 h-3.5" />
                        Thành viên
                      </span>
                      <div className="flex items-center gap-2">
                        <div className="flex -space-x-2">
                          {project.memberIds.slice(0, 4).map(uid => {
                            const u = getUserById(uid);
                            return u ? (
                              <div
                                key={uid}
                                title={u.name}
                                className={`w-7 h-7 rounded-full bg-gradient-to-br ${u.color} flex items-center justify-center text-white text-xs font-black ring-2 ring-card shadow-playful-sm`}
                              >
                                {u.initials[0]}
                              </div>
                            ) : null;
                          })}
                        </div>
                        {project.memberIds.length > 4 && (
                          <span className="text-muted-foreground font-black">+{project.memberIds.length - 4}</span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className={`flex items-center gap-1.5 font-bold ${isOverdue ? "text-destructive" : "text-muted-foreground"}`}>
                        <Calendar className="w-3.5 h-3.5" />
                        Deadline
                      </span>
                      <span className={`font-black font-mono ${isOverdue ? "text-destructive" : daysLeft !== null && daysLeft <= 3 ? "text-warning" : "text-foreground"}`}>
                        {project.endDate ? new Date(project.endDate).toLocaleDateString("vi-VN") : "Chưa đặt"}
                        {daysLeft !== null && !isOverdue && daysLeft <= 3 && ` (${daysLeft}d)`}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-end text-primary opacity-0 group-hover:opacity-100 transition-all text-xs font-black">
                    Mở dự án
                    <ChevronRight className="w-4 h-4 ml-0.5" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        /* List View */
        <div className="bg-card rounded-3xl border-bold shadow-playful overflow-hidden">
          <div className="divide-y-2 divide-dashed divide-border">
            {filteredProjects.map((project, i) => {
              const manager = getUserById(project.managerId);
              const projTasks = getTasksByProject(project.id);
              const doneTasks = projTasks.filter(t => t.status === "done").length;
              const progress = projTasks.length > 0 ? Math.round((doneTasks / projTasks.length) * 100) : project.progress;
              const statusCfg = STATUS_CONFIG[project.status];
              const isOverdue = project.endDate && new Date(project.endDate) < new Date() && project.status !== "completed";

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  whileHover={{ backgroundColor: "rgba(255, 127, 110, 0.05)" }}
                  onClick={() => navigate(`/dashboard/projects/${project.id}`)}
                  className="flex items-center gap-4 px-5 py-4 cursor-pointer transition-colors group"
                >
                  <div className={`w-3 h-3 rounded-full ${statusCfg.dot} flex-shrink-0`} />
                  
                  <div className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${project.color} flex items-center justify-center shadow-playful-sm border-2 border-white flex-shrink-0`}>
                    <Briefcase className="w-5 h-5 text-white" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="font-black text-foreground group-hover:text-primary transition-colors truncate">
                      {project.name}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex-1 max-w-[150px] bg-muted rounded-full h-2 overflow-hidden border-2 border-border">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${project.color}`}
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground font-mono font-black">{progress}%</span>
                    </div>
                  </div>

                  <span className={`text-xs px-3 py-1 rounded-full font-black flex-shrink-0 hidden sm:inline-flex border-2 ${statusCfg.color} ${statusCfg.border}`}>
                    {statusCfg.label}
                  </span>

                  <div className="flex items-center gap-2 flex-shrink-0 hidden md:flex">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-foreground font-black">{project.memberIds.length}</span>
                  </div>

                  <div className={`flex items-center gap-1 text-xs flex-shrink-0 font-mono font-black ${isOverdue ? "text-destructive" : "text-muted-foreground"}`}>
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{project.endDate ? new Date(project.endDate).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit" }) : "N/A"}</span>
                  </div>

                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* Create project modal */}
      <AnimatePresence>
        {showCreateModal && <CreateProjectModal onClose={() => setShowCreateModal(false)} />}
      </AnimatePresence>
    </div>
  );
}
