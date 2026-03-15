import { TrendingUp, Users, AlertTriangle, Clock, Calendar, CheckCircle2, XCircle, Palmtree, BarChart3 } from "lucide-react";
import { motion } from "motion/react";

export function ManagerDashboard() {
  const teamStats = [
    { label: "Tổng nhân viên", value: 24, change: "+2", icon: Users, color: "blue" },
    { label: "Đang làm việc", value: 22, change: "", icon: CheckCircle2, color: "green" },
    { label: "Đang nghỉ phép", value: 2, change: "", icon: Palmtree, color: "orange" },
    { label: "Task sắp trễ", value: 5, change: "-3", icon: AlertTriangle, color: "red" },
  ];

  const overdueTasks = [
    { name: "Hoàn thiện module thanh toán", assignee: "Trần Thị B", dueDate: "6 Mar", status: "danger" },
    { name: "Review thiết kế giao diện", assignee: "Lê Văn C", dueDate: "6 Mar", status: "danger" },
    { name: "Viết tài liệu API", assignee: "Phạm Thị D", dueDate: "7 Mar", status: "warning" },
  ];

  const attendanceIssues = [
    { name: "Nguyễn Văn E", issue: "Chưa chấm công vào", time: "08:45" },
    { name: "Hoàng Thị F", issue: "Đi muộn", time: "09:15" },
  ];

  const onLeave = [
    { name: "Trần Văn G", reason: "Nghỉ phép năm", duration: "7-9 Mar", status: "approved" },
    { name: "Lê Thị H", reason: "Nghỉ ốm", duration: "7 Mar", status: "approved" },
  ];

  const upcomingMeetings = [
    { title: "Review Sprint 12", time: "10:00", attendees: 8 },
    { title: "1-on-1 với CEO", time: "14:00", attendees: 2 },
    { title: "Team Building Planning", time: "16:00", attendees: 5 },
  ];

  const projectProgress = [
    { name: "Website Redesign", progress: 75, team: 6, deadline: "15 Mar" },
    { name: "Mobile App v2.0", progress: 45, team: 8, deadline: "30 Mar" },
    { name: "API Integration", progress: 90, team: 4, deadline: "10 Mar" },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
          Dashboard Quản lý 📊
        </h1>
        <p className="text-gray-600 text-sm sm:text-base">Tổng quan về team và dự án của bạn</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
        {teamStats.map((stat, index) => {
          const Icon = stat.icon;
          const colorClasses = {
            blue: "bg-blue-100 text-blue-600",
            green: "bg-green-100 text-green-600",
            orange: "bg-orange-100 text-orange-600",
            red: "bg-red-100 text-red-600",
          };

          return (
            <motion.div
              key={index}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-xl p-6 shadow-lg border border-gray-100"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorClasses[stat.color as keyof typeof colorClasses]}`}>
                  <Icon className="w-6 h-6" />
                </div>
                {stat.change && (
                  <span className={`text-xs font-semibold ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.change}
                  </span>
                )}
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 mb-6">
        {/* Project Progress */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <BarChart3 className="w-6 h-6 text-teal-600" />
                Tiến độ dự án
              </h2>
              <a href="/dashboard/projects" className="text-sm text-teal-600 hover:text-teal-700 font-medium">
                Xem tất cả →
              </a>
            </div>

            <div className="space-y-5">
              {projectProgress.map((project, index) => (
                <div key={index} className="border border-gray-200 rounded-xl p-4 hover:border-teal-300 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-gray-900">{project.name}</h3>
                      <p className="text-xs text-gray-500 mt-1">
                        {project.team} thành viên · Deadline: {project.deadline}
                      </p>
                    </div>
                    <span className="text-xl sm:text-2xl font-bold text-teal-600">{project.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${project.progress}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className={`h-2.5 rounded-full ${
                        project.progress >= 75 ? "bg-green-500" : project.progress >= 50 ? "bg-yellow-500" : "bg-orange-500"
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Meetings */}
          <div className="mt-6 bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <Calendar className="w-6 h-6 text-purple-600" />
                Lịch họp hôm nay
              </h2>
            </div>

            <div className="space-y-3">
              {upcomingMeetings.map((meeting, index) => (
                <div key={index} className="flex items-center gap-4 p-4 rounded-xl border border-gray-200 hover:shadow-md transition-all">
                  <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-purple-700">{meeting.time}</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{meeting.title}</p>
                    <p className="text-xs text-gray-500 mt-1">{meeting.attendees} người tham gia</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar - Issues & Alerts */}
        <div className="space-y-6">
          {/* Overdue Tasks */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center gap-2 mb-5">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              <h3 className="font-bold text-gray-900">Task sắp trễ hạn</h3>
            </div>

            <div className="space-y-3">
              {overdueTasks.map((task, index) => (
                <div key={index} className="p-3 rounded-lg border border-red-100 bg-red-50/30">
                  <p className="text-sm font-medium text-gray-900 mb-1">{task.name}</p>
                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <span>{task.assignee}</span>
                    <span className={`px-2 py-1 rounded-full font-semibold ${
                      task.status === "danger" ? "bg-red-100 text-red-700" : "bg-orange-100 text-orange-700"
                    }`}>
                      {task.dueDate}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Attendance Issues */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center gap-2 mb-5">
              <Clock className="w-5 h-5 text-orange-600" />
              <h3 className="font-bold text-gray-900">Chấm công hôm nay</h3>
            </div>

            <div className="space-y-3">
              {attendanceIssues.map((item, index) => (
                <div key={index} className="p-3 rounded-lg border border-orange-100 bg-orange-50/30">
                  <p className="text-sm font-medium text-gray-900 mb-1">{item.name}</p>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-orange-700">{item.issue}</span>
                    <span className="text-gray-600">{item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* On Leave */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center gap-2 mb-5">
              <Palmtree className="w-5 h-5 text-green-600" />
              <h3 className="font-bold text-gray-900">Đang nghỉ phép</h3>
            </div>

            <div className="space-y-3">
              {onLeave.map((item, index) => (
                <div key={index} className="p-3 rounded-lg border border-green-100 bg-green-50/30">
                  <p className="text-sm font-medium text-gray-900 mb-1">{item.name}</p>
                  <p className="text-xs text-gray-600 mb-2">{item.reason}</p>
                  <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full font-semibold">
                    {item.duration}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats Summary */}
      <div className="bg-gradient-to-r from-teal-500 to-blue-600 rounded-2xl p-6 text-white shadow-xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          <div>
            <p className="text-sm opacity-90 mb-1">Hiệu suất team</p>
            <p className="text-2xl sm:text-3xl font-bold">87%</p>
            <p className="text-xs opacity-80 mt-1">↑ 5% so với tuần trước</p>
          </div>
          <div>
            <p className="text-sm opacity-90 mb-1">Task hoàn thành</p>
            <p className="text-2xl sm:text-3xl font-bold">142</p>
            <p className="text-xs opacity-80 mt-1">Tháng này</p>
          </div>
          <div>
            <p className="text-sm opacity-90 mb-1">Chấm công đúng giờ</p>
            <p className="text-2xl sm:text-3xl font-bold">92%</p>
            <p className="text-xs opacity-80 mt-1">Tháng này</p>
          </div>
          <div>
            <p className="text-sm opacity-90 mb-1">Dự án đang chạy</p>
            <p className="text-2xl sm:text-3xl font-bold">3</p>
            <p className="text-xs opacity-80 mt-1">2 dự án sắp hoàn thành</p>
          </div>
        </div>
      </div>
    </div>
  );
}