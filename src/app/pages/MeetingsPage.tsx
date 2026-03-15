import { useState } from "react";
import { Calendar, Plus, Video, MapPin, Users, Clock } from "lucide-react";
import { motion } from "motion/react";

interface Meeting {
  id: number;
  title: string;
  date: string;
  time: string;
  duration: string;
  location: string;
  type: "online" | "offline";
  attendees: number;
  organizer: string;
}

export function MeetingsPage() {
  const todayMeetings: Meeting[] = [
    {
      id: 1,
      title: "Daily Standup",
      date: "7 Mar 2026",
      time: "09:00",
      duration: "15 phút",
      location: "Google Meet",
      type: "online",
      attendees: 8,
      organizer: "Nguyễn Văn A",
    },
    {
      id: 2,
      title: "Sprint Planning",
      date: "7 Mar 2026",
      time: "10:00",
      duration: "2 giờ",
      location: "Phòng họp 301",
      type: "offline",
      attendees: 12,
      organizer: "Trần Thị B",
    },
    {
      id: 3,
      title: "Client Meeting",
      date: "7 Mar 2026",
      time: "14:00",
      duration: "1 giờ",
      location: "Zoom",
      type: "online",
      attendees: 5,
      organizer: "Lê Văn C",
    },
  ];

  const upcomingMeetings: Meeting[] = [
    {
      id: 4,
      title: "Weekly Review",
      date: "10 Mar 2026",
      time: "15:00",
      duration: "1 giờ",
      location: "Google Meet",
      type: "online",
      attendees: 10,
      organizer: "Phạm Thị D",
    },
    {
      id: 5,
      title: "Team Building Planning",
      date: "12 Mar 2026",
      time: "10:00",
      duration: "1.5 giờ",
      location: "Phòng họp 201",
      type: "offline",
      attendees: 15,
      organizer: "Hoàng Văn E",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2 flex items-center gap-2 sm:gap-3">
          <Calendar className="w-6 h-6 sm:w-8 sm:h-8 text-teal-600" />
          Lịch họp
        </h1>
        <p className="text-gray-600 text-sm sm:text-base">Quản lý và theo dõi các cuộc họp</p>
      </div>

      {/* Action Button */}
      <div className="mb-6">
        <button className="px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-teal-500 to-blue-600 text-white rounded-xl hover:shadow-lg transition-all font-medium flex items-center gap-2 text-sm sm:text-base">
          <Plus className="w-5 h-5" />
          Tạo lịch họp mới
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Meetings */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Hôm nay - 7 Mar 2026</h2>

            <div className="space-y-4">
              {todayMeetings.map((meeting, index) => (
                <motion.div
                  key={meeting.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 4 }}
                  className="flex flex-col sm:flex-row gap-3 sm:gap-4 p-4 rounded-xl border-2 border-gray-200 hover:border-teal-300 hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex flex-col items-center justify-center text-white flex-shrink-0">
                    <span className="text-xl font-bold">{meeting.time.split(":")[0]}</span>
                    <span className="text-xs">{meeting.time.split(":")[1]}</span>
                  </div>

                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 mb-2">{meeting.title}</h3>
                    <div className="space-y-1 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>{meeting.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {meeting.type === "online" ? (
                          <Video className="w-4 h-4" />
                        ) : (
                          <MapPin className="w-4 h-4" />
                        )}
                        <span>{meeting.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        <span>{meeting.attendees} người tham gia</span>
                      </div>
                    </div>
                  </div>

                  {meeting.type === "online" && (
                    <button className="px-4 py-2 bg-teal-100 text-teal-700 rounded-lg hover:bg-teal-200 font-medium transition-colors h-fit self-start">
                      Tham gia
                    </button>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Upcoming Meetings */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Sắp tới</h2>

            <div className="space-y-4">
              {upcomingMeetings.map((meeting, index) => (
                <motion.div
                  key={meeting.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-3 sm:gap-4 p-4 rounded-xl border border-gray-200 hover:border-teal-300 hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="w-16 h-16 bg-gray-100 rounded-xl flex flex-col items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-gray-900">{meeting.date.split(" ")[0]}</span>
                    <span className="text-xs text-gray-600">{meeting.date.split(" ")[1]}</span>
                  </div>

                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 mb-2">{meeting.title}</h3>
                    <div className="space-y-1 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>{meeting.time} - {meeting.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {meeting.type === "online" ? (
                          <Video className="w-4 h-4" />
                        ) : (
                          <MapPin className="w-4 h-4" />
                        )}
                        <span>{meeting.location}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Calendar Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4">Tháng 3, 2026</h3>
            
            {/* Simple Calendar Grid */}
            <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center">
              {["CN", "T2", "T3", "T4", "T5", "T6", "T7"].map((day) => (
                <div key={day} className="text-xs font-semibold text-gray-600 py-2">
                  {day}
                </div>
              ))}
              
              {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                <div
                  key={day}
                  className={`py-2 text-sm rounded-lg ${
                    day === 7
                      ? "bg-gradient-to-br from-teal-500 to-blue-600 text-white font-bold"
                      : day === 10 || day === 12
                      ? "bg-purple-100 text-purple-700 font-semibold"
                      : "text-gray-700 hover:bg-gray-100"
                  } cursor-pointer transition-colors`}
                >
                  {day}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4">Thống kê</h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Cuộc họp tuần này</span>
                  <span className="font-bold text-gray-900">8</span>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Tổng thời gian</span>
                  <span className="font-bold text-gray-900">12.5h</span>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Trung bình/ngày</span>
                  <span className="font-bold text-gray-900">2.5h</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
