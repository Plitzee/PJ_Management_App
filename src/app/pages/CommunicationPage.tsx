import { useState } from "react";
import { Search, Send, Paperclip, Smile, MoreVertical, Users, Bell, Phone, Video, Hash, User } from "lucide-react";
import { motion } from "motion/react";

type ChatType = "personal" | "department" | "project" | "announcement";

interface Chat {
  id: number;
  name: string;
  type: ChatType;
  lastMessage: string;
  timestamp: string;
  unread: number;
  avatar: string;
  online?: boolean;
}

interface Message {
  id: number;
  sender: string;
  content: string;
  timestamp: string;
  isMe: boolean;
}

export function CommunicationPage() {
  const [selectedChat, setSelectedChat] = useState<number>(1);
  const [messageInput, setMessageInput] = useState("");

  const chats: Chat[] = [
    {
      id: 1,
      name: "Phòng Kỹ Thuật",
      type: "department",
      lastMessage: "Ai free review code giúp mình với",
      timestamp: "10:30",
      unread: 3,
      avatar: "KT",
    },
    {
      id: 2,
      name: "Dự án Website Redesign",
      type: "project",
      lastMessage: "Meeting notes đã được cập nhật",
      timestamp: "09:15",
      unread: 0,
      avatar: "WR",
    },
    {
      id: 3,
      name: "Trần Thị B",
      type: "personal",
      lastMessage: "OK, tớ sẽ gửi file cho cậu",
      timestamp: "Hôm qua",
      unread: 1,
      avatar: "B",
      online: true,
    },
    {
      id: 4,
      name: "Thông báo chung",
      type: "announcement",
      lastMessage: "Nhắc nhở: Team building vào thứ 7 tuần sau",
      timestamp: "8 Mar",
      unread: 0,
      avatar: "📢",
    },
    {
      id: 5,
      name: "Lê Văn C",
      type: "personal",
      lastMessage: "Thanks anh!",
      timestamp: "7 Mar",
      unread: 0,
      avatar: "C",
      online: false,
    },
  ];

  const messages: Message[] = [
    {
      id: 1,
      sender: "Phạm Thị D",
      content: "Chào mọi người! Ai đã hoàn thành task review code chưa?",
      timestamp: "09:00",
      isMe: false,
    },
    {
      id: 2,
      sender: "Nguyễn Văn A",
      content: "Mình đã xong rồi, đang đợi merge",
      timestamp: "09:15",
      isMe: true,
    },
    {
      id: 3,
      sender: "Hoàng Văn E",
      content: "Mình đang review, có vài chỗ cần thảo luận",
      timestamp: "09:30",
      isMe: false,
    },
    {
      id: 4,
      sender: "Nguyễn Văn A",
      content: "Ok, để tớ check lại và sửa nhé",
      timestamp: "09:32",
      isMe: true,
    },
    {
      id: 5,
      sender: "Phạm Thị D",
      content: "Ai free review code giúp mình với",
      timestamp: "10:30",
      isMe: false,
    },
  ];

  const chatTypeIcons = {
    personal: User,
    department: Users,
    project: Hash,
    announcement: Bell,
  };

  const handleSendMessage = () => {
    if (messageInput.trim()) {
      setMessageInput("");
      // Handle sending message
    }
  };

  return (
    <div className="max-w-7xl mx-auto h-[calc(100vh-120px)] min-h-[560px]">
      <div className="bg-white rounded-2xl shadow-xl border border-gray-200 h-full flex overflow-hidden">
        {/* Sidebar - Chat List */}
        <div className="hidden md:flex w-80 border-r border-gray-200 flex-col">
          {/* Search */}
          <div className="p-4 border-b border-gray-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Tìm kiếm cuộc trò chuyện..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Chat Tabs */}
          <div className="flex border-b border-gray-200">
            <button className="flex-1 px-4 py-3 text-sm font-medium text-teal-600 border-b-2 border-teal-600">
              Tất cả
            </button>
            <button className="flex-1 px-4 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50">
              Chưa đọc
              <span className="ml-2 px-2 py-0.5 text-xs bg-red-100 text-red-600 rounded-full">4</span>
            </button>
          </div>

          {/* Chat List */}
          <div className="flex-1 overflow-y-auto">
            {chats.map((chat) => {
              const Icon = chatTypeIcons[chat.type];
              return (
                <motion.div
                  key={chat.id}
                  whileHover={{ x: 4 }}
                  onClick={() => setSelectedChat(chat.id)}
                  className={`p-4 border-b border-gray-100 cursor-pointer transition-colors ${
                    selectedChat === chat.id ? "bg-teal-50 border-l-4 border-l-teal-600" : "hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="relative">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white font-semibold ${
                        chat.type === "announcement" ? "bg-gradient-to-br from-orange-400 to-red-500" :
                        chat.type === "department" ? "bg-gradient-to-br from-blue-400 to-purple-500" :
                        chat.type === "project" ? "bg-gradient-to-br from-teal-400 to-green-500" :
                        "bg-gradient-to-br from-pink-400 to-purple-500"
                      }`}>
                        {chat.avatar}
                      </div>
                      {chat.online && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <Icon className="w-4 h-4 text-gray-400" />
                          <h3 className="font-semibold text-gray-900 truncate">{chat.name}</h3>
                        </div>
                        <span className="text-xs text-gray-500 flex-shrink-0">{chat.timestamp}</span>
                      </div>
                      <p className="text-sm text-gray-600 truncate">{chat.lastMessage}</p>
                    </div>
                    {chat.unread > 0 && (
                      <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                        {chat.unread}
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          <div className="p-3 sm:p-4 border-b border-gray-200 flex items-center justify-between bg-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl flex items-center justify-center text-white font-semibold">
                KT
              </div>
              <div>
                <h2 className="font-bold text-gray-900 text-sm sm:text-base">Phòng Kỹ Thuật</h2>
                <p className="text-xs sm:text-sm text-gray-600">12 thành viên · 8 đang online</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Phone className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Video className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <MoreVertical className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 sm:p-6 space-y-4 bg-gray-50">
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${message.isMe ? "justify-end" : "justify-start"}`}
              >
                <div className={`flex gap-2 sm:gap-3 max-w-[88%] sm:max-w-[70%] ${message.isMe ? "flex-row-reverse" : ""}`}>
                  {!message.isMe && (
                    <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">
                      {message.sender[0]}
                    </div>
                  )}
                  <div>
                    {!message.isMe && (
                      <p className="text-xs font-medium text-gray-700 mb-1">{message.sender}</p>
                    )}
                    <div
                      className={`px-4 py-3 rounded-2xl ${
                        message.isMe
                          ? "bg-gradient-to-r from-teal-500 to-blue-600 text-white"
                          : "bg-white text-gray-900 border border-gray-200"
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                    </div>
                    <p className={`text-xs text-gray-500 mt-1 ${message.isMe ? "text-right" : ""}`}>
                      {message.timestamp}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Message Input */}
          <div className="p-3 sm:p-4 border-t border-gray-200 bg-white">
            <div className="flex items-end gap-2 sm:gap-3">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Paperclip className="w-5 h-5 text-gray-600" />
              </button>
              <div className="flex-1 relative">
                <textarea
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  placeholder="Nhập tin nhắn... (Enter để gửi, Shift+Enter để xuống dòng)"
                  className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl resize-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  rows={1}
                />
                <button className="absolute right-3 bottom-3 p-1 hover:bg-gray-100 rounded-lg transition-colors">
                  <Smile className="w-5 h-5 text-gray-600" />
                </button>
              </div>
              <button
                onClick={handleSendMessage}
                className="p-3 bg-gradient-to-r from-teal-500 to-blue-600 text-white rounded-xl hover:shadow-lg transition-all"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Sidebar - Chat Info (Optional) */}
        <div className="w-64 border-l border-gray-200 p-4 hidden xl:block">
          <h3 className="font-bold text-gray-900 mb-4">Thông tin nhóm</h3>
          
          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Thành viên (12)</p>
              <div className="space-y-2">
                {["Phạm Thị D", "Hoàng Văn E", "Nguyễn Văn F"].map((member, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-blue-500 rounded-full flex items-center justify-center text-white text-xs font-semibold">
                      {member[0]}
                    </div>
                    <span className="text-sm text-gray-700">{member}</span>
                    <div className="ml-auto w-2 h-2 bg-green-500 rounded-full"></div>
                  </div>
                ))}
                <button className="text-sm text-teal-600 hover:text-teal-700 font-medium">
                  Xem tất cả →
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <p className="text-sm font-medium text-gray-700 mb-2">File đã chia sẻ</p>
              <div className="space-y-2">
                <div className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer">
                  <p className="text-sm font-medium text-gray-900 truncate">design_final.fig</p>
                  <p className="text-xs text-gray-500">2.4 MB · Hôm qua</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
