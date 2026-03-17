import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  FileText,
  Send,
  Clock,
  CheckCircle2,
  AlertCircle,
  Eye,
  Plus,
  X as XIcon,
  MessageSquare,
  User,
  Calendar,
  Filter,
} from "lucide-react";
import { useApp, ReportStatus } from "../context/AppContext";

type FilterType = "all" | "pending" | "reviewed" | "approved" | "needs_revision";

export function EmployeeReportsPage() {
  const {
    currentUser,
    reports,
    users,
    projects,
    createReport,
    updateReport,
    getReportsByAuthor,
    getReportsByRecipient,
  } = useApp();

  const isManager = currentUser.role === "admin" || currentUser.role === "manager";

  // Get reports based on role
  const myReports = isManager
    ? getReportsByRecipient(currentUser.id)
    : getReportsByAuthor(currentUser.id);

  const [filter, setFilter] = useState<FilterType>("all");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedReport, setSelectedReport] = useState<string | null>(null);

  const [form, setForm] = useState({
    title: "",
    content: "",
    recipientId: "",
    projectId: "",
  });

  // Get managers for recipient selection
  const managers = users.filter((u) => u.role === "admin" || u.role === "manager");

  // Filter reports
  const filteredReports =
    filter === "all"
      ? myReports
      : myReports.filter((r) => r.status === filter);

  const statusConfig: Record<
    ReportStatus,
    { label: string; color: string; bg: string; icon: React.ElementType }
  > = {
    pending: {
      label: "Chờ duyệt",
      color: "text-warning",
      bg: "bg-warning/15",
      icon: Clock,
    },
    reviewed: {
      label: "Đã xem",
      color: "text-info",
      bg: "bg-info/15",
      icon: Eye,
    },
    approved: {
      label: "Đã duyệt",
      color: "text-success",
      bg: "bg-success/15",
      icon: CheckCircle2,
    },
    needs_revision: {
      label: "Cần chỉnh sửa",
      color: "text-destructive",
      bg: "bg-destructive/15",
      icon: AlertCircle,
    },
  };

  const handleCreateReport = () => {
    if (!form.title || !form.content || !form.recipientId) {
      alert("Vui lòng điền đầy đủ thông tin bắt buộc!");
      return;
    }

    createReport({
      title: form.title,
      content: form.content,
      authorId: currentUser.id,
      recipientId: form.recipientId,
      projectId: form.projectId ? Number(form.projectId) : undefined,
      status: "pending",
    });

    setForm({ title: "", content: "", recipientId: "", projectId: "" });
    setShowCreateModal(false);
  };

  const handleReviewReport = (
    reportId: string,
    status: ReportStatus,
    feedback?: string
  ) => {
    updateReport(reportId, {
      status,
      reviewedAt: new Date().toISOString().split("T")[0],
      feedback,
    });
  };

  const selectedReportData = reports.find((r) => r.id === selectedReport);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-black text-foreground mb-2 flex items-center gap-2 sm:gap-3 tracking-tight">
          <FileText className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
          {isManager ? "Báo cáo từ nhân viên" : "Báo cáo của tôi"}
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base">
          {isManager
            ? "Xem và phản hồi báo cáo từ nhân viên"
            : "Gửi báo cáo công việc cho quản lý"}
        </p>
      </div>

      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div className="flex gap-2 overflow-x-auto pb-1 w-full sm:w-auto">
          {(["all", "pending", "reviewed", "approved", "needs_revision"] as FilterType[]).map(
            (f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all whitespace-nowrap border ${
                  filter === f
                    ? "bg-primary/10 text-primary border-primary/30"
                    : "bg-card text-muted-foreground border-border hover:bg-muted"
                }`}
              >
                {f === "all"
                  ? `Tất cả (${myReports.length})`
                  : `${
                      statusConfig[f as ReportStatus].label
                    } (${myReports.filter((r) => r.status === f).length})`}
              </button>
            )
          )}
        </div>

        {!isManager && (
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 sm:px-6 py-2.5 sm:py-3 gradient-blue text-white rounded-xl hover:shadow-playful-sm transition-all font-medium flex items-center gap-2 text-sm sm:text-base border-bold"
          >
            <Plus className="w-5 h-5" />
            Tạo báo cáo mới
          </button>
        )}
      </div>

      {filteredReports.length === 0 ? (
          <div className="bg-card rounded-2xl border border-border p-8 sm:p-16 text-center shadow-playful-sm">
          <div className="w-20 h-20 bg-muted rounded-2xl flex items-center justify-center mx-auto mb-4">
            <FileText className="w-10 h-10 text-muted-foreground/40" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Chưa có báo cáo
          </h3>
          <p className="text-sm text-muted-foreground">
            {isManager
              ? "Chưa có báo cáo nào từ nhân viên"
              : "Bạn chưa gửi báo cáo nào. Tạo báo cáo đầu tiên ngay!"}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filteredReports.map((report) => {
            const author = users.find((u) => u.id === report.authorId);
            const recipient = users.find((u) => u.id === report.recipientId);
            const project = report.projectId
              ? projects.find((p) => p.id === report.projectId)
              : null;
            const config = statusConfig[report.status];

            return (
              <motion.div
                key={report.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-card rounded-xl border border-border p-5 hover:border-primary/40 hover:shadow-playful-sm transition-all cursor-pointer"
                onClick={() => setSelectedReport(report.id)}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-bold text-foreground text-lg">
                        {report.title}
                      </h3>
                      <span
                        className={`px-3 py-1 ${config.bg} ${config.color} rounded-full text-xs font-semibold flex items-center gap-1.5`}
                      >
                        <config.icon className="w-3.5 h-3.5" />
                        {config.label}
                      </span>
                      {project && (
                        <span className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-xs font-medium">
                          {project.name}
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                      {report.content}
                    </p>

                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5" />
                        <span>
                          {isManager ? `Từ: ${author?.name}` : `Gửi: ${recipient?.name}`}
                        </span>
                      </div>
                      <span>•</span>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>
                          {new Date(report.createdAt).toLocaleDateString("vi-VN")}
                        </span>
                      </div>
                      {report.reviewedAt && (
                        <>
                          <span>•</span>
                          <span className="text-primary font-medium">
                            Đã xem: {new Date(report.reviewedAt).toLocaleDateString("vi-VN")}
                          </span>
                        </>
                      )}
                    </div>

                    {report.feedback && (
                      <div className="mt-3 p-3 bg-info/10 border border-info/30 rounded-lg">
                        <p className="text-xs font-semibold text-info mb-1 flex items-center gap-1.5">
                          <MessageSquare className="w-3.5 h-3.5" />
                          Phản hồi từ quản lý:
                        </p>
                        <p className="text-sm text-foreground">{report.feedback}</p>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      <AnimatePresence>
        {showCreateModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShowCreateModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card rounded-2xl shadow-playful-lg max-w-2xl w-full overflow-hidden max-h-[90vh] overflow-y-auto border-bold"
            >
              <div className="gradient-blue p-6 text-white">
                <h3 className="text-xl font-bold">Tạo báo cáo mới</h3>
                <p className="text-white/80 text-sm mt-1">
                  Gửi báo cáo công việc cho quản lý
                </p>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Tiêu đề báo cáo *
                  </label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="VD: Báo cáo tiến độ tuần 10"
                    className="w-full px-4 py-2.5 border border-border rounded-xl focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none bg-input-background text-foreground"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Gửi đến *
                    </label>
                    <select
                      value={form.recipientId}
                      onChange={(e) =>
                        setForm({ ...form, recipientId: e.target.value })
                      }
                      className="w-full px-4 py-2.5 border border-border rounded-xl bg-input-background focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none text-foreground"
                    >
                      <option value="">Chọn quản lý...</option>
                      {managers.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name} - {m.position}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Dự án (optional)
                    </label>
                    <select
                      value={form.projectId}
                      onChange={(e) =>
                        setForm({ ...form, projectId: e.target.value })
                      }
                      className="w-full px-4 py-2.5 border border-border rounded-xl bg-input-background focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none text-foreground"
                    >
                      <option value="">Không thuộc dự án cụ thể</option>
                      {projects.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Nội dung báo cáo *
                  </label>
                  <textarea
                    value={form.content}
                    onChange={(e) => setForm({ ...form, content: e.target.value })}
                    placeholder="Mô tả chi tiết về công việc đã làm, tiến độ, vấn đề gặp phải..."
                    rows={8}
                    className="w-full px-4 py-2.5 border border-border rounded-xl resize-none focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none bg-input-background text-foreground"
                  />
                </div>

                <div className="bg-warning/10 border border-warning/30 rounded-xl p-3 flex items-start gap-2.5">
                  <AlertCircle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-foreground">
                    <p className="font-medium">Lưu ý:</p>
                    <p className="text-muted-foreground mt-0.5">
                      Báo cáo nên ngắn gọn, súc tích và tập trung vào kết quả công
                      việc.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    onClick={() => {
                      setShowCreateModal(false);
                      setForm({
                        title: "",
                        content: "",
                        recipientId: "",
                        projectId: "",
                      });
                    }}
                    className="flex-1 px-4 py-2.5 border border-border rounded-xl font-medium text-foreground hover:bg-muted transition-colors"
                  >
                    Hủy
                  </button>
                  <button
                    onClick={handleCreateReport}
                    className="flex-1 px-4 py-2.5 gradient-blue text-white rounded-xl font-medium hover:shadow-playful-sm transition-all flex items-center justify-center gap-2 border-bold"
                  >
                    <Send className="w-4 h-4" />
                    Gửi báo cáo
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedReport && selectedReportData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedReport(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card rounded-2xl shadow-playful-lg max-w-3xl w-full overflow-hidden max-h-[90vh] overflow-y-auto border-bold"
            >
              <div className="gradient-blue p-6 text-white relative">
                <button
                  onClick={() => setSelectedReport(null)}
                  className="absolute top-4 right-4 p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
                >
                  <XIcon className="w-5 h-5" />
                </button>
                <div className="flex items-center gap-3 mb-2">
                  <span
                    className={`px-3 py-1 bg-white/20 rounded-full text-xs font-semibold flex items-center gap-1.5`}
                  >
                    {(() => {
                      const C = statusConfig[selectedReportData.status].icon;
                      return <C className="w-3.5 h-3.5" />;
                    })()}
                    {statusConfig[selectedReportData.status].label}
                  </span>
                  {selectedReportData.projectId && (
                    <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-medium">
                      {
                        projects.find((p) => p.id === selectedReportData.projectId)
                          ?.name
                      }
                    </span>
                  )}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold mb-2">
                  {selectedReportData.title}
                </h3>
                <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-white/80">
                  <span>
                    {isManager
                      ? `Từ: ${
                          users.find((u) => u.id === selectedReportData.authorId)
                            ?.name
                        }`
                      : `Gửi: ${
                          users.find((u) => u.id === selectedReportData.recipientId)
                            ?.name
                        }`}
                  </span>
                  <span>•</span>
                  <span>
                    {new Date(selectedReportData.createdAt).toLocaleDateString(
                      "vi-VN"
                    )}
                  </span>
                </div>
              </div>

              <div className="p-6 space-y-6">
                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                    Nội dung báo cáo
                  </h4>
                  <div className="bg-muted/50 rounded-xl p-4 text-foreground leading-relaxed whitespace-pre-wrap">
                    {selectedReportData.content}
                  </div>
                </div>

                {selectedReportData.feedback && (
                  <div>
                    <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                      Phản hồi từ quản lý
                    </h4>
                    <div className="bg-info/10 border border-info/30 rounded-xl p-4">
                      <p className="text-foreground leading-relaxed whitespace-pre-wrap">
                        {selectedReportData.feedback}
                      </p>
                      {selectedReportData.reviewedAt && (
                        <p className="text-xs text-info mt-3">
                          Phản hồi lúc:{" "}
                          {new Date(
                            selectedReportData.reviewedAt
                          ).toLocaleDateString("vi-VN")}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {isManager && selectedReportData.status === "pending" && (
                  <div className="border-t pt-6">
                    <h4 className="text-sm font-semibold text-foreground mb-3">
                      Phản hồi báo cáo
                    </h4>
                    <textarea
                      id="feedback-input"
                      placeholder="Nhập phản hồi của bạn..."
                      rows={4}
                      className="w-full px-4 py-2.5 border border-border rounded-xl resize-none focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none mb-3 bg-input-background text-foreground"
                    />
                    <div className="flex flex-col sm:flex-row gap-2">
                      <button
                        onClick={() => {
                          const feedback = (
                            document.getElementById(
                              "feedback-input"
                            ) as HTMLTextAreaElement
                          )?.value;
                          handleReviewReport(
                            selectedReport,
                            "approved",
                            feedback || "Đã duyệt"
                          );
                          setSelectedReport(null);
                        }}
                        className="flex-1 px-4 py-2.5 bg-green-500 text-white rounded-xl font-medium hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        Duyệt báo cáo
                      </button>
                      <button
                        onClick={() => {
                          const feedback = (
                            document.getElementById(
                              "feedback-input"
                            ) as HTMLTextAreaElement
                          )?.value;
                          if (!feedback) {
                            alert("Vui lòng nhập lý do cần chỉnh sửa!");
                            return;
                          }
                          handleReviewReport(
                            selectedReport,
                            "needs_revision",
                            feedback
                          );
                          setSelectedReport(null);
                        }}
                        className="flex-1 px-4 py-2.5 bg-destructive text-white rounded-xl font-medium hover:bg-destructive/90 transition-colors flex items-center justify-center gap-2"
                      >
                        <AlertCircle className="w-4 h-4" />
                        Yêu cầu chỉnh sửa
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
