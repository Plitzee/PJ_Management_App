import { useEffect, useState } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router";
import {
  Building2,
  LayoutDashboard,
  MessageSquare,
  CheckSquare,
  Briefcase,
  Users,
  Clock,
  Calendar,
  FileText,
  BarChart3,
  Palmtree,
  Bell,
  Search,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronDown,
  Users2,
  Shield,
  Send,
  Moon,
  Sun,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useApp } from "../context/AppContext";

const navigationBase = [
  { name: "Trang chủ", icon: LayoutDashboard, path: "/dashboard" },
  { name: "Giao tiếp", icon: MessageSquare, path: "/dashboard/communication", badge: 5 },
  { name: "Công việc", icon: CheckSquare, path: "/dashboard/tasks", badge: 3 },
  { name: "Dự án", icon: Briefcase, path: "/dashboard/projects" },
  { name: "Nhân lực", icon: Users2, path: "/dashboard/workload" },
  { name: "Nhân sự", icon: Users, path: "/dashboard/hr" },
  { name: "Chấm công", icon: Clock, path: "/dashboard/attendance" },
  { name: "Nghỉ phép", icon: Palmtree, path: "/dashboard/leave" },
  { name: "Lịch họp", icon: Calendar, path: "/dashboard/meetings" },
  { name: "Tài liệu", icon: FileText, path: "/dashboard/documents" },
  { name: "Báo cáo", icon: BarChart3, path: "/dashboard/reports" },
  { name: "Báo cáo NV", icon: Send, path: "/dashboard/employee-reports", badgeKey: "reports" },
];

export function MainLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, setCurrentUser, users, getPendingReportsCount } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    setSidebarOpen(false);
    setUserMenuOpen(false);
  }, [location.pathname]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  // Get pending reports count for managers
  const pendingReportsCount = getPendingReportsCount(currentUser.id);

  // Build navigation with dynamic badges
  const navigation = navigationBase.map((item) => {
    if (item.badgeKey === "reports" && pendingReportsCount > 0) {
      return { ...item, badge: pendingReportsCount };
    }
    return item;
  });

  const handleLogout = () => {
    navigate("/login");
  };

  const roleLabels = {
    admin: { label: "Admin", color: "text-rose-400", bg: "bg-rose-500/20" },
    manager: { label: "Manager", color: "text-purple-400", bg: "bg-purple-500/20" },
    employee: { label: "Nhân viên", color: "text-primary", bg: "bg-primary/20" },
  };

  const rc = roleLabels[currentUser.role];

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      {/* Top Navigation Bar - Playful coral pink */}
      <header className="bg-card dark:bg-card border-b border-bold fixed top-0 left-0 right-0 z-40 shadow-playful-sm transition-colors duration-300">
        <div className="flex h-16 items-center justify-between gap-2 px-3 sm:px-4">
          {/* Left section */}
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-xl hover:bg-primary/10 transition-colors border-bold hover:shadow-playful-sm"
            >
              {sidebarOpen ? <X className="w-5 h-5 text-foreground" /> : <Menu className="w-5 h-5 text-foreground" />}
            </button>
            
            <Link to="/" className="flex items-center gap-2">
              <div className="w-9 h-9 sm:w-10 sm:h-10 gradient-coral rounded-2xl flex items-center justify-center shadow-playful-sm border-bold wobble">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <span className="font-black text-xl sm:text-2xl text-foreground hidden sm:block tracking-tight">Workaday</span>
            </Link>
          </div>

          {/* Search bar */}
          <div className="hidden lg:flex flex-1 max-w-lg mx-4 xl:mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Tìm kiếm công việc, dự án, đồng nghiệp..."
                className="w-full pl-10 pr-4 py-2.5 bg-input-background dark:bg-input-background border-bold rounded-2xl focus:ring-2 focus:ring-primary outline-none text-sm text-foreground placeholder:text-muted-foreground font-medium shadow-playful-sm transition-colors duration-300"
              />
            </div>
          </div>

          {/* Right section */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Dark mode toggle */}
            <button 
              onClick={toggleDarkMode}
              className="p-2 rounded-xl bg-muted hover:bg-muted/80 transition-all border-bold shadow-playful-sm"
            >
              {darkMode ? <Sun className="w-5 h-5 text-foreground" /> : <Moon className="w-5 h-5 text-foreground" />}
            </button>

            <button className="relative p-2 rounded-xl bg-secondary hover:bg-secondary/80 transition-colors border-bold shadow-playful-sm wobble">
              <Bell className="w-5 h-5 text-foreground" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-destructive text-destructive-foreground rounded-full shadow-playful-sm text-xs font-bold flex items-center justify-center border-2 border-card dark:border-card">3</span>
            </button>

            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 p-1.5 sm:p-2 sm:pr-3 rounded-xl bg-card dark:bg-card hover:bg-primary/10 transition-colors border-bold shadow-playful-sm"
              >
                <div className={`w-9 h-9 bg-gradient-to-br ${currentUser.color} rounded-xl flex items-center justify-center shadow-playful-sm border-2 border-card dark:border-card`}>
                  <span className="text-white text-sm font-black">{currentUser.initials[0]}</span>
                </div>
                <div className="hidden sm:block text-left">
                  <p className="font-bold text-foreground text-sm leading-tight">{currentUser.name}</p>
                  <span className={`text-xs font-black px-2 py-0.5 rounded-full ${rc.bg} ${rc.color}`}>{rc.label}</span>
                </div>
                <ChevronDown className="w-4 h-4 text-foreground font-bold hidden sm:block" />
              </button>

              <AnimatePresence>
                {userMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-2 w-[calc(100vw-1rem)] max-w-80 bg-card dark:bg-card rounded-2xl shadow-playful-lg border-bold py-3 z-50"
                  >
                    {/* Current user info */}
                    <div className="px-4 py-3 border-b-2 border-dashed border-border">
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 bg-gradient-to-br ${currentUser.color} rounded-2xl flex items-center justify-center text-white font-black shadow-playful-sm border-bold`}>
                          {currentUser.initials}
                        </div>
                        <div>
                          <p className="font-bold text-foreground">{currentUser.name}</p>
                          <p className="text-xs text-muted-foreground font-medium">{currentUser.email}</p>
                          <span className={`text-xs font-black px-2 py-0.5 rounded-full mt-1 inline-block ${rc.bg} ${rc.color}`}>{rc.label}</span>
                        </div>
                      </div>
                    </div>

                    {/* Role switcher */}
                    <div className="px-3 py-3 border-b-2 border-dashed border-border">
                      <p className="text-xs font-black text-muted-foreground uppercase tracking-wide px-2 mb-2 flex items-center gap-1">
                        <Shield className="w-3 h-3" />
                        Chuyển vai trò (Demo)
                      </p>
                      <div className="space-y-2">
                        {users.slice(0, 4).map((u) => (
                          <button
                            key={u.id}
                            onClick={() => { setCurrentUser(u); setUserMenuOpen(false); }}
                            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl transition-all text-left border-2 ${
                              currentUser.id === u.id ? "bg-primary/10 border-primary shadow-playful-sm" : "border-transparent hover:bg-muted hover:border-border"
                            }`}
                          >
                            <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${u.color} flex items-center justify-center text-white text-xs font-black flex-shrink-0 shadow-playful-sm`}>
                              {u.initials[0]}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-bold text-foreground truncate">{u.name}</p>
                              <p className="text-xs text-muted-foreground font-medium">{u.position}</p>
                            </div>
                            <span className={`text-xs font-black px-2 py-0.5 rounded-full flex-shrink-0 ${roleLabels[u.role].bg} ${roleLabels[u.role].color}`}>
                              {roleLabels[u.role].label}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <Link to="/settings" className="flex items-center gap-3 px-4 py-2.5 hover:bg-muted transition-colors font-bold" onClick={() => setUserMenuOpen(false)}>
                      <Settings className="w-4 h-4 text-muted-foreground" />
                      <span className="text-foreground">Cài đặt</span>
                    </Link>
                    <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-destructive/10 transition-colors text-destructive font-bold">
                      <LogOut className="w-4 h-4" />
                      <span>Đăng xuất</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </header>

      {/* Sidebar - Playful with bold borders */}
      <aside
        className={`bg-card dark:bg-card fixed top-16 left-0 bottom-0 w-[82vw] max-w-64 border-r border-bold z-30 transition-all duration-300 lg:translate-x-0 shadow-playful ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } overflow-y-auto`}
      >
        <nav className="p-4 pt-4 mx-[0px] my-[15px]">
          {navigation.map((item) => {
            const isActive =
              item.path === "/dashboard"
                ? location.pathname === "/dashboard"
                : location.pathname.startsWith(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-2xl transition-all font-bold border-bold ${ isActive ? "gradient-coral text-white shadow-playful" : "text-foreground hover:bg-primary/10 hover:shadow-playful-sm border-transparent" } px-[16px] py-[12px] mx-[0px] mt-[0px] mb-[8px]`}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                <span className="flex-1">{item.name}</span>
                {item.badge && (
                  <span
                    className={`px-2 py-1 text-xs font-black rounded-full border-2 ${
                      isActive ? "bg-white text-primary border-white" : "bg-secondary text-secondary-foreground border-secondary"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Sidebar footer: role indicator */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-bold gradient-sunshine">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 bg-gradient-to-br ${currentUser.color} rounded-2xl flex items-center justify-center text-white text-xs font-black shadow-playful-sm border-bold`}>
              {currentUser.initials[0]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-black text-foreground truncate">{currentUser.name}</p>
              <span className={`text-xs font-black px-2 py-0.5 rounded-full ${rc.bg} ${rc.color}`}>{rc.label}</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <main className="pt-16 lg:pl-64 min-h-screen transition-colors duration-300 overflow-x-hidden">
        <div className="p-3 sm:p-4 md:p-6 pt-5 sm:pt-6 md:pt-8 pb-20">
          <Outlet />
        </div>
      </main>
    </div>
  );
}