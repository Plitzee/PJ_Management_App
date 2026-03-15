import { useState } from "react";
import {
  Clock,
  CheckCircle2,
  AlertCircle,
  Calendar,
  FileText,
  Users,
  TrendingUp,
  Palmtree,
  Bell,
  ChevronRight,
  Timer,
  Zap,
  LayoutDashboard,
} from "lucide-react";
import { motion } from "motion/react";

export function EmployeeDashboard() {
  const [checkedIn, setCheckedIn] = useState(false);
  const currentTime = new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
  const currentDate = new Date().toLocaleDateString("vi-VN", { weekday: "long", year: "numeric", month: "long", day: "numeric" });

  const handleCheckIn = () => {
    setCheckedIn(!checkedIn);
  };

  const todayTasks = [
    { id: 1, title: "Hoàn thiện báo cáo tháng 3", priority: "high", deadline: "14:00" },
    { id: 2, title: "Review code module thanh toán", priority: "medium", deadline: "16:30" },
    { id: 3, title: "Họp team planning sprint 12", priority: "high", deadline: "10:00" },
  ];

  const todayMeetings = [
    { id: 1, title: "Daily Standup", time: "09:00", participants: 8, location: "Google Meet" },
    { id: 2, title: "Sprint Planning", time: "10:00", participants: 12, location: "Phòng họp 301" },
  ];

  const recentNotifications = [
    { id: 1, title: "Đơn nghỉ phép đã được phê duyt", time: "10 phút trước", type: "success" },
    { id: 2, title: "Bạn được giao công việc mới", time: "1 giờ trước", type: "info" },
    { id: 3, title: "Lịch họp đã được cập nhật", time: "2 giờ trước", type: "warning" },
  ];

  const recentDocuments = [
    { id: 1, name: "Quy định làm việc 2026.pdf", date: "7 Mar 2026", type: "pdf" },
    { id: 2, name: "Báo cáo tháng 2.xlsx", date: "5 Mar 2026", type: "excel" },
    { id: 3, name: "Hướng dẫn sử dụng hệ thống.docx", date: "3 Mar 2026", type: "word" },
  ];

  return (
    <div className="max-w-7xl mx-auto my-2">
      {/* Welcome Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-foreground mb-2 flex items-center gap-2 sm:gap-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 gradient-coral rounded-3xl flex items-center justify-center shadow-playful-sm border-bold">
            <LayoutDashboard className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </div>
          Xin chào, Nguyễn Văn A
        </h1>
        <p className="text-muted-foreground font-bold ml-0 sm:ml-[60px] text-sm sm:text-base">{currentDate}</p>
      </div>

      {/* Quick Actions & Check-in Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Check-in Card */}
        <motion.div
          whileHover={{ scale: 1.02, rotate: 1 }}
          className="lg:col-span-1 gradient-coral rounded-3xl p-6 text-white shadow-playful-lg border-bold relative overflow-hidden"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm opacity-90 font-bold">Thời gian hiện tại</p>
              <p className="text-3xl sm:text-4xl font-black font-mono">{currentTime}</p>
            </div>
            <Clock className="w-12 h-12 opacity-80" />
          </div>
          
          <button
            onClick={handleCheckIn}
            className={`w-full py-3 px-4 rounded-2xl font-black transition-all border-bold ${
              checkedIn
                ? "bg-white/30 hover:bg-white/40"
                : "bg-white text-primary hover:scale-105 shadow-playful"
            }`}
          >
            {checkedIn ? "Đã chấm công vào" : "Chấm công vào"}
          </button>

          {checkedIn && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 flex items-center gap-2 text-sm bg-white/20 rounded-2xl p-3 border-2 border-white/30"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span className="font-bold">Bạn đã check-in lúc 08:00</span>
            </motion.div>
          )}

          {/* Attendance Streak */}
          <div className="mt-4 pt-4 border-t-2 border-dashed border-white/30">
            <div className="flex items-center justify-between text-sm">
              <span className="font-bold">Chuỗi đi làm đúng giờ</span>
              <div className="flex items-center gap-1 bg-white/20 px-3 py-1 rounded-full">
                <Zap className="w-4 h-4 text-yellow-300" />
                <span className="font-black font-mono">12 ngày</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <motion.div
            whileHover={{ scale: 1.05, rotate: -2 }}
            className="bg-card rounded-3xl p-6 shadow-playful border-bold relative overflow-hidden"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 gradient-sunshine rounded-2xl flex items-center justify-center border-bold shadow-playful-sm">
                <CheckCircle2 className="w-6 h-6 text-foreground" />
              </div>
            </div>
            <p className="text-3xl font-black text-foreground font-mono">8</p>
            <p className="text-sm text-muted-foreground font-bold">Công việc hôm nay</p>
            <div className="mt-2 flex items-center gap-1 text-xs text-warning font-bold bg-warning/10 px-2 py-1 rounded-full inline-flex">
              <TrendingUp className="w-3 h-3" />
              <span>3 việc ưu tiên cao</span>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, rotate: 2 }}
            className="bg-card rounded-3xl p-6 shadow-playful border-bold relative overflow-hidden"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 gradient-purple rounded-2xl flex items-center justify-center border-bold shadow-playful-sm">
                <Calendar className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-3xl font-black text-foreground font-mono">2</p>
            <p className="text-sm text-muted-foreground font-bold">Cuộc họp hôm nay</p>
            <div className="mt-2 text-xs text-purple font-bold bg-purple/10 px-2 py-1 rounded-full inline-flex">
              <span>Gần nhất: 09:00 AM</span>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, rotate: -2 }}
            className="bg-card rounded-3xl p-6 shadow-playful border-bold relative overflow-hidden"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 gradient-teal rounded-2xl flex items-center justify-center border-bold shadow-playful-sm">
                <Palmtree className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-3xl font-black text-foreground font-mono">12</p>
            <p className="text-sm text-muted-foreground font-bold">Ngày phép còn lại</p>
            <div className="mt-2 text-xs text-success font-bold bg-success/10 px-2 py-1 rounded-full inline-flex">
              <span>Đã dùng: 3 ngày</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Tasks */}
        <div className="lg:col-span-2">
          <div className="bg-card rounded-3xl p-6 shadow-playful-lg border-bold relative overflow-hidden">
            <div className="absolute top-4 right-4 text-3xl opacity-20">✅</div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl sm:text-2xl font-black text-foreground flex items-center gap-2">
                <CheckCircle2 className="w-7 h-7 text-primary" />
                Công việc hôm nay
              </h2>
              <a href="/dashboard/tasks" className="text-sm text-primary hover:text-accent font-black flex items-center gap-1 transition-colors sticker bg-primary/10">
                Xem tất cả <ChevronRight className="w-4 h-4" />
              </a>
            </div>

            <div className="space-y-3">
              {todayTasks.map((task) => (
                <motion.div
                  key={task.id}
                  whileHover={{ x: 4, scale: 1.02 }}
                  className="flex items-center gap-4 p-4 rounded-2xl border-bold hover:shadow-playful transition-all cursor-pointer bg-muted/30"
                >
                  <input
                    type="checkbox"
                    className="w-5 h-5 rounded-lg border-bold text-primary focus:ring-primary cursor-pointer"
                  />
                  <div className="flex-1">
                    <p className="font-bold text-foreground">{task.title}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span
                        className={`text-xs px-3 py-1 rounded-full font-black border-2 ${
                          task.priority === "high"
                            ? "bg-destructive text-white border-foreground"
                            : "bg-warning text-foreground border-foreground"
                        }`}
                      >
                        {task.priority === "high" ? "Ưu tiên cao" : "Trung bình"}
                      </span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1 font-mono font-bold">
                        <Timer className="w-3 h-3" />
                        {task.deadline}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <button className="mt-4 w-full py-3 text-sm text-foreground font-black hover:bg-primary hover:text-white rounded-2xl transition-colors border-bold hover:shadow-playful">
              + Thêm công việc mới
            </button>
          </div>

          {/* Today's Meetings */}
          <div className="mt-6 bg-card rounded-3xl p-6 shadow-playful-lg border-bold relative overflow-hidden">
            <div className="absolute top-4 right-4 text-3xl opacity-20">📞</div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl sm:text-2xl font-black text-foreground flex items-center gap-2">
                <Calendar className="w-7 h-7 text-purple" />
                Lịch họp hôm nay
              </h2>
              <a href="/dashboard/meetings" className="text-sm text-primary hover:text-accent font-black flex items-center gap-1 transition-colors sticker bg-purple/10">
                Xem lịch <ChevronRight className="w-4 h-4" />
              </a>
            </div>

            <div className="space-y-3">
              {todayMeetings.map((meeting) => (
                <motion.div
                  key={meeting.id}
                  whileHover={{ x: 4, scale: 1.02 }}
                  className="flex items-start gap-4 p-4 rounded-2xl border-bold hover:shadow-playful transition-all cursor-pointer bg-muted/30"
                >
                  <div className="w-14 h-14 gradient-purple rounded-2xl flex flex-col items-center justify-center flex-shrink-0 border-bold shadow-playful-sm">
                    <span className="text-lg font-black text-white font-mono">{meeting.time.split(":")[0]}</span>
                    <span className="text-xs text-white/80 font-black font-mono">{meeting.time.split(":")[1]}</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-black text-foreground">{meeting.title}</p>
                    <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground font-bold">
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {meeting.participants} người
                      </span>
                      <span>{meeting.location}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Notifications */}
          <div className="bg-card rounded-3xl p-6 shadow-playful-lg border-bold relative overflow-hidden">
            <div className="absolute top-4 right-4 text-2xl opacity-20">🔔</div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-black text-foreground flex items-center gap-2">
                <Bell className="w-5 h-5 text-primary" />
                Thông báo
              </h3>
              <span className="text-xs text-muted-foreground font-bold sticker bg-secondary text-foreground">Hôm nay</span>
            </div>

            <div className="space-y-3">
              {recentNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className="p-3 rounded-2xl border-2 border-border hover:bg-muted/50 transition-colors cursor-pointer hover:shadow-playful-sm"
                >
                  <p className="text-sm font-bold text-foreground">{notification.title}</p>
                  <p className="text-xs text-muted-foreground mt-1 font-medium">{notification.time}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Documents */}
          <div className="bg-card rounded-3xl p-6 shadow-playful-lg border-bold relative overflow-hidden">
            <div className="absolute top-4 right-4 text-2xl opacity-20">📄</div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-black text-foreground flex items-center gap-2">
                <FileText className="w-5 h-5 text-success" />
                Tài liệu gần đây
              </h3>
              <a href="/dashboard/documents" className="text-xs text-primary hover:text-accent font-black transition-colors">
                Xem tất cả
              </a>
            </div>

            <div className="space-y-3">
              {recentDocuments.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center gap-3 p-3 rounded-2xl hover:bg-muted/50 transition-colors cursor-pointer border-2 border-transparent hover:border-border hover:shadow-playful-sm"
                >
                  <div className="w-10 h-10 gradient-teal rounded-2xl flex items-center justify-center flex-shrink-0 border-bold shadow-playful-sm">
                    <FileText className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-foreground truncate">{doc.name}</p>
                    <p className="text-xs text-muted-foreground font-mono font-medium">{doc.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}