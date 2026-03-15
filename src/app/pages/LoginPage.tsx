import { useState } from "react";
import { useNavigate } from "react-router";
import { Building2, Lock, Mail, Moon, Sun } from "lucide-react";

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login - in real app would validate credentials
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background transition-colors duration-300 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative background shapes - simplified, no animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-secondary/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
      </div>

      {/* Dark mode toggle */}
      <button 
        onClick={toggleDarkMode}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2.5 sm:p-3 rounded-2xl bg-card dark:bg-card hover:bg-muted transition-all border-bold shadow-playful-sm z-10"
      >
        {darkMode ? <Sun className="w-5 h-5 text-foreground" /> : <Moon className="w-5 h-5 text-foreground" />}
      </button>

      <div className="w-full max-w-md relative z-10">
        {/* Logo and branding */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 gradient-coral rounded-3xl mb-4 shadow-playful-lg border-bold hover:scale-105 transition-transform">
            <Building2 className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
          </div>
          <h1 className="font-black text-foreground text-3xl sm:text-4xl mb-2 tracking-tight">Workaday</h1>
          <p className="text-muted-foreground font-medium text-sm sm:text-base">Nền tảng ERP cho doanh nghiệp SME Việt Nam</p>
        </div>

        {/* Login form */}
        <div className="bg-card dark:bg-card rounded-3xl shadow-playful-xl border-bold p-5 sm:p-8 transition-colors duration-300">
          <h2 className="font-black text-foreground text-2xl mb-5 sm:mb-6">Đăng nhập</h2>
          
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-bold text-foreground mb-2">
                Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-muted-foreground" />
                </div>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-12 pr-4 py-3.5 bg-input-background dark:bg-input-background border-bold rounded-2xl focus:ring-2 focus:ring-primary outline-none transition-all text-foreground placeholder:text-muted-foreground font-medium shadow-playful-sm"
                  placeholder="your.email@company.com"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-bold text-foreground mb-2">
                Mật khẩu
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-muted-foreground" />
                </div>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-12 pr-4 py-3.5 bg-input-background dark:bg-input-background border-bold rounded-2xl focus:ring-2 focus:ring-primary outline-none transition-all text-foreground placeholder:text-muted-foreground font-medium shadow-playful-sm"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="h-5 w-5 text-primary focus:ring-primary border-bold rounded-lg cursor-pointer"
                />
                <span className="ml-2 text-sm text-foreground font-medium">Ghi nhớ đăng nhập</span>
              </label>
              <a href="#" className="text-sm text-primary hover:text-primary/80 font-bold transition-colors">
                Quên mật khẩu?
              </a>
            </div>

            <button
              type="submit"
              className="w-full gradient-coral text-white py-4 px-4 rounded-2xl font-black transition-all shadow-playful-lg border-bold hover:shadow-playful-xl hover:scale-[1.02] active:scale-[0.98]"
            >
              Đăng nhập ngay
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground font-medium">
              Chưa có tài khoản?{" "}
              <a href="#" className="text-primary hover:text-primary/80 font-bold transition-colors">
                Liên hệ quản trị viên
              </a>
            </p>
          </div>
        </div>

        <div className="mt-6 sm:mt-8 text-center text-xs sm:text-sm text-muted-foreground font-medium">
          <p>© 2026 Workaday. Giải pháp ERP cho doanh nghiệp SME Việt Nam.</p>
        </div>
      </div>
    </div>
  );
}