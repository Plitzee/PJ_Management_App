import { useState } from "react";
import { Clock, Calendar, CheckCircle2, XCircle, AlertCircle, TrendingUp, Award, Zap, Coffee } from "lucide-react";
import { motion } from "motion/react";

interface AttendanceRecord {
  date: string;
  checkIn: string;
  checkOut: string;
  status: "ontime" | "late" | "absent" | "leave";
  workHours: string;
}

export function AttendancePage() {
  const [checkedIn, setCheckedIn] = useState(false);
  const [checkInTime, setCheckInTime] = useState<string | null>(null);

  const handleCheckIn = () => {
    const now = new Date();
    setCheckInTime(now.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }));
    setCheckedIn(true);
  };

  const handleCheckOut = () => {
    setCheckedIn(false);
  };

  const currentTime = new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
  const currentDate = new Date().toLocaleDateString("vi-VN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  const attendanceHistory: AttendanceRecord[] = [
    { date: "7 Mar 2026", checkIn: "08:00", checkOut: "17:30", status: "ontime", workHours: "9h 30m" },
    { date: "6 Mar 2026", checkIn: "08:15", checkOut: "17:45", status: "late", workHours: "9h 30m" },
    { date: "5 Mar 2026", checkIn: "07:55", checkOut: "17:30", status: "ontime", workHours: "9h 35m" },
    { date: "4 Mar 2026", checkIn: "08:00", checkOut: "17:30", status: "ontime", workHours: "9h 30m" },
    { date: "3 Mar 2026", checkIn: "-", checkOut: "-", status: "leave", workHours: "-" },
    { date: "2 Mar 2026", checkIn: "08:00", checkOut: "17:30", status: "ontime", workHours: "9h 30m" },
    { date: "1 Mar 2026", checkIn: "08:05", checkOut: "17:30", status: "late", workHours: "9h 25m" },
  ];

  const monthStats = {
    totalDays: 20,
    onTime: 15,
    late: 3,
    absent: 0,
    leave: 2,
    avgWorkHours: "9h 28m",
  };

  const statusConfig = {
    ontime: { label: "Đúng giờ", icon: CheckCircle2, color: "text-success", bg: "bg-success/20", border: "border-success" },
    late: { label: "Đi muộn", icon: AlertCircle, color: "text-warning", bg: "bg-warning/20", border: "border-warning" },
    absent: { label: "Vắng mặt", icon: XCircle, color: "text-destructive", bg: "bg-destructive/20", border: "border-destructive" },
    leave: { label: "Nghỉ phép", icon: Calendar, color: "text-info", bg: "bg-info/20", border: "border-info" },
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6 sm:mb-8 relative">
        <div className="absolute -top-2 -left-2 text-3xl">⏰</div>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-foreground flex items-center gap-2 sm:gap-3 mb-2">
          <div className="w-10 h-10 sm:w-12 sm:h-12 gradient-teal rounded-3xl flex items-center justify-center shadow-playful-lg border-bold wobble">
            <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </div>
          Chấm công
        </h1>
        <p className="text-muted-foreground ml-0 sm:ml-[60px] font-bold text-sm sm:text-base">{currentDate}</p>
      </div>

      {/* Check-in Card & Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Check-in Card */}
        <motion.div
          whileHover={{ scale: 1.02, rotate: -1 }}
          className="lg:col-span-2 gradient-coral rounded-3xl p-5 sm:p-8 text-white shadow-playful-xl border-bold relative overflow-hidden"
        >
          <div className="absolute top-4 right-4 text-3xl sm:text-5xl opacity-30">🕐</div>
          <div className="absolute bottom-4 left-4 text-2xl sm:text-4xl opacity-20">☀️</div>
          
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-sm opacity-90 font-bold mb-1">Thời gian hiện tại</p>
              <p className="text-3xl sm:text-5xl font-black font-mono">{currentTime}</p>
            </div>
            <div className="w-16 h-16 bg-white/20 rounded-3xl flex items-center justify-center backdrop-blur-sm border-2 border-white/30">
              <Clock className="w-8 h-8" />
            </div>
          </div>

          {checkedIn ? (
            <div className="space-y-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 border-2 border-white/30">
                <div className="flex items-center gap-3 mb-2">
                  <CheckCircle2 className="w-6 h-6" />
                  <span className="font-black text-lg">Đã check-in lúc {checkInTime}</span>
                </div>
                <p className="text-sm opacity-90 font-bold">Bạn đã bắt đầu ngày làm việc. Chúc bạn làm việc hiệu quả! 🚀</p>
              </div>

              <button
                onClick={handleCheckOut}
                className="w-full py-4 bg-white text-primary rounded-2xl font-black text-lg hover:scale-105 transition-all shadow-playful-lg border-bold"
              >
                Check-out ngay
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-white/90 font-bold mb-4">
                Bắt đầu ngày làm việc mới bằng cách check-in. Hãy có một ngày tuyệt vời!
              </p>
              
              <button
                onClick={handleCheckIn}
                className="w-full py-4 bg-white text-primary rounded-2xl font-black text-lg hover:scale-105 transition-all shadow-playful-lg border-bold"
              >
                ✨ Check-in ngay
              </button>
            </div>
          )}

          {/* Streak */}
          <div className="mt-6 pt-6 border-t-2 border-dashed border-white/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-300" />
                <span className="font-bold">Chuỗi đi làm đúng giờ</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border-2 border-white/30">
                <span className="text-2xl font-black font-mono">12</span>
                <span className="font-bold">ngày</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <div className="space-y-4">
          <motion.div
            whileHover={{ scale: 1.05, rotate: 2 }}
            className="bg-card rounded-3xl p-6 shadow-playful border-bold relative overflow-hidden"
          >
            <div className="absolute top-3 right-3 text-3xl opacity-20">📊</div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 gradient-green rounded-2xl flex items-center justify-center shadow-playful-sm border-bold">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-black uppercase">Tháng này</p>
                <p className="text-2xl font-black text-foreground font-mono">{monthStats.totalDays}</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground font-bold">Tổng ngày làm việc</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, rotate: -2 }}
            className="bg-card rounded-3xl p-6 shadow-playful border-bold relative overflow-hidden"
          >
            <div className="absolute top-3 right-3 text-3xl opacity-20">⏱️</div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 gradient-sunshine rounded-2xl flex items-center justify-center shadow-playful-sm border-bold">
                <Clock className="w-6 h-6 text-foreground" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-black uppercase">TB Giờ làm</p>
                <p className="text-2xl font-black text-foreground font-mono">{monthStats.avgWorkHours}</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground font-bold">Trung bình mỗi ngày</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, rotate: 2 }}
            className="bg-card rounded-3xl p-6 shadow-playful border-bold relative overflow-hidden"
          >
            <div className="absolute top-3 right-3 text-3xl opacity-20">🏆</div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 gradient-purple rounded-2xl flex items-center justify-center shadow-playful-sm border-bold">
                <Award className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-black uppercase">Đúng giờ</p>
                <p className="text-2xl font-black text-foreground font-mono">{monthStats.onTime}</p>
              </div>
            </div>
            <p className="text-sm text-success font-bold">✨ Xuất sắc!</p>
          </motion.div>
        </div>
      </div>

      {/* Month Overview Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-6">
        {[
          { label: "Đúng giờ", value: monthStats.onTime, icon: CheckCircle2, gradient: "gradient-green", emoji: "✅" },
          { label: "Đi muộn", value: monthStats.late, icon: AlertCircle, gradient: "gradient-orange", emoji: "⚠️" },
          { label: "Vắng mặt", value: monthStats.absent, icon: XCircle, gradient: "gradient-coral", emoji: "❌" },
          { label: "Nghỉ phép", value: monthStats.leave, icon: Calendar, gradient: "gradient-blue", emoji: "🌴" },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            whileHover={{ scale: 1.05, rotate: -2 }}
            className="bg-card rounded-3xl p-4 sm:p-5 border-bold shadow-playful relative overflow-hidden"
          >
            <div className="absolute top-2 right-2 text-2xl opacity-20">{stat.emoji}</div>
            <div className={`w-10 h-10 ${stat.gradient} rounded-2xl flex items-center justify-center mb-3 shadow-playful-sm border-bold`}>
              <stat.icon className="w-5 h-5 text-white" />
            </div>
            <p className="text-2xl sm:text-3xl font-black text-foreground font-mono mb-1">{stat.value}</p>
            <p className="text-xs text-muted-foreground font-black uppercase">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Attendance History */}
      <div className="bg-card rounded-3xl shadow-playful-lg border-bold overflow-hidden">
        <div className="p-6 border-b-2 border-dashed border-border bg-gradient-sunshine/20">
          <h2 className="font-black text-foreground text-xl flex items-center gap-2">
            <Calendar className="w-6 h-6 text-primary" />
            Lịch sử chấm công 📅
          </h2>
          <p className="text-sm text-muted-foreground mt-1 font-bold">Chi tiết chấm công 7 ngày gần nhất</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50 border-b-2 border-border">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-black text-muted-foreground uppercase tracking-wider">Ngày</th>
                <th className="px-6 py-4 text-left text-xs font-black text-muted-foreground uppercase tracking-wider">Check-in</th>
                <th className="px-6 py-4 text-left text-xs font-black text-muted-foreground uppercase tracking-wider">Check-out</th>
                <th className="px-6 py-4 text-left text-xs font-black text-muted-foreground uppercase tracking-wider">Giờ làm</th>
                <th className="px-6 py-4 text-left text-xs font-black text-muted-foreground uppercase tracking-wider">Trạng thái</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-dashed divide-border">
              {attendanceHistory.map((record, i) => {
                const config = statusConfig[record.status];
                const StatusIcon = config.icon;

                return (
                  <motion.tr
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ backgroundColor: "rgba(255, 127, 110, 0.05)" }}
                    className="transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="font-black text-foreground">{record.date}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="font-mono font-bold text-foreground">{record.checkIn}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="font-mono font-bold text-foreground">{record.checkOut}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="font-mono font-bold text-foreground">{record.workHours}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black border-2 ${config.bg} ${config.color} ${config.border}`}>
                        <StatusIcon className="w-3.5 h-3.5" />
                        {config.label}
                      </span>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Achievement Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-6 gradient-purple rounded-3xl p-6 shadow-playful-xl border-bold relative overflow-hidden"
      >
        <div className="absolute top-4 right-4 text-4xl sm:text-6xl opacity-20">🏆</div>
        <div className="absolute bottom-4 left-4 text-2xl sm:text-4xl opacity-20">⭐</div>
        
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 bg-white/20 rounded-3xl flex items-center justify-center backdrop-blur-sm border-2 border-white/30 flex-shrink-0">
            <Award className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1 text-white">
            <h3 className="font-black text-xl mb-2">Thành tích xuất sắc! 🎉</h3>
            <p className="font-bold opacity-90 mb-3">
              Bạn đã duy trì chuỗi chấm công đúng giờ 12 ngày liên tiếp. Tiếp tục phát huy nhé!
            </p>
            <div className="flex items-center gap-3">
              <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border-2 border-white/30 font-black">
                <Zap className="w-4 h-4 inline mr-1" />
                Streak: 12 ngày
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border-2 border-white/30 font-black">
                <Coffee className="w-4 h-4 inline mr-1" />
                Keep going!
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
