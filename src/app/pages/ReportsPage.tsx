import { BarChart3, TrendingUp, Users, Clock, Download, Calendar } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import { motion } from "motion/react";

export function ReportsPage() {
  const taskProgressData = [
    { name: "T2", completed: 12, pending: 5 },
    { name: "T3", completed: 15, pending: 4 },
    { name: "T4", completed: 10, pending: 6 },
    { name: "T5", completed: 18, pending: 3 },
    { name: "T6", completed: 14, pending: 7 },
    { name: "T7", completed: 16, pending: 2 },
    { name: "CN", completed: 8, pending: 1 },
  ];

  const teamPerformanceData = [
    { name: "Kỹ thuật", performance: 87 },
    { name: "Thiết kế", performance: 92 },
    { name: "Marketing", performance: 78 },
    { name: "Nhân sự", performance: 85 },
  ];

  const attendanceData = [
    { name: "Đúng giờ", value: 75, color: "#10b981", id: "ontime" },
    { name: "Đi muộn", value: 15, color: "#f59e0b", id: "late" },
    { name: "Nghỉ phép", value: 10, color: "#3b82f6", id: "leave" },
  ];

  const workHoursData = [
    { day: "T2", hours: 9.5 },
    { day: "T3", hours: 9.2 },
    { day: "T4", hours: 8.8 },
    { day: "T5", hours: 9.7 },
    { day: "T6", hours: 9.3 },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2 flex items-center gap-2 sm:gap-3">
          <BarChart3 className="w-6 h-6 sm:w-8 sm:h-8 text-teal-600" />
          Báo cáo & Thống kê
        </h1>
        <p className="text-gray-600 text-sm sm:text-base">Tổng quan về hiệu suất làm việc và chấm công</p>
      </div>

      {/* Date Filter */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div className="flex gap-2 overflow-x-auto pb-1">
          <button className="px-4 py-2 bg-teal-100 text-teal-700 rounded-lg font-medium border-2 border-teal-300 whitespace-nowrap">
            Tuần này
          </button>
          <button className="px-4 py-2 bg-white text-gray-600 rounded-lg font-medium hover:bg-gray-50 whitespace-nowrap">
            Tháng này
          </button>
          <button className="px-4 py-2 bg-white text-gray-600 rounded-lg font-medium hover:bg-gray-50 whitespace-nowrap">
            Quý này
          </button>
        </div>

        <button className="px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-teal-500 to-blue-600 text-white rounded-xl hover:shadow-lg transition-all font-medium flex items-center gap-2 text-sm sm:text-base">
          <Download className="w-5 h-5" />
          Xuất báo cáo
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 mb-6 sm:mb-8">
        <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-xl p-4 sm:p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-blue-600" />
            </div>
            <span className="text-sm text-green-600 font-semibold">↑ 12%</span>
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">142</p>
          <p className="text-sm text-gray-600">Công việc hoàn thành</p>
        </motion.div>

        <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-xl p-4 sm:p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <span className="text-sm text-green-600 font-semibold">↑ 5%</span>
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">87%</p>
          <p className="text-sm text-gray-600">Hiệu suất trung bình</p>
        </motion.div>

        <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-xl p-4 sm:p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <span className="text-sm text-green-600 font-semibold">↑ 8%</span>
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">92%</p>
          <p className="text-sm text-gray-600">Tỷ lệ chấm công đúng giờ</p>
        </motion.div>

        <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-xl p-4 sm:p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-orange-600" />
            </div>
            <span className="text-sm text-gray-500">→ 0%</span>
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">9.3h</p>
          <p className="text-sm text-gray-600">Giờ làm trung bình/ngày</p>
        </motion.div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Task Progress Chart */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Tiến độ công việc tuần này</h2>
            <Calendar className="w-5 h-5 text-gray-400" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={taskProgressData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Bar dataKey="completed" fill="#10b981" radius={[8, 8, 0, 0]} />
              <Bar dataKey="pending" fill="#f59e0b" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex items-center justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Hoàn thành</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Đang làm</span>
            </div>
          </div>
        </div>

        {/* Team Performance */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Hiệu suất theo phòng ban</h2>
            <TrendingUp className="w-5 h-5 text-gray-400" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={teamPerformanceData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis type="number" stroke="#6b7280" />
              <YAxis dataKey="name" type="category" stroke="#6b7280" />
              <Tooltip />
              <Bar dataKey="performance" fill="#14b8a6" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Distribution */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Phân bố chấm công tháng này</h2>
            <Clock className="w-5 h-5 text-gray-400" />
          </div>
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={attendanceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {attendanceData.map((entry) => (
                    <Cell key={`cell-${entry.id}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center gap-6 mt-4">
            {attendanceData.map((item) => (
              <div key={`legend-${item.id}`} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                <span className="text-sm text-gray-600">{item.name}: {item.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Work Hours Trend */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Xu hướng giờ làm việc</h2>
            <TrendingUp className="w-5 h-5 text-gray-400" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={workHoursData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" stroke="#6b7280" />
              <YAxis stroke="#6b7280" domain={[8, 10]} />
              <Tooltip />
              <Line type="monotone" dataKey="hours" stroke="#6366f1" strokeWidth={3} dot={{ fill: "#6366f1", r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
          <div className="mt-4 text-center">
            <p className="text-sm text-gray-600">
              Mục tiêu: <span className="font-semibold text-gray-900">9h/ngày</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}