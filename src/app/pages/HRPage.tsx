import { useState } from "react";
import { Users, Search, Filter, Mail, Phone, Building, Award } from "lucide-react";
import { motion } from "motion/react";

interface Employee {
  id: number;
  name: string;
  position: string;
  department: string;
  email: string;
  phone: string;
  status: "active" | "leave" | "remote";
  avatar: string;
}

export function HRPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterDepartment, setFilterDepartment] = useState("all");

  const employees: Employee[] = [
    {
      id: 1,
      name: "Nguyễn Văn A",
      position: "Senior Developer",
      department: "Kỹ thuật",
      email: "nguyenvana@company.com",
      phone: "0901234567",
      status: "active",
      avatar: "A",
    },
    {
      id: 2,
      name: "Trần Thị B",
      position: "Project Manager",
      department: "Kỹ thuật",
      email: "tranthib@company.com",
      phone: "0902345678",
      status: "active",
      avatar: "B",
    },
    {
      id: 3,
      name: "Lê Văn C",
      position: "UX Designer",
      department: "Thiết kế",
      email: "levanc@company.com",
      phone: "0903456789",
      status: "remote",
      avatar: "C",
    },
    {
      id: 4,
      name: "Phạm Thị D",
      position: "Marketing Manager",
      department: "Marketing",
      email: "phamthid@company.com",
      phone: "0904567890",
      status: "active",
      avatar: "D",
    },
    {
      id: 5,
      name: "Hoàng Văn E",
      position: "Backend Developer",
      department: "Kỹ thuật",
      email: "hoangvane@company.com",
      phone: "0905678901",
      status: "leave",
      avatar: "E",
    },
    {
      id: 6,
      name: "Đỗ Thị F",
      position: "HR Manager",
      department: "Nhân sự",
      email: "dothif@company.com",
      phone: "0906789012",
      status: "active",
      avatar: "F",
    },
  ];

  const departments = ["all", "Kỹ thuật", "Thiết kế", "Marketing", "Nhân sự"];

  const statusConfig = {
    active: { label: "Đang làm việc", color: "green" },
    leave: { label: "Nghỉ phép", color: "orange" },
    remote: { label: "Làm từ xa", color: "blue" },
  };

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch = emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         emp.position.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDepartment = filterDepartment === "all" || emp.department === filterDepartment;
    return matchesSearch && matchesDepartment;
  });

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2 flex items-center gap-2 sm:gap-3">
          <Users className="w-6 h-6 sm:w-8 sm:h-8 text-teal-600" />
          Quản lý nhân sự
        </h1>
        <p className="text-gray-600 text-sm sm:text-base">Danh sách và thông tin nhân viên công ty</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 mb-6 sm:mb-8">
        <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-xl p-4 sm:p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Tổng nhân viên</p>
            <Users className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-gray-900">24</p>
        </motion.div>

        <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-xl p-4 sm:p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Đang làm việc</p>
            <Award className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-gray-900">22</p>
        </motion.div>

        <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-xl p-4 sm:p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Nghỉ phép</p>
            <Building className="w-5 h-5 text-orange-600" />
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-gray-900">2</p>
        </motion.div>

        <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-xl p-4 sm:p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Phòng ban</p>
            <Building className="w-5 h-5 text-purple-600" />
          </div>
          <p className="text-2xl sm:text-3xl font-bold text-gray-900">4</p>
        </motion.div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-xl p-3 sm:p-4 shadow-lg border border-gray-100 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm kiếm nhân viên theo tên, chức vụ..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>

          <div className="flex gap-2 w-full md:w-auto">
            <select
              value={filterDepartment}
              onChange={(e) => setFilterDepartment(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent w-full"
            >
              <option value="all">Tất cả phòng ban</option>
              {departments.filter((d) => d !== "all").map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Employee Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEmployees.map((employee, index) => {
          const status = statusConfig[employee.status];
          const colorClasses = {
            green: "bg-green-100 text-green-700",
            orange: "bg-orange-100 text-orange-700",
            blue: "bg-blue-100 text-blue-700",
          };

          return (
            <motion.div
              key={employee.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 hover:border-teal-300 hover:shadow-xl transition-all cursor-pointer"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-400 to-blue-500 rounded-full flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
                  {employee.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-gray-900 mb-1">{employee.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{employee.position}</p>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${colorClasses[status.color as keyof typeof colorClasses]}`}>
                    {status.label}
                  </span>
                </div>
              </div>

              <div className="space-y-2 pt-4 border-t border-gray-200">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Building className="w-4 h-4" />
                  <span>{employee.department}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Mail className="w-4 h-4" />
                  <span className="truncate">{employee.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span>{employee.phone}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {filteredEmployees.length === 0 && (
        <div className="text-center py-16 bg-white rounded-2xl shadow-lg">
          <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Không tìm thấy nhân viên</h3>
          <p className="text-gray-600">Thử thay đổi từ khóa tìm kiếm hoặc bộ lọc</p>
        </div>
      )}
    </div>
  );
}
