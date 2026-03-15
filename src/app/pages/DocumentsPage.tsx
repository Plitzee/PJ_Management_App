import { useState } from "react";
import { FileText, Folder, Search, Download, Eye, MoreVertical, Star, Clock } from "lucide-react";
import { motion } from "motion/react";

interface Document {
  id: number;
  name: string;
  type: string;
  size: string;
  category: string;
  uploadDate: string;
  uploader: string;
  important: boolean;
}

export function DocumentsPage() {
  const [activeTab, setActiveTab] = useState<"all" | "important" | "recent">("all");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const documents: Document[] = [
    {
      id: 1,
      name: "Quy định làm việc 2026.pdf",
      type: "pdf",
      size: "2.4 MB",
      category: "Nhân sự",
      uploadDate: "7 Mar 2026",
      uploader: "Đỗ Thị F",
      important: true,
    },
    {
      id: 2,
      name: "Báo cáo tháng 2.xlsx",
      type: "excel",
      size: "1.8 MB",
      category: "Kỹ thuật",
      uploadDate: "5 Mar 2026",
      uploader: "Nguyễn Văn A",
      important: false,
    },
    {
      id: 3,
      name: "Hướng dẫn sử dụng hệ thống.docx",
      type: "word",
      size: "856 KB",
      category: "Kỹ thuật",
      uploadDate: "3 Mar 2026",
      uploader: "Trần Thị B",
      important: true,
    },
    {
      id: 4,
      name: "Brand Guidelines 2026.pdf",
      type: "pdf",
      size: "5.2 MB",
      category: "Marketing",
      uploadDate: "1 Mar 2026",
      uploader: "Phạm Thị D",
      important: true,
    },
    {
      id: 5,
      name: "Design System.fig",
      type: "figma",
      size: "12.1 MB",
      category: "Thiết kế",
      uploadDate: "28 Feb 2026",
      uploader: "Lê Văn C",
      important: false,
    },
  ];

  const categories = ["all", "Kỹ thuật", "Thiết kế", "Marketing", "Nhân sự"];

  const fileTypeIcons: Record<string, string> = {
    pdf: "📄",
    excel: "📊",
    word: "📝",
    figma: "🎨",
  };

  const fileTypeColors: Record<string, string> = {
    pdf: "bg-red-100 text-red-700",
    excel: "bg-green-100 text-green-700",
    word: "bg-blue-100 text-blue-700",
    figma: "bg-purple-100 text-purple-700",
  };

  const filteredDocuments = documents.filter((doc) => {
    const matchesCategory = selectedCategory === "all" || doc.category === selectedCategory;
    const matchesTab =
      activeTab === "all" ||
      (activeTab === "important" && doc.important) ||
      (activeTab === "recent" && true); // simplified
    return matchesCategory && matchesTab;
  });

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2 flex items-center gap-2 sm:gap-3">
          <FileText className="w-6 h-6 sm:w-8 sm:h-8 text-teal-600" />
          Thư viện tài liệu
        </h1>
        <p className="text-gray-600 text-sm sm:text-base">Quản lý và chia sẻ tài liệu công ty</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
        <button
          onClick={() => setActiveTab("all")}
          className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-medium transition-all whitespace-nowrap ${
            activeTab === "all"
              ? "bg-gradient-to-r from-teal-500 to-blue-600 text-white shadow-lg"
              : "bg-white text-gray-600 hover:bg-gray-50"
          }`}
        >
          Tất cả tài liệu
        </button>
        <button
          onClick={() => setActiveTab("important")}
          className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
            activeTab === "important"
              ? "bg-gradient-to-r from-teal-500 to-blue-600 text-white shadow-lg"
              : "bg-white text-gray-600 hover:bg-gray-50"
          }`}
        >
          <Star className="w-4 h-4" />
          Quan trọng
        </button>
        <button
          onClick={() => setActiveTab("recent")}
          className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
            activeTab === "recent"
              ? "bg-gradient-to-r from-teal-500 to-blue-600 text-white shadow-lg"
              : "bg-white text-gray-600 hover:bg-gray-50"
          }`}
        >
          <Clock className="w-4 h-4" />
          Gần đây
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar - Categories */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl p-4 sm:p-6 shadow-lg border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Folder className="w-5 h-5 text-teal-600" />
              Danh mục
            </h3>

            <div className="space-y-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-all ${
                    selectedCategory === category
                      ? "bg-teal-100 text-teal-700"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {category === "all" ? "Tất cả" : category}
                </button>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <h4 className="text-sm font-semibold text-gray-700 mb-3">Lưu trữ</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center justify-between">
                  <span>Đã sử dụng</span>
                  <span className="font-semibold text-gray-900">8.5 GB</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Tổng dung lượng</span>
                  <span className="font-semibold text-gray-900">50 GB</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div className="bg-teal-500 h-2 rounded-full" style={{ width: "17%" }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content - Documents */}
        <div className="lg:col-span-3">
          {/* Search */}
          <div className="bg-white rounded-xl p-3 sm:p-4 shadow-lg border border-gray-100 mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Tìm kiếm tài liệu..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Documents List */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Tên tài liệu</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Danh mục</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Kích thước</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Ngày tải lên</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Người tải</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredDocuments.map((doc, index) => (
                    <motion.tr
                      key={doc.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-2xl ${fileTypeColors[doc.type]}`}>
                            {fileTypeIcons[doc.type]}
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-gray-900">{doc.name}</span>
                            {doc.important && <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">{doc.category}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{doc.size}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{doc.uploadDate}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{doc.uploader}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Xem">
                            <Eye className="w-4 h-4 text-gray-600" />
                          </button>
                          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Tải xuống">
                            <Download className="w-4 h-4 text-gray-600" />
                          </button>
                          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                            <MoreVertical className="w-4 h-4 text-gray-600" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
