import { useState } from "react";
import { Palmtree, Plus, Calendar, Clock, Check, X, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface LeaveRequest {
  id: number;
  type: string;
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: "pending" | "approved" | "rejected";
  submittedDate: string;
}

export function LeavePage() {
  const [showNewRequest, setShowNewRequest] = useState(false);

  const leaveBalance = {
    total: 15,
    used: 3,
    remaining: 12,
    pending: 2,
  };

  const leaveRequests: LeaveRequest[] = [
    {
      id: 1,
      type: "Nghỉ phép năm",
      startDate: "15 Mar 2026",
      endDate: "17 Mar 2026",
      days: 3,
      reason: "Về quê ăn Tết",
      status: "pending",
      submittedDate: "5 Mar 2026",
    },
    {
      id: 2,
      type: "Nghỉ phép năm",
      startDate: "3 Mar 2026",
      endDate: "3 Mar 2026",
      days: 1,
      reason: "Việc gia đình",
      status: "approved",
      submittedDate: "1 Mar 2026",
    },
    {
      id: 3,
      type: "Nghỉ ốm",
      startDate: "25 Feb 2026",
      endDate: "26 Feb 2026",
      days: 2,
      reason: "Bị cảm",
      status: "approved",
      submittedDate: "24 Feb 2026",
    },
  ];

  const statusConfig = {
    pending: { label: "Chờ duyệt", icon: Clock, color: "yellow" },
    approved: { label: "Đã duyệt", icon: Check, color: "green" },
    rejected: { label: "Từ chối", icon: X, color: "red" },
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2 flex items-center gap-2 sm:gap-3">
          <Palmtree className="w-6 h-6 sm:w-8 sm:h-8 text-teal-600" />
          Quản lý nghỉ phép
        </h1>
        <p className="text-gray-600 text-sm sm:text-base">Xin nghỉ phép và theo dõi trạng thái đơn</p>
      </div>

      {/* Leave Balance Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 mb-6 sm:mb-8">
        <motion.div whileHover={{ scale: 1.02 }} className="bg-gradient-to-br from-teal-500 to-blue-600 rounded-xl p-4 sm:p-6 text-white shadow-xl">
          <p className="text-sm opacity-90 mb-1">Tổng ngày phép</p>
          <p className="text-2xl sm:text-4xl font-bold mb-2">{leaveBalance.total}</p>
          <p className="text-xs opacity-80">Phép năm 2026</p>
        </motion.div>

        <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-xl p-4 sm:p-6 shadow-lg border border-gray-100">
          <p className="text-sm text-gray-600 mb-1">Đã sử dụng</p>
          <p className="text-2xl sm:text-4xl font-bold text-orange-600 mb-2">{leaveBalance.used}</p>
          <p className="text-xs text-gray-500">Từ đầu năm</p>
        </motion.div>

        <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-xl p-4 sm:p-6 shadow-lg border border-gray-100">
          <p className="text-sm text-gray-600 mb-1">Còn lại</p>
          <p className="text-2xl sm:text-4xl font-bold text-green-600 mb-2">{leaveBalance.remaining}</p>
          <p className="text-xs text-gray-500">Có thể sử dụng</p>
        </motion.div>

        <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-xl p-4 sm:p-6 shadow-lg border border-gray-100">
          <p className="text-sm text-gray-600 mb-1">Chờ duyệt</p>
          <p className="text-2xl sm:text-4xl font-bold text-yellow-600 mb-2">{leaveBalance.pending}</p>
          <p className="text-xs text-gray-500">Đơn đang xử lý</p>
        </motion.div>
      </div>

      {/* New Request Button */}
      <div className="mb-6">
        <button
          onClick={() => setShowNewRequest(true)}
          className="px-6 py-3 bg-gradient-to-r from-teal-500 to-blue-600 text-white rounded-xl hover:shadow-lg transition-all font-medium flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Tạo đơn xin nghỉ phép
        </button>
      </div>

      {/* Leave Requests List */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Danh sách đơn nghỉ phép</h2>
        </div>

        <div className="divide-y divide-gray-200">
          {leaveRequests.map((request, index) => {
            const status = statusConfig[request.status];
            const Icon = status.icon;
            const colorClasses = {
              yellow: "bg-yellow-100 text-yellow-700 border-yellow-200",
              green: "bg-green-100 text-green-700 border-green-200",
              red: "bg-red-100 text-red-700 border-red-200",
            };

            return (
              <motion.div
                key={request.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-6 hover:bg-gray-50 transition-colors"
              >
                <div className="flex flex-col sm:flex-row items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-start gap-4 mb-3">
                      <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Palmtree className="w-6 h-6 text-teal-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">{request.type}</h3>
                        <p className="text-sm text-gray-600 mb-2">{request.reason}</p>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {request.startDate} - {request.endDate}
                          </span>
                          <span className="font-semibold text-teal-600">
                            {request.days} ngày
                          </span>
                          <span className="text-gray-500">
                            Nộp: {request.submittedDate}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border-2 ${colorClasses[status.color as keyof typeof colorClasses]}`}>
                    <Icon className="w-4 h-4" />
                    {status.label}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* New Leave Request Modal */}
      <AnimatePresence>
        {showNewRequest && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowNewRequest(false)}
              className="fixed inset-0 bg-black/50 z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-2xl bg-white rounded-2xl shadow-2xl z-50 overflow-hidden"
            >
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-1">Tạo đơn xin nghỉ phép</h2>
                    <p className="text-sm text-gray-600">Điền thông tin và gửi đơn để xin phép</p>
                  </div>
                  <button
                    onClick={() => setShowNewRequest(false)}
                    className="text-gray-400 hover:text-gray-600 text-2xl"
                  >
                    ×
                  </button>
                </div>
              </div>

              <div className="p-6 max-h-[calc(100vh-200px)] overflow-y-auto">
                <form className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Loại nghỉ phép
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent">
                      <option>Nghỉ phép năm</option>
                      <option>Nghỉ ốm</option>
                      <option>Nghỉ việc riêng</option>
                      <option>Nghỉ không lương</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Từ ngày
                      </label>
                      <input
                        type="date"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Đến ngày
                      </label>
                      <input
                        type="date"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Lý do nghỉ phép
                    </label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl resize-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                      placeholder="Nhập lý do xin nghỉ phép..."
                    ></textarea>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex gap-3">
                    <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-blue-900">
                      <p className="font-medium mb-1">Lưu ý:</p>
                      <ul className="list-disc list-inside space-y-1 text-blue-800">
                        <li>Đơn nghỉ phép cần được gửi trước ít nhất 3 ngày</li>
                        <li>Đơn sẽ được xét duyệt trong vòng 24-48 giờ</li>
                        <li>Bạn còn 12 ngày phép chưa sử dụng</li>
                      </ul>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setShowNewRequest(false)}
                      className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 font-medium transition-all"
                    >
                      Hủy
                    </button>
                    <button
                      type="submit"
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-teal-500 to-blue-600 text-white rounded-xl hover:shadow-lg font-medium transition-all"
                    >
                      Gửi đơn
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
