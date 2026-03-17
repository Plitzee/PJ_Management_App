import React, { useState } from "react";
import { useParams, useNavigate } from "react-router";
import {
  ArrowLeft,
  Plus,
  GripVertical,
  AlignLeft,
  CheckSquare,
  Image as ImageIcon,
  Heading1,
  Heading2,
  Heading3,
  List as ListIcon,
  Trash2,
  Users,
  TrendingUp,
  Settings,
  BarChart2,
  Activity,
  UserPlus,
  UserMinus,
  X as XIcon,
  CheckCircle2,
  Circle,
  Eye,
  Loader,
  AlertCircle,
  Clock,
  ChevronRight,
  ChevronDown,
  FileText,
  Zap,
  Star,
  Quote,
  Code,
  MessageSquare,
  Minus,
  Upload,
  Download,
  File,
  Paperclip,
} from "lucide-react";
import { motion, AnimatePresence, Reorder } from "motion/react";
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
  RadialBarChart,
  RadialBar,
} from "recharts";
import { useApp, Task, TaskStatus, TaskPriority, DocumentType } from "../context/AppContext";

type BlockType =
  | "heading1"
  | "heading2"
  | "heading3"
  | "text"
  | "checklist"
  | "bulletlist"
  | "image"
  | "divider"
  | "quote"
  | "callout"
  | "code";

interface ChecklistItem {
  id: string;
  text: string;
  checked: boolean;
}

interface Block {
  id: string;
  type: BlockType;
  content: string;
  checklistItems?: ChecklistItem[];
}

const statusConfig: Record<TaskStatus, { label: string; color: string; bg: string; border: string; dot: string; icon: React.ElementType }> = {
  todo: { label: "Chưa làm", color: "text-muted-foreground", bg: "bg-muted", border: "border-border", dot: "bg-muted-foreground", icon: Circle },
  inprogress: { label: "Đang làm", color: "text-info", bg: "bg-info/15", border: "border-info/30", dot: "bg-info", icon: Loader },
  review: { label: "Review", color: "text-purple", bg: "bg-purple/15", border: "border-purple/30", dot: "bg-purple", icon: Eye },
  done: { label: "Hoàn thành", color: "text-success", bg: "bg-success/15", border: "border-success/30", dot: "bg-success", icon: CheckCircle2 },
};

const priorityConfig: Record<TaskPriority, { label: string; color: string; bg: string; icon: string }> = {
  low: { label: "Thấp", color: "text-muted-foreground", bg: "bg-muted", icon: "↓" },
  medium: { label: "Trung bình", color: "text-warning", bg: "bg-warning/15", icon: "→" },
  high: { label: "Cao", color: "text-destructive", bg: "bg-destructive/15", icon: "↑" },
  urgent: { label: "Khẩn cấp", color: "text-destructive", bg: "bg-destructive/20", icon: "🔥" },
};

const COLUMNS: TaskStatus[] = ["todo", "inprogress", "review", "done"];
type TabType = "overview" | "tasks" | "team" | "timeline" | "notes" | "documents";

interface CreateTaskInlineProps {
  projectId: number;
  onClose: () => void;
}

function CreateTaskInline({ projectId, onClose }: CreateTaskInlineProps) {
  const { users, projects, createTask, currentUser } = useApp();
  const project = projects.find((p) => p.id === projectId);
  const members = project ? users.filter((u) => project.memberIds.includes(u.id)) : users;
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "todo" as TaskStatus,
    priority: "medium" as TaskPriority,
    assigneeId: "",
    dueDate: "",
    estimatedHours: 8,
    tags: "",
  });

  const handleCreate = () => {
    if (!form.title.trim() || !form.assigneeId || !form.dueDate) return;
    createTask({
      title: form.title,
      description: form.description,
      status: form.status,
      priority: form.priority,
      assigneeId: form.assigneeId,
      reporterId: currentUser.id,
      projectId,
      startDate: new Date().toISOString().split("T")[0],
      dueDate: form.dueDate,
      progress: 0,
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
      comments: 0,
      attachments: 0,
      estimatedHours: form.estimatedHours,
      loggedHours: 0,
    });
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      className="bg-card border border-primary/30 rounded-xl p-4 shadow-playful-sm overflow-hidden"
    >
      <div className="space-y-3">
        <input
          autoFocus
          type="text"
          placeholder="Tên công việc..."
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none bg-input-background text-foreground"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <select
            value={form.assigneeId}
            onChange={(e) => setForm({ ...form, assigneeId: e.target.value })}
            className="px-3 py-2 border border-border rounded-lg text-sm bg-input-background focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none text-foreground"
          >
            <option value="">Người thực hiện...</option>
            {members.map((u) => (
              <option key={u.id} value={u.id}>{u.name}</option>
            ))}
          </select>
          <select
            value={form.priority}
            onChange={(e) => setForm({ ...form, priority: e.target.value as TaskPriority })}
            className="px-3 py-2 border border-border rounded-lg text-sm bg-input-background focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none text-foreground"
          >
            {(Object.keys(priorityConfig) as TaskPriority[]).map((p) => (
              <option key={p} value={p}>{priorityConfig[p].icon} {priorityConfig[p].label}</option>
            ))}
          </select>
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value as TaskStatus })}
            className="px-3 py-2 border border-border rounded-lg text-sm bg-input-background focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none text-foreground"
          >
            {COLUMNS.map((s) => (
              <option key={s} value={s}>{statusConfig[s].label}</option>
            ))}
          </select>
          <input
            type="date"
            value={form.dueDate}
            onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
            placeholder="Deadline..."
            className="px-3 py-2 border border-border rounded-lg text-sm focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none bg-input-background text-foreground"
          />
        </div>
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-1.5 border border-border rounded-lg text-sm text-muted-foreground hover:bg-muted">
            Huỷ
          </button>
          <button
            onClick={handleCreate}
            disabled={!form.title || !form.assigneeId || !form.dueDate}
            className="px-4 py-1.5 gradient-blue text-white rounded-lg text-sm font-medium disabled:opacity-50 flex items-center gap-1.5 border-bold"
          >
            <Plus className="w-3.5 h-3.5" />
            Tạo
          </button>
        </div>
      </div>
    </motion.div>
  );
}

interface TaskDetailPanelProps {
  task: Task;
  projectColor: string;
  onClose: () => void;
}

function TaskDetailPanel({ task, projectColor, onClose }: TaskDetailPanelProps) {
  const { getUserById, projects, updateTask, updateTaskStatus, assignTask, users } = useApp();
  const project = projects.find((p) => p.id === task.projectId);
  const projectMembers = project ? users.filter((u) => project.memberIds.includes(u.id)) : users;
  const assignee = getUserById(task.assigneeId);
  const [editingProgress, setEditingProgress] = useState(false);
  const [progress, setProgress] = useState(task.progress);
  const isOverdue = new Date(task.dueDate) < new Date() && task.status !== "done";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 z-50 flex items-end md:items-center justify-center md:justify-end p-0 md:p-0"
      onClick={onClose}
    >
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
        className="h-[85vh] md:h-full w-full max-w-lg bg-card shadow-playful-lg overflow-y-auto rounded-t-2xl md:rounded-none border-l border-border"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`p-5 bg-gradient-to-r ${projectColor} text-white sticky top-0`}>
          <div className="flex items-start justify-between mb-2">
            <span className="text-white/70 text-xs">{project?.name}</span>
            <button onClick={onClose} className="p-1.5 bg-white/20 rounded-lg hover:bg-white/30 transition-colors">
              <XIcon className="w-4 h-4" />
            </button>
          </div>
          <h2 className="font-bold text-lg mb-3">{task.title}</h2>
          <div className="flex flex-wrap gap-2">
            <span className="px-2.5 py-1 bg-white/20 rounded-full text-xs">{statusConfig[task.status].label}</span>
            <span className="px-2.5 py-1 bg-white/20 rounded-full text-xs">{priorityConfig[task.priority].icon} {priorityConfig[task.priority].label}</span>
            {isOverdue && <span className="px-2.5 py-1 bg-red-500/60 rounded-full text-xs flex items-center gap-1"><AlertCircle className="w-3 h-3" /> Quá hạn</span>}
          </div>
        </div>

        <div className="p-5 space-y-5">
          {/* Status */}
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Trạng thái</p>
            <div className="flex gap-2 flex-wrap">
              {COLUMNS.map((s) => (
                <button key={s} onClick={() => updateTaskStatus(task.id, s)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border-2 transition-all flex items-center gap-1.5 ${
                    task.status === s ? `${statusConfig[s].bg} ${statusConfig[s].color} ${statusConfig[s].border}` : "bg-muted/40 text-muted-foreground border-border hover:border-primary/30"
                  }`}
                >
                  <div className={`w-2 h-2 rounded-full ${statusConfig[s].dot}`} />
                  {statusConfig[s].label}
                </button>
              ))}
            </div>
          </div>

          {/* Progress */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Tiến độ</p>
              <div className="flex items-center gap-2">
                {editingProgress ? (
                  <>
                    <input type="range" min="0" max="100" value={progress} onChange={(e) => setProgress(Number(e.target.value))} className="w-20" />
                    <button onClick={() => { updateTask(task.id, { progress }); setEditingProgress(false); }} className="px-2 py-0.5 bg-primary text-primary-foreground rounded text-xs">Lưu</button>
                  </>
                ) : (
                  <button onClick={() => setEditingProgress(true)} className="text-xs text-primary hover:underline">Cập nhật</button>
                )}
                <span className="font-bold text-foreground text-sm">{editingProgress ? progress : task.progress}%</span>
              </div>
            </div>
            <div className="w-full bg-muted rounded-full h-2.5 overflow-hidden">
              <motion.div
                className={`h-full rounded-full bg-gradient-to-r ${projectColor}`}
                animate={{ width: `${editingProgress ? progress : task.progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          {/* Info cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-muted/40 rounded-xl p-3 border border-border">
              <p className="text-xs text-muted-foreground mb-1.5">Người thực hiện</p>
              {assignee ? (
                <div className="flex items-center gap-2">
                  <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${assignee.color} flex items-center justify-center text-white text-xs font-bold`}>{assignee.initials[0]}</div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{assignee.name}</p>
                    <p className="text-xs text-muted-foreground">{assignee.position}</p>
                  </div>
                </div>
              ) : <p className="text-sm text-muted-foreground">Chưa phân công</p>}
            </div>
            <div className={`rounded-xl p-3 border ${isOverdue ? "bg-destructive/10 border-destructive/30" : "bg-muted/40 border-border"}`}>
              <p className="text-xs text-muted-foreground mb-1.5">Deadline</p>
              <p className={`font-semibold text-sm ${isOverdue ? "text-destructive" : "text-foreground"}`}>
                {new Date(task.dueDate).toLocaleDateString("vi-VN")}
              </p>
              {isOverdue && <p className="text-xs text-red-500 mt-0.5">Đã quá hạn</p>}
            </div>
            <div className="bg-muted/40 rounded-xl p-3 border border-border">
              <p className="text-xs text-muted-foreground mb-1.5">Ước tính</p>
              <p className="font-semibold text-sm text-foreground">{task.estimatedHours}h</p>
            </div>
            <div className="bg-muted/40 rounded-xl p-3 border border-border">
              <p className="text-xs text-muted-foreground mb-1.5">Đã thực hiện</p>
              <p className="font-semibold text-sm text-foreground">{task.loggedHours}h</p>
            </div>
          </div>

          {/* Reassign */}
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Phân công lại</p>
            <div className="flex flex-wrap gap-2">
              {projectMembers.map((u) => (
                <button key={u.id} onClick={() => assignTask(task.id, u.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 text-xs font-medium transition-all ${
                    task.assigneeId === u.id ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/30"
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full bg-gradient-to-br ${u.color} flex items-center justify-center text-white text-xs font-bold`}>{u.initials[0]}</div>
                  {u.name.split(" ").slice(-1)[0]}
                  {task.assigneeId === u.id && <CheckCircle2 className="w-3 h-3" />}
                </button>
              ))}
            </div>
          </div>

          {/* Tags */}
          {task.tags.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Tags</p>
              <div className="flex flex-wrap gap-1.5">
                {task.tags.map((tag) => (
                  <span key={tag} className="px-2.5 py-1 bg-primary/10 text-primary rounded-full text-xs">#{tag}</span>
                ))}
              </div>
            </div>
          )}

          {task.description && (
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Mô tả</p>
              <p className="text-sm text-foreground bg-muted/40 rounded-xl p-3 border border-border">{task.description}</p>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ProjectDetailPage() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const {
    projects, tasks, users, getUserById, getTasksByProject, updateTaskStatus,
    assignTask, canManageProject, deleteTask, currentUser, setProjects,
    documents, createDocument, deleteDocument, getDocumentsByProject,
  } = useApp();

  const project = projects.find((p) => p.id === Number(projectId));
  const projectTasks = getTasksByProject(Number(projectId));
  const members = project ? users.filter((u) => project.memberIds.includes(u.id)) : [];
  const manager = project ? getUserById(project.managerId) : undefined;

  const [activeTab, setActiveTab] = useState<TabType>("overview");
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [showAddMember, setShowAddMember] = useState(false);
  const [showCreateTask, setShowCreateTask] = useState(false);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOverCol, setDragOverCol] = useState<TaskStatus | null>(null);

  // Notion editor state
  const [blocks, setBlocks] = useState<Block[]>([
    { id: "b1", type: "callout", content: "Đây là không gian làm việc của dự án. Bạn có thể thêm ghi chú, checklist, tài liệu và nhiều hơn nữa." },
    { id: "b2", type: "heading2", content: "📌 Mục tiêu dự án" },
    { id: "b3", type: "text", content: "Ghi lại mục tiêu chính, phạm vi và kết quả kỳ vọng của dự án tại đây." },
    {
      id: "b4", type: "checklist", content: "",
      checklistItems: [
        { id: "c1", text: "Xác định yêu cầu và phạm vi dự án", checked: true },
        { id: "c2", text: "Phân công nhân sự và deadline", checked: true },
        { id: "c3", text: "Phát triển tính năng cốt lõi", checked: false },
        { id: "c4", text: "Kiểm thử & QA", checked: false },
        { id: "c5", text: "Deploy lên production", checked: false },
      ],
    },
    { id: "b5", type: "divider", content: "" },
    { id: "b6", type: "heading2", content: "📝 Ghi chú & Quyết định" },
    { id: "b7", type: "quote", content: "Mọi quyết định quan trọng của dự án nên được ghi lại ở đây để team có thể theo dõi." },
    { id: "b8", type: "text", content: "Nhấn vào đây để bắt đầu ghi chú..." },
    { id: "b9", type: "heading2", content: "🔗 Tài nguyên & Links" },
    {
      id: "b10", type: "bulletlist", content: "Figma Design: https://figma.com/...\nTài liệu kỹ thuật: https://docs.google.com/...\nRepository: https://github.com/..."
    },
  ]);
  const [showBlockMenu, setShowBlockMenu] = useState(false);
  const [editingBlock, setEditingBlock] = useState<string | null>(null);

  // Documents state
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadForm, setUploadForm] = useState({
    name: "",
    type: "pdf" as DocumentType,
    size: "",
    description: "",
  });

  const projectDocs = project ? getDocumentsByProject(project.id) : [];

  const canManage = project ? canManageProject(project.id) : false;
  const goBackToProjects = () => navigate("/dashboard/projects");

  const handleAddMember = (uid: string) => {
    if (!project) return;
    setProjects(projects.map(p =>
      p.id === project.id ? { ...p, memberIds: [...p.memberIds, uid] } : p
    ));
  };

  const handleRemoveMember = (uid: string) => {
    if (!project || uid === project.managerId) return;
    setProjects(projects.map(p =>
      p.id === project.id ? { ...p, memberIds: p.memberIds.filter(id => id !== uid) } : p
    ));
  };

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <AlertCircle className="w-12 h-12 text-muted-foreground/40" />
        <p className="text-muted-foreground">Không tìm thấy dự án</p>
        <button onClick={goBackToProjects} className="px-4 py-2 bg-primary/10 text-primary rounded-xl border border-primary/20 font-semibold">
          Quay lại
        </button>
      </div>
    );
  }

  // Stats
  const stats = {
    total: projectTasks.length,
    done: projectTasks.filter((t) => t.status === "done").length,
    inprogress: projectTasks.filter((t) => t.status === "inprogress").length,
    todo: projectTasks.filter((t) => t.status === "todo").length,
    review: projectTasks.filter((t) => t.status === "review").length,
    overdue: projectTasks.filter((t) => new Date(t.dueDate) < new Date() && t.status !== "done").length,
  };

  const progress = stats.total > 0 ? Math.round((stats.done / stats.total) * 100) : 0;

  const statusChartData = [
    { name: "Chưa làm", value: stats.todo, color: "#9ca3af" },
    { name: "Đang làm", value: stats.inprogress, color: "#60a5fa" },
    { name: "Review", value: stats.review, color: "#a78bfa" },
    { name: "Hoàn thành", value: stats.done, color: "#34d399" },
  ].filter((d) => d.value > 0);

  // Member workload
  const memberWorkload = members.map((m) => {
    const memberTasks = projectTasks.filter((t) => t.assigneeId === m.id);
    return {
      name: m.initials,
      fullName: m.name,
      todo: memberTasks.filter((t) => t.status === "todo").length,
      inprogress: memberTasks.filter((t) => t.status === "inprogress").length,
      review: memberTasks.filter((t) => t.status === "review").length,
      done: memberTasks.filter((t) => t.status === "done").length,
      total: memberTasks.length,
    };
  });

  // Notion blocks logic
  const addBlock = (type: BlockType) => {
    const b: Block = {
      id: Date.now().toString(),
      type,
      content: "",
      checklistItems: type === "checklist" ? [] : undefined,
    };
    setBlocks([...blocks, b]);
    setShowBlockMenu(false);
    setEditingBlock(b.id);
  };

  const updateBlock = (id: string, u: Partial<Block>) =>
    setBlocks((prev) => prev.map((b) => (b.id === id ? { ...b, ...u } : b)));

  const deleteBlock = (id: string) => setBlocks((prev) => prev.filter((b) => b.id !== id));

  const addChecklistItem = (blockId: string) => {
    const b = blocks.find((bl) => bl.id === blockId);
    if (b?.checklistItems) {
      updateBlock(blockId, {
        checklistItems: [...b.checklistItems, { id: Date.now().toString(), text: "", checked: false }],
      });
    }
  };

  const updateChecklistItem = (blockId: string, itemId: string, u: Partial<{ text: string; checked: boolean }>) => {
    const b = blocks.find((bl) => bl.id === blockId);
    if (b?.checklistItems) {
      updateBlock(blockId, {
        checklistItems: b.checklistItems.map((i) => (i.id === itemId ? { ...i, ...u } : i)),
      });
    }
  };

  const renderBlock = (block: Block) => {
    const isEditing = editingBlock === block.id;
    switch (block.type) {
      case "heading1":
        return isEditing ? (
          <input autoFocus type="text" value={block.content} onChange={(e) => updateBlock(block.id, { content: e.target.value })} onBlur={() => setEditingBlock(null)} className="w-full text-2xl font-bold border-none outline-none bg-transparent" placeholder="Heading 1" />
        ) : (
          <h1 onClick={() => setEditingBlock(block.id)} className="text-2xl font-bold cursor-text hover:bg-muted/50 px-2 py-1 rounded">{block.content || <span className="text-muted-foreground/40">Heading 1</span>}</h1>
        );
      case "heading2":
        return isEditing ? (
          <input autoFocus type="text" value={block.content} onChange={(e) => updateBlock(block.id, { content: e.target.value })} onBlur={() => setEditingBlock(null)} className="w-full text-xl font-bold border-none outline-none bg-transparent" placeholder="Heading 2" />
        ) : (
          <h2 onClick={() => setEditingBlock(block.id)} className="text-xl font-bold cursor-text hover:bg-muted/50 px-2 py-1 rounded">{block.content || <span className="text-muted-foreground/40">Heading 2</span>}</h2>
        );
      case "heading3":
        return isEditing ? (
          <input autoFocus type="text" value={block.content} onChange={(e) => updateBlock(block.id, { content: e.target.value })} onBlur={() => setEditingBlock(null)} className="w-full text-lg font-bold border-none outline-none bg-transparent" placeholder="Heading 3" />
        ) : (
          <h3 onClick={() => setEditingBlock(block.id)} className="text-lg font-bold cursor-text hover:bg-muted/50 px-2 py-1 rounded">{block.content || <span className="text-muted-foreground/40">Heading 3</span>}</h3>
        );
      case "text":
        return isEditing ? (
          <textarea autoFocus value={block.content} onChange={(e) => updateBlock(block.id, { content: e.target.value })} onBlur={() => setEditingBlock(null)} rows={3} className="w-full border-none outline-none bg-transparent resize-none text-foreground" placeholder="Nhập nội dung..." />
        ) : (
          <p onClick={() => setEditingBlock(block.id)} className="cursor-text hover:bg-muted/50 px-2 py-1 rounded text-foreground whitespace-pre-wrap">{block.content || <span className="text-muted-foreground/40">Nhập nội dung...</span>}</p>
        );
      case "checklist":
        return (
          <div className="space-y-2">
            {block.checklistItems?.map((item) => (
              <div key={item.id} className="flex items-center gap-3 group">
                <input type="checkbox" checked={item.checked} onChange={(e) => updateChecklistItem(block.id, item.id, { checked: e.target.checked })} className="w-4 h-4 rounded border-border text-primary focus:ring-primary/30" />
                <input type="text" value={item.text} onChange={(e) => updateChecklistItem(block.id, item.id, { text: e.target.value })} className={`flex-1 border-none outline-none bg-transparent text-sm ${item.checked ? "line-through text-muted-foreground" : "text-foreground"}`} placeholder="Checklist item..." />
                <button onClick={() => updateBlock(block.id, { checklistItems: block.checklistItems?.filter((i) => i.id !== item.id) })} className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            ))}
            <button onClick={() => addChecklistItem(block.id)} className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1.5 mt-1">
              <Plus className="w-3.5 h-3.5" /> Thêm item
            </button>
          </div>
        );
      case "bulletlist":
        const items = block.content.split("\n").filter((i) => i.trim());
        return isEditing ? (
          <textarea autoFocus value={block.content} onChange={(e) => updateBlock(block.id, { content: e.target.value })} onBlur={() => setEditingBlock(null)} rows={Math.max(3, items.length)} className="w-full border-none outline-none bg-transparent resize-none" placeholder="Mỗi dòng một item..." />
        ) : (
          <ul className="list-disc list-inside space-y-1 cursor-text hover:bg-muted/50 px-2 py-1 rounded" onClick={() => setEditingBlock(block.id)}>
            {items.map((item, i) => <li key={i} className="text-foreground">{item}</li>)}
            {items.length === 0 && <li className="text-muted-foreground list-none">Mỗi dòng một item...</li>}
          </ul>
        );
      case "image":
        return isEditing ? (
          <input autoFocus type="text" value={block.content} onChange={(e) => updateBlock(block.id, { content: e.target.value })} onBlur={() => setEditingBlock(null)} className="w-full border-2 border-border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none bg-input-background text-foreground" placeholder="Paste image URL..." />
        ) : (
          <div onClick={() => setEditingBlock(block.id)} className="cursor-pointer">
            {block.content ? <img src={block.content} alt="block" className="max-w-full rounded-xl" /> : (
              <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/40 transition-colors bg-muted/20">
                <ImageIcon className="w-10 h-10 text-muted-foreground/40 mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Nhấn để thêm URL hình ảnh</p>
              </div>
            )}
          </div>
        );
      case "divider":
        return (
          <div className="flex items-center gap-3 py-2">
            <div className="flex-1 border-t-2 border-dashed border-border" />
            <span className="text-muted-foreground/40 text-xs font-light">✦</span>
            <div className="flex-1 border-t-2 border-dashed border-border" />
          </div>
        );
      case "quote":
        return isEditing ? (
          <div className="border-l-4 border-primary/50 pl-4 py-1">
            <textarea autoFocus value={block.content} onChange={(e) => updateBlock(block.id, { content: e.target.value })} onBlur={() => setEditingBlock(null)} rows={2} className="w-full border-none outline-none bg-transparent resize-none text-muted-foreground italic" placeholder="Nhập trích dẫn..." />
          </div>
        ) : (
          <blockquote onClick={() => setEditingBlock(block.id)} className="border-l-4 border-primary/50 pl-4 py-1 cursor-text hover:bg-muted/40 rounded-r-lg transition-colors">
            <p className="text-muted-foreground italic leading-relaxed">{block.content || <span className="text-muted-foreground/40">Nhập trích dẫn...</span>}</p>
          </blockquote>
        );
      case "callout":
        return isEditing ? (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3">
            <span className="text-xl flex-shrink-0">💡</span>
            <textarea autoFocus value={block.content} onChange={(e) => updateBlock(block.id, { content: e.target.value })} onBlur={() => setEditingBlock(null)} rows={2} className="flex-1 border-none outline-none bg-transparent resize-none text-amber-900 text-sm leading-relaxed" placeholder="Ghi chú quan trọng..." />
          </div>
        ) : (
          <div onClick={() => setEditingBlock(block.id)} className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3 cursor-text hover:bg-amber-100/60 transition-colors">
            <span className="text-xl flex-shrink-0">💡</span>
            <p className="text-amber-900 text-sm leading-relaxed">{block.content || <span className="text-amber-300">Ghi chú quan trọng...</span>}</p>
          </div>
        );
      case "code":
        return isEditing ? (
          <div className="bg-gray-900 rounded-xl p-4">
            <textarea autoFocus value={block.content} onChange={(e) => updateBlock(block.id, { content: e.target.value })} onBlur={() => setEditingBlock(null)} rows={5} className="w-full border-none outline-none bg-transparent resize-none text-green-400 font-mono text-sm" placeholder="// Code ở đây..." />
          </div>
        ) : (
          <div onClick={() => setEditingBlock(block.id)} className="bg-gray-900 rounded-xl p-4 cursor-text group/code relative">
            <pre className="text-green-400 font-mono text-sm whitespace-pre-wrap overflow-x-auto">{block.content || <span className="text-slate-500">// Code ở đây...</span>}</pre>
            <span className="absolute top-2 right-3 text-xs text-slate-500 opacity-0 group-hover/code:opacity-100 transition-opacity">Nhấn để sửa</span>
          </div>
        );
      default: return null;
    }
  };

  // Add non-member users for "add member" feature
  const nonMembers = users.filter((u) => !project.memberIds.includes(u.id));

  const tabs: { id: TabType; icon: React.ElementType; label: string }[] = [
    { id: "overview", icon: BarChart2, label: "Tổng quan" },
    { id: "tasks", icon: CheckSquare, label: "Công việc" },
    { id: "team", icon: Users, label: "Nhóm" },
    { id: "timeline", icon: TrendingUp, label: "Timeline" },
    { id: "notes", icon: FileText, label: "Ghi chú" },
    { id: "documents", icon: Paperclip, label: "Tài liệu" },
  ];

  const timelineStart = new Date("2026-03-01");
  const timelineEnd = new Date("2026-04-15");
  const totalDays = Math.ceil((timelineEnd.getTime() - timelineStart.getTime()) / (1000 * 60 * 60 * 24));
  const today = new Date();
  const todayOffset = Math.max(0, Math.min(totalDays, Math.ceil((today.getTime() - timelineStart.getTime()) / (1000 * 60 * 60 * 24))));

  const getPos = (sd: string, ed: string) => {
    const s = new Date(sd);
    const e = new Date(ed);
    const so = Math.max(0, (s.getTime() - timelineStart.getTime()) / (1000 * 60 * 60 * 24));
    const dur = Math.max(1, (e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24));
    return { left: `${(so / totalDays) * 100}%`, width: `${(dur / totalDays) * 100}%` };
  };

  const timelineDates = Array.from({ length: Math.ceil(totalDays / 3) }, (_, i) => {
    const d = new Date(timelineStart);
    d.setDate(d.getDate() + i * 3);
    return d;
  });

  return (
    <div className="max-w-7xl mx-auto pb-20">
      {/* Back + Header */}
      <div className="mb-6">
        <button onClick={goBackToProjects} className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-4 transition-colors text-sm font-medium">
          <ArrowLeft className="w-4 h-4" />
          Quay lại
        </button>

        <div className={`rounded-2xl bg-gradient-to-r ${project.color} p-4 sm:p-6 text-white mb-6 relative overflow-hidden`}>
          <div className="absolute inset-0 bg-black/10" />
          <div className="relative z-10">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold bg-white/20 capitalize`}>
                    {project.status === "active" ? "🟢 Đang hoạt động" : project.status}
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-white/20">
                    {priorityConfig[project.priority].icon} {priorityConfig[project.priority].label}
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold mb-2">{project.name}</h1>
                <p className="text-white/80">{project.description}</p>
              </div>

              <div className="flex gap-2">
                {canManage && (
                  <button className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-xl text-sm font-medium transition-all">
                    <Settings className="w-4 h-4" />
                    Cài đặt
                  </button>
                )}
                <button
                  onClick={() => { setActiveTab("tasks"); setShowCreateTask(true); }}
                  className="flex items-center gap-2 px-4 py-2 bg-card/90 text-foreground hover:bg-card rounded-xl text-sm font-medium transition-all shadow-playful-sm border border-white/40"
                >
                  <Plus className="w-4 h-4" />
                  Thêm task
                </button>
              </div>
            </div>

            {/* Quick stats bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3 mt-5 pt-4 border-t border-white/20">
              <div className="text-center">
                <p className="text-xl sm:text-2xl font-bold">{stats.total}</p>
                <p className="text-xs text-white/70">Tổng task</p>
              </div>
              <div className="text-center">
                <p className="text-xl sm:text-2xl font-bold">{stats.done}</p>
                <p className="text-xs text-white/70">Hoàn thành</p>
              </div>
              <div className="text-center">
                <p className="text-xl sm:text-2xl font-bold">{stats.inprogress}</p>
                <p className="text-xs text-white/70">Đang làm</p>
              </div>
              <div className="text-center">
                <p className="text-xl sm:text-2xl font-bold">{members.length}</p>
                <p className="text-xs text-white/70">Thành viên</p>
              </div>
              <div className="text-center">
                <p className="text-xl sm:text-2xl font-bold">{progress}%</p>
                <p className="text-xs text-white/70">Tiến độ</p>
              </div>
              {stats.overdue > 0 && (
                <div className="text-center">
                  <p className="text-xl sm:text-2xl font-bold text-red-200">{stats.overdue}</p>
                  <p className="text-xs text-red-200">Quá hạn</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="bg-card rounded-xl border border-border p-4 shadow-playful-sm mb-4">
          <div className="flex justify-between text-sm mb-2">
            <span className="font-semibold text-muted-foreground">Tiến độ dự án</span>
            <span className="font-black text-foreground">{progress}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
            <motion.div
              className={`h-full rounded-full bg-gradient-to-r ${project.color}`}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
          <div className="flex gap-4 mt-3 text-xs">
            {statusChartData.map((s) => (
              <div key={s.name} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.color }} />
                <span className="text-muted-foreground">{s.name}: <strong className="text-foreground">{s.value}</strong></span>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-muted/70 rounded-xl p-1 overflow-x-auto border border-border">
          {tabs.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === id ? "bg-card text-primary shadow-playful-sm border border-primary/20" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* ===== OVERVIEW TAB ===== */}
      <AnimatePresence mode="wait">
        {activeTab === "overview" && (
          <motion.div key="overview" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* Status pie chart */}
              <div className="bg-card rounded-2xl border border-border p-5 shadow-playful-sm">
                <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-primary" />
                  Phân bố trạng thái
                </h3>
                {statusChartData.length > 0 ? (
                  <div className="flex items-center gap-6">
                    <PieChart width={140} height={140}>
                      <Pie data={statusChartData} cx={65} cy={65} innerRadius={35} outerRadius={60} dataKey="value" paddingAngle={3}>
                        {statusChartData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                      </Pie>
                    </PieChart>
                    <div className="flex-1 space-y-2.5">
                      {statusChartData.map((item) => (
                        <div key={item.name} className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                            <span className="text-sm text-muted-foreground">{item.name}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-20 bg-muted rounded-full h-1.5 overflow-hidden">
                              <div className="h-full rounded-full" style={{ width: `${(item.value / stats.total) * 100}%`, backgroundColor: item.color }} />
                            </div>
                            <span className="font-bold text-foreground text-sm w-5 text-right">{item.value}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground/40">
                    <BarChart2 className="w-10 h-10 mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Chưa có dữ liệu</p>
                  </div>
                )}
              </div>

              {/* Member workload chart */}
              <div className="bg-card rounded-2xl border border-border p-5 shadow-playful-sm">
                <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                  <Users className="w-4 h-4 text-info" />
                  Khối lượng theo thành viên
                </h3>
                <ResponsiveContainer width="100%" height={160}>
                  <BarChart data={memberWorkload} barGap={1}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#6b7280" }} />
                    <YAxis tick={{ fontSize: 10, fill: "#6b7280" }} />
                    <Tooltip
                      contentStyle={{ borderRadius: 12, border: "1px solid #e5e7eb", fontSize: 11 }}
                      labelFormatter={(l) => memberWorkload.find((d) => d.name === l)?.fullName || l}
                    />
                    <Bar dataKey="todo" stackId="a" fill="#d1d5db" />
                    <Bar dataKey="inprogress" stackId="a" fill="#60a5fa" />
                    <Bar dataKey="review" stackId="a" fill="#a78bfa" />
                    <Bar dataKey="done" stackId="a" fill="#34d399" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Recent tasks */}
            <div className="bg-card rounded-2xl border border-border p-5 shadow-playful-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-foreground flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-500" />
                  Công việc đang làm
                </h3>
                <button onClick={() => setActiveTab("tasks")} className="text-sm text-primary hover:underline flex items-center gap-1 font-semibold">
                  Xem tất cả <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="space-y-2">
                {projectTasks.filter((t) => t.status === "inprogress").slice(0, 4).map((task) => {
                  const assignee = getUserById(task.assigneeId);
                  return (
                    <motion.div key={task.id} whileHover={{ x: 4 }} onClick={() => setSelectedTask(task)} className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/40 cursor-pointer transition-all group">
                      <div className={`w-2 h-2 rounded-full bg-blue-500 flex-shrink-0`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate group-hover:text-primary">{task.title}</p>
                        <div className="flex items-center gap-3 mt-1">
                          <div className="flex-1 bg-muted rounded-full h-1.5 overflow-hidden">
                            <div className={`h-full rounded-full bg-gradient-to-r ${project.color}`} style={{ width: `${task.progress}%` }} />
                          </div>
                          <span className="text-xs text-muted-foreground">{task.progress}%</span>
                        </div>
                      </div>
                      {assignee && (
                        <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${assignee.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                          {assignee.initials[0]}
                        </div>
                      )}
                    </motion.div>
                  );
                })}
                {projectTasks.filter((t) => t.status === "inprogress").length === 0 && (
                  <p className="text-sm text-muted-foreground text-center py-4">Không có task đang thực hiện</p>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* ===== TASKS TAB ===== */}
        {activeTab === "tasks" && (
          <motion.div key="tasks" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-foreground">Kanban Board</h3>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowCreateTask(!showCreateTask)}
                className="flex items-center gap-2 px-4 py-2 gradient-blue text-white rounded-xl text-sm font-medium shadow-playful-sm border-bold"
              >
                <Plus className="w-4 h-4" />
                Thêm task
              </motion.button>
            </div>

            {/* Create task inline */}
            <AnimatePresence>
              {showCreateTask && (
                <CreateTaskInline projectId={project.id} onClose={() => setShowCreateTask(false)} />
              )}
            </AnimatePresence>

            {/* Kanban */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {COLUMNS.map((status) => {
                const colTasks = projectTasks.filter((t) => t.status === status);
                const sc = statusConfig[status];
                const isDragOver = dragOverCol === status;

                return (
                  <div
                    key={status}
                    className={`flex flex-col min-h-[300px] rounded-2xl transition-all duration-200 border ${isDragOver ? "ring-2 ring-primary/40 bg-primary/5 border-primary/30" : "bg-muted/40 border-border"}`}
                    onDragOver={(e) => { e.preventDefault(); setDragOverCol(status); }}
                    onDragLeave={() => setDragOverCol(null)}
                    onDrop={() => {
                      if (draggingId) updateTaskStatus(draggingId, status);
                      setDraggingId(null);
                      setDragOverCol(null);
                    }}
                  >
                    <div className="p-3 flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${sc.dot}`} />
                      <span className="font-semibold text-foreground text-sm">{sc.label}</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${sc.bg} ${sc.color}`}>{colTasks.length}</span>
                    </div>

                    <div className="flex-1 p-2 space-y-2">
                      <AnimatePresence>
                        {colTasks.map((task) => {
                          const assignee = getUserById(task.assigneeId);
                          const isOverdue = new Date(task.dueDate) < today && task.status !== "done";
                          return (
                            <motion.div
                              key={task.id}
                              layout
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              draggable
                              onDragStart={(e) => { setDraggingId(task.id); (e.target as HTMLElement).style.opacity = "0.4"; }}
                              onDragEnd={(e) => { (e.target as HTMLElement).style.opacity = "1"; }}
                              onClick={() => setSelectedTask(task)}
                              className="bg-card rounded-xl border border-border p-3 shadow-playful-sm hover:shadow-playful hover:border-primary/30 cursor-pointer transition-all group select-none"
                            >
                              <div className="flex items-center justify-between mb-1.5">
                                <span className={`text-xs font-medium ${priorityConfig[task.priority].color} ${priorityConfig[task.priority].bg} px-1.5 py-0.5 rounded-full`}>
                                  {priorityConfig[task.priority].icon} {priorityConfig[task.priority].label}
                                </span>
                                <button onClick={(e) => { e.stopPropagation(); deleteTask(task.id); }} className="opacity-0 group-hover:opacity-100 p-0.5 hover:text-destructive text-muted-foreground/50 transition-all">
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              </div>
                              <p className="text-sm font-medium text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">{task.title}</p>
                              {task.status === "inprogress" && (
                                <div className="mb-2">
                                  <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                                    <div className={`h-full rounded-full bg-gradient-to-r ${project.color}`} style={{ width: `${task.progress}%` }} />
                                  </div>
                                </div>
                              )}
                              <div className="flex items-center justify-between mt-1">
                                <div className={`flex items-center gap-1 text-xs ${isOverdue ? "text-destructive" : "text-muted-foreground"}`}>
                                  <Clock className="w-3 h-3" />
                                  {new Date(task.dueDate).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit" })}
                                </div>
                                {assignee && (
                                  <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${assignee.color} flex items-center justify-center text-white text-xs font-bold`}>{assignee.initials[0]}</div>
                                )}
                              </div>
                            </motion.div>
                          );
                        })}
                      </AnimatePresence>
                      {colTasks.length === 0 && (
                        <div className={`flex flex-col items-center justify-center py-6 ${isDragOver ? "opacity-100" : "opacity-40"}`}>
                          <sc.icon className={`w-6 h-6 mb-1 ${isDragOver ? sc.color : "text-muted-foreground/40"}`} />
                          <p className="text-xs text-muted-foreground">{isDragOver ? "Thả vào đây" : "Trống"}</p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* ===== TEAM TAB ===== */}
        {activeTab === "team" && (
          <motion.div key="team" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-foreground">Thành viên nhóm ({members.length})</h3>
              {canManage && (
                <button onClick={() => setShowAddMember(!showAddMember)} className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-xl text-sm font-medium hover:bg-primary/15 transition-colors border border-primary/20">
                  <UserPlus className="w-4 h-4" />
                  Thêm thành viên
                </button>
              )}
            </div>

            {/* Add member panel */}
            <AnimatePresence>
              {showAddMember && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                  {nonMembers.length > 0 ? (
                    <div className="bg-primary/5 border border-primary/20 rounded-2xl p-4 mb-2">
                      <p className="text-sm font-semibold text-primary mb-3">Chọn thành viên để thêm vào dự án:</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {nonMembers.map((u) => (
                          <button key={u.id} onClick={() => handleAddMember(u.id)}
                            className="flex items-center gap-2 px-3 py-2.5 bg-card border border-border rounded-xl hover:border-primary/40 hover:shadow-playful-sm text-sm transition-all group/add text-left">
                            <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${u.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>{u.initials}</div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-foreground truncate">{u.name}</p>
                              <p className="text-xs text-muted-foreground">{u.position}</p>
                            </div>
                            <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 opacity-0 group-hover/add:opacity-100 transition-opacity">
                              <Plus className="w-3.5 h-3.5 text-primary" />
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="bg-muted/40 border border-border rounded-xl p-4 text-center text-sm text-muted-foreground mb-2">
                      ✅ Tất cả nhân viên đã là thành viên của dự án
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Members grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {members.map((member) => {
                const memberTasks = projectTasks.filter((t) => t.assigneeId === member.id);
                const doneTasks = memberTasks.filter((t) => t.status === "done");
                const activeTasks = memberTasks.filter((t) => t.status !== "done");
                const isManager = project.managerId === member.id;

                return (
                  <motion.div key={member.id} whileHover={{ y: -2 }} className="bg-card rounded-2xl border border-border p-5 shadow-playful-sm">
                    <div className="flex items-start gap-4">
                      <div className="relative">
                        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${member.color} flex items-center justify-center text-white font-bold text-lg shadow-md`}>
                          {member.initials}
                        </div>
                        {isManager && (
                          <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-amber-400 rounded-full flex items-center justify-center">
                            <Star className="w-3 h-3 text-white fill-white" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-bold text-foreground">{member.name}</p>
                            <p className="text-sm text-muted-foreground">{member.position}</p>
                            {isManager && <span className="text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full mt-1 inline-block">⭐ Trưởng nhóm</span>}
                          </div>
                          {canManage && !isManager && (
                            <button
                              onClick={() => handleRemoveMember(member.id)}
                              title="Xoá khỏi dự án"
                              className="p-1.5 text-muted-foreground/50 hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                            >
                              <UserMinus className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Task stats */}
                    <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                      <div className="bg-muted/40 rounded-xl p-2 border border-border">
                        <p className="font-bold text-foreground">{memberTasks.length}</p>
                        <p className="text-xs text-muted-foreground">Tổng task</p>
                      </div>
                      <div className="bg-blue-50 rounded-xl p-2">
                        <p className="font-bold text-blue-700">{activeTasks.length}</p>
                        <p className="text-xs text-blue-400">Đang làm</p>
                      </div>
                      <div className="bg-green-50 rounded-xl p-2">
                        <p className="font-bold text-green-700">{doneTasks.length}</p>
                        <p className="text-xs text-green-400">Xong</p>
                      </div>
                    </div>

                    {/* Progress */}
                    {memberTasks.length > 0 && (
                      <div className="mt-3">
                        <div className="flex justify-between text-xs text-muted-foreground mb-1">
                          <span>Tiến độ</span>
                          <span>{Math.round((doneTasks.length / memberTasks.length) * 100)}%</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                          <div className={`h-full rounded-full bg-gradient-to-r ${project.color}`} style={{ width: `${(doneTasks.length / memberTasks.length) * 100}%` }} />
                        </div>
                      </div>
                    )}

                    {/* Recent tasks */}
                    <div className="mt-3 space-y-1">
                      {activeTasks.slice(0, 2).map((t) => (
                        <div key={t.id} className="flex items-center gap-2 text-xs text-muted-foreground">
                          <div className={`w-1.5 h-1.5 rounded-full ${statusConfig[t.status].dot}`} />
                          <span className="truncate">{t.title}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* ===== TIMELINE TAB ===== */}
        {activeTab === "timeline" && (
          <motion.div key="timeline" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <div className="bg-card rounded-2xl border border-border shadow-playful-sm overflow-hidden">
              <div className="p-4 border-b border-border flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                <h3 className="font-bold text-foreground">Timeline dự án</h3>
              </div>

              <div className="overflow-x-auto">
                <div className="min-w-[620px] md:min-w-[700px]">
                  {/* Header */}
                  <div className="flex border-b border-border bg-muted/40">
                    <div className="w-56 flex-shrink-0 p-3 text-xs text-muted-foreground font-medium border-r border-border">Task</div>
                    <div className="flex-1 flex">
                      {timelineDates.map((d, i) => (
                        <div key={i} className="flex-1 text-center text-xs text-muted-foreground py-2 border-r border-border/60">
                          {d.getDate()}/{d.getMonth() + 1}
                        </div>
                      ))}
                    </div>
                  </div>

                  {projectTasks.map((task) => {
                    const pos = getPos(task.startDate, task.dueDate);
                    const assignee = getUserById(task.assigneeId);
                    const isOverdue = new Date(task.dueDate) < today && task.status !== "done";
                    return (
                      <div key={task.id} onClick={() => setSelectedTask(task)} className="flex items-center border-b border-border/60 hover:bg-muted/30 cursor-pointer transition-colors">
                        <div className="w-56 flex-shrink-0 px-3 py-3 border-r border-border/60">
                          <div className="flex items-center gap-2">
                            {assignee && (
                              <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${assignee.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>{assignee.initials[0]}</div>
                            )}
                            <div className="min-w-0">
                              <p className="text-xs font-medium text-foreground truncate">{task.title}</p>
                              <div className="flex items-center gap-1">
                                <div className={`w-1.5 h-1.5 rounded-full ${statusConfig[task.status].dot}`} />
                                <p className={`text-xs ${statusConfig[task.status].color}`}>{statusConfig[task.status].label}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex-1 relative h-12">
                          <div className="absolute inset-0 flex">
                            {timelineDates.map((_, i) => <div key={i} className="flex-1 border-r border-border/40" />)}
                          </div>
                          <div className="absolute top-0 bottom-0 w-0.5 bg-red-400/40" style={{ left: `${(todayOffset / totalDays) * 100}%` }} />
                          <motion.div className="absolute top-1/2 -translate-y-1/2 h-7 rounded-xl" style={pos} whileHover={{ scaleY: 1.15 }}>
                            <div className={`h-full rounded-xl bg-gradient-to-r ${project.color} shadow-sm relative overflow-hidden`}>
                              <div className="absolute inset-y-0 right-0 bg-black/15" style={{ width: `${100 - task.progress}%` }} />
                              <div className="absolute inset-0 flex items-center px-2">
                                <span className="text-white text-xs font-semibold">{task.progress}%</span>
                              </div>
                            </div>
                            {isOverdue && <div className="absolute -top-1 -right-1"><AlertCircle className="w-3.5 h-3.5 text-red-500" /></div>}
                          </motion.div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ===== NOTES TAB ===== */}
        {activeTab === "notes" && (
          <motion.div key="notes" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <div className="bg-card rounded-2xl border border-border shadow-playful-sm">
              {/* Document header */}
              <div className={`h-20 bg-gradient-to-r ${project.color} rounded-t-2xl`} />
              <div className="px-10 pb-4 -mt-6 relative z-10">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-card shadow-playful-sm flex items-center justify-center text-2xl mb-3 border border-border">
                  📋
                </div>
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-foreground">{project.name}</h1>
                    <p className="text-muted-foreground mt-0.5">{project.description || "Ghi chú và tài liệu dự án"}</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>Cập nhật lúc</span>
                    <span className="font-medium text-foreground">{new Date().toLocaleDateString("vi-VN")}</span>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="mx-4 sm:mx-10 border-t border-border mb-6" />

              {/* Blocks area */}
              <div className="px-4 sm:px-10 pb-8">
                <Reorder.Group axis="y" values={blocks} onReorder={setBlocks} className="space-y-3">
                  {blocks.map((block) => (
                    <Reorder.Item key={block.id} value={block}>
                      <motion.div layout className="group relative flex gap-2 items-start">
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 cursor-grab active:cursor-grabbing pt-1.5">
                          <GripVertical className="w-5 h-5 text-muted-foreground/40 hover:text-muted-foreground" />
                        </div>
                        <div className="flex-1 min-w-0">{renderBlock(block)}</div>
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 pt-1.5">
                          <button onClick={() => deleteBlock(block.id)} className="p-1 hover:bg-destructive/10 rounded text-muted-foreground/40 hover:text-destructive transition-colors">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </motion.div>
                    </Reorder.Item>
                  ))}
                </Reorder.Group>

                <div className="mt-6 relative">
                  <button
                    onClick={() => setShowBlockMenu(!showBlockMenu)}
                    className="flex items-center gap-2 text-muted-foreground hover:text-primary hover:bg-primary/5 px-3 py-2 rounded-xl transition-all text-sm font-medium group/add"
                  >
                    <div className="w-6 h-6 rounded-full border-2 border-current flex items-center justify-center">
                      <Plus className="w-3.5 h-3.5" />
                    </div>
                    Thêm block
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>

                  <AnimatePresence>
                    {showBlockMenu && (
                      <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.96 }}
                        className="absolute top-full left-0 mt-1 bg-card rounded-xl shadow-playful-lg border border-border p-2 z-20 w-64"
                      >
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 pt-1 pb-1.5">Văn bản</p>
                        {[
                          { type: "heading1" as BlockType, icon: Heading1, label: "Heading 1", desc: "Tiêu đề lớn" },
                          { type: "heading2" as BlockType, icon: Heading2, label: "Heading 2", desc: "Tiêu đề vừa" },
                          { type: "heading3" as BlockType, icon: Heading3, label: "Heading 3", desc: "Tiêu đề nhỏ" },
                          { type: "text" as BlockType, icon: AlignLeft, label: "Đoạn văn", desc: "Text thường" },
                          { type: "quote" as BlockType, icon: Quote, label: "Trích dẫn", desc: "Blockquote" },
                        ].map(({ type, icon: Icon, label, desc }) => (
                          <button key={type} onClick={() => addBlock(type)} className="w-full flex items-center gap-2.5 px-2 py-2 hover:bg-gray-50 rounded-lg text-sm transition-colors">
                            <div className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                              <Icon className="w-4 h-4 text-muted-foreground" />
                            </div>
                            <div className="text-left">
                              <p className="font-medium text-foreground">{label}</p>
                              <p className="text-xs text-muted-foreground">{desc}</p>
                            </div>
                          </button>
                        ))}
                        <div className="border-t border-border my-1.5" />
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 pb-1.5">Đặc biệt</p>
                        {[
                          { type: "checklist" as BlockType, icon: CheckSquare, label: "Checklist", desc: "Danh sách việc cần làm" },
                          { type: "bulletlist" as BlockType, icon: ListIcon, label: "Bullet List", desc: "Danh sách dấu đầu dòng" },
                          { type: "callout" as BlockType, icon: MessageSquare, label: "Callout 💡", desc: "Ghi chú nổi bật" },
                          { type: "code" as BlockType, icon: Code, label: "Code Block", desc: "Khối mã nguồn" },
                          { type: "image" as BlockType, icon: ImageIcon, label: "Hình ảnh", desc: "Nhúng từ URL" },
                          { type: "divider" as BlockType, icon: Minus, label: "Divider", desc: "Đường phân cách" },
                        ].map(({ type, icon: Icon, label, desc }) => (
                          <button key={type} onClick={() => addBlock(type)} className="w-full flex items-center gap-2.5 px-2 py-2 hover:bg-gray-50 rounded-lg text-sm transition-colors">
                            <div className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                              <Icon className="w-4 h-4 text-muted-foreground" />
                            </div>
                            <div className="text-left">
                              <p className="font-medium text-foreground">{label}</p>
                              <p className="text-xs text-muted-foreground">{desc}</p>
                            </div>
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ===== DOCUMENTS TAB ===== */}
        {activeTab === "documents" && (
          <motion.div key="documents" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <div className="bg-card rounded-2xl border border-border shadow-playful-sm">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-bold text-foreground">Tài liệu dự án</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {canManage ? "Quản lý và chia sẻ tài liệu cho thành viên" : "Xem và tải xuống tài liệu từ quản lý"}
                    </p>
                  </div>
                  {canManage && (
                    <button
                      onClick={() => setShowUploadModal(true)}
                      className="flex items-center gap-2 px-4 py-2.5 gradient-blue text-white rounded-xl font-medium hover:shadow-playful-sm transition-all border-bold"
                    >
                      <Upload className="w-4 h-4" />
                      Upload tài liệu
                    </button>
                  )}
                </div>

                {projectDocs.length === 0 ? (
                  <div className="text-center py-16 px-4">
                    <div className="w-20 h-20 bg-muted rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <File className="w-10 h-10 text-muted-foreground/40" />
                    </div>
                    <h4 className="text-lg font-semibold text-foreground mb-2">Chưa có tài liệu</h4>
                    <p className="text-sm text-muted-foreground mb-6">
                      {canManage ? "Upload tài liệu đầu tiên cho dự án này" : "Chưa có tài liệu nào được chia sẻ"}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {projectDocs.map((doc) => {
                      const uploader = getUserById(doc.uploadedBy);
                      const fileIcons: Record<DocumentType, string> = {
                        pdf: "📄",
                        doc: "📝",
                        xls: "📊",
                        ppt: "📊",
                        zip: "🗜️",
                        other: "📎",
                      };
                      const fileColors: Record<DocumentType, string> = {
                        pdf: "from-red-500 to-red-600",
                        doc: "from-blue-500 to-blue-600",
                        xls: "from-green-500 to-green-600",
                        ppt: "from-orange-500 to-orange-600",
                        zip: "from-gray-500 to-gray-600",
                        other: "from-purple-500 to-purple-600",
                      };

                      return (
                        <motion.div
                          key={doc.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="group flex items-center gap-4 p-4 border border-border rounded-xl hover:border-primary/30 hover:bg-muted/30 transition-all"
                        >
                          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${fileColors[doc.type]} flex items-center justify-center text-2xl flex-shrink-0`}>
                            {fileIcons[doc.type]}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold text-foreground truncate">{doc.name}</h4>
                            <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                              <span>{doc.size}</span>
                              <span>•</span>
                              <span>{doc.type.toUpperCase()}</span>
                              <span>•</span>
                              <span>Upload bởi {uploader?.name || "Unknown"}</span>
                              <span>•</span>
                              <span>{new Date(doc.uploadedAt).toLocaleDateString("vi-VN")}</span>
                            </div>
                            {doc.description && (
                              <p className="text-sm text-muted-foreground mt-1.5 line-clamp-1">{doc.description}</p>
                            )}
                          </div>
                          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => {
                                // Mock download
                                alert(`Đang tải xuống: ${doc.name}\nURL: ${doc.url}`);
                              }}
                              className="p-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/15 transition-colors"
                              title="Tải xuống"
                            >
                              <Download className="w-4 h-4" />
                            </button>
                            {canManage && (
                              <button
                                onClick={() => {
                                  if (confirm(`Xóa tài liệu "${doc.name}"?`)) {
                                    deleteDocument(doc.id);
                                  }
                                }}
                                className="p-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
                                title="Xóa"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Upload Document Modal */}
      <AnimatePresence>
        {showUploadModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowUploadModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card rounded-2xl shadow-playful-lg max-w-lg w-full overflow-hidden border-bold"
            >
              <div className="gradient-blue p-6 text-white">
                <h3 className="text-xl font-bold">Upload tài liệu mới</h3>
                <p className="text-white/80 text-sm mt-1">Thêm tài liệu để chia sẻ với team</p>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Tên file *</label>
                  <input
                    type="text"
                    value={uploadForm.name}
                    onChange={(e) => setUploadForm({ ...uploadForm, name: e.target.value })}
                    placeholder="VD: Tài liệu kỹ thuật.pdf"
                    className="w-full px-4 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none bg-input-background text-foreground"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Loại file *</label>
                    <select
                      value={uploadForm.type}
                      onChange={(e) => setUploadForm({ ...uploadForm, type: e.target.value as DocumentType })}
                      className="w-full px-4 py-2.5 border border-border rounded-xl bg-input-background focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none text-foreground"
                    >
                      <option value="pdf">📄 PDF</option>
                      <option value="doc">📝 Word</option>
                      <option value="xls">📊 Excel</option>
                      <option value="ppt">📊 PowerPoint</option>
                      <option value="zip">🗜️ ZIP</option>
                      <option value="other">📎 Khác</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Kích thước *</label>
                    <input
                      type="text"
                      value={uploadForm.size}
                      onChange={(e) => setUploadForm({ ...uploadForm, size: e.target.value })}
                      placeholder="VD: 2.5 MB"
                      className="w-full px-4 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none bg-input-background text-foreground"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Mô tả (optional)</label>
                  <textarea
                    value={uploadForm.description}
                    onChange={(e) => setUploadForm({ ...uploadForm, description: e.target.value })}
                    placeholder="Mô tả ngắn gọn về tài liệu..."
                    rows={3}
                    className="w-full px-4 py-2.5 border border-border rounded-xl resize-none focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none bg-input-background text-foreground"
                  />
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 flex items-start gap-2.5">
                  <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-blue-800">
                    <p className="font-medium">Lưu ý:</p>
                    <p className="text-blue-700 mt-0.5">Đây là demo. Trong thực tế, file sẽ được upload lên server/cloud storage.</p>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => {
                      setShowUploadModal(false);
                      setUploadForm({ name: "", type: "pdf", size: "", description: "" });
                    }}
                    className="flex-1 px-4 py-2.5 border border-border rounded-xl font-medium text-foreground hover:bg-muted transition-colors"
                  >
                    Hủy
                  </button>
                  <button
                    onClick={() => {
                      if (!uploadForm.name || !uploadForm.size) {
                        alert("Vui lòng điền đầy đủ thông tin bắt buộc!");
                        return;
                      }
                      createDocument({
                        projectId: project!.id,
                        name: uploadForm.name,
                        type: uploadForm.type,
                        size: uploadForm.size,
                        url: `https://storage.workaday.vn/docs/${Date.now()}-${uploadForm.name}`,
                        uploadedBy: currentUser.id,
                        description: uploadForm.description || undefined,
                      });
                      setShowUploadModal(false);
                      setUploadForm({ name: "", type: "pdf", size: "", description: "" });
                    }}
                    className="flex-1 px-4 py-2.5 gradient-blue text-white rounded-xl font-medium hover:shadow-playful-sm transition-all border-bold"
                  >
                    Upload
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Task Detail Panel */}
      <AnimatePresence>
        {selectedTask && (
          <TaskDetailPanel
            task={selectedTask}
            projectColor={project.color}
            onClose={() => setSelectedTask(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
