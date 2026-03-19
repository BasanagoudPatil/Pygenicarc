import { useState } from "react";
import { Link, useLocation, Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  GraduationCap,
  CalendarCheck,
  ClipboardList,
  MessageSquare,
  CreditCard,
  Bus,
  Shield,
  HelpCircle,
  Bell,
  Menu,
  X,
  LogOut,
  User,
  ChevronDown,
  Calendar,
} from "lucide-react";
import schoolLogo from "@/assets/school-logo.png";
import ChildSelector from "./ChildSelector";

const navItems = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Academics", url: "/academics", icon: GraduationCap },
  { title: "Attendance", url: "/attendance", icon: CalendarCheck },
  { title: "Assignment", url: "/homework", icon: ClipboardList },
  { title: "Communication", url: "/communication", icon: MessageSquare },
  { title: "Fees & Payments", url: "/fees", icon: CreditCard },
  { title: "Transport", url: "/transport", icon: Bus },
  { title: "Behavior", url: "/behavior", icon: Shield },
  { title: "Events", url: "/events", icon: Calendar },
  { title: "Support", url: "/support", icon: HelpCircle },
];

const bottomNavItems = [
  { title: "Home", url: "/dashboard", icon: LayoutDashboard },
  { title: "Academics", url: "/academics", icon: GraduationCap },
  { title: "Assignment", url: "/homework", icon: ClipboardList },
  { title: "Messages", url: "/communication", icon: MessageSquare },
  { title: "More", url: "", icon: Menu },
];

export default function AppLayout() {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const isActive = (url: string) => location.pathname === url;

  const moreItems = navItems.filter(
    (item) => !bottomNavItems.slice(0, 4).some((b) => b.url === item.url)
  );

  return (
    <div className="min-h-screen flex w-full bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-card border-r border-border fixed h-full z-40">
        <div className="p-5 border-b border-border flex items-center gap-3">
          <img src={schoolLogo} alt="School Logo" className="w-10 h-10 rounded-lg" />
          <div>
            <h1 className="font-heading font-bold text-foreground text-sm">Bright Future Academy</h1>
            <p className="text-xs text-muted-foreground">Parent Portal</p>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <Link
              key={item.url}
              to={item.url}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive(item.url)
                ? "bg-primary text-primary-foreground"
                : "text-sidebar-foreground hover:bg-accent hover:text-accent-foreground"
                }`}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.title}</span>
            </Link>
          ))}
        </nav>

        <div className="p-3 border-t border-border">
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="w-4 h-4 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">Sarah Johnson</p>
              <p className="text-xs text-muted-foreground">Parent</p>
            </div>
            <Link to="/" className="text-muted-foreground hover:text-destructive">
              <LogOut className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-foreground/40" onClick={() => setSidebarOpen(false)} />
          <aside className="relative w-72 h-full bg-card shadow-xl animate-fade-in">
            <div className="p-5 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={schoolLogo} alt="School Logo" className="w-10 h-10 rounded-lg" />
                <h1 className="font-heading font-bold text-foreground text-sm">Bright Future Academy</h1>
              </div>
              <button onClick={() => setSidebarOpen(false)} className="text-muted-foreground">
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="p-3 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.url}
                  to={item.url}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive(item.url)
                    ? "bg-primary text-primary-foreground"
                    : "text-sidebar-foreground hover:bg-accent"
                    }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.title}</span>
                </Link>
              ))}
            </nav>
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        {/* Top header */}
        <header className="sticky top-0 z-30 bg-card border-b border-border px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-foreground">
              <Menu className="w-6 h-6" />
            </button>
            <div className="lg:hidden flex items-center gap-2">
              <img src={schoolLogo} alt="Logo" className="w-8 h-8 rounded-lg" />
              <span className="font-heading font-bold text-foreground text-sm">Parent Portal</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <ChildSelector />
            <button className="relative p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-accent transition-colors" aria-label="Notifications">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-destructive rounded-full border-2 border-card" />
            </button>
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-accent">
              <User className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">Sarah J.</span>
              <ChevronDown className="w-3 h-3 text-muted-foreground" />
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 md:p-6 pb-24 lg:pb-6">
          <Outlet />
        </main>
      </div>

      {/* Mobile bottom navigation */}
      <div className="nav-bottom lg:hidden">
        {moreOpen && (
          <div className="absolute bottom-full left-0 right-0 bg-card border-t border-border shadow-lg p-3 space-y-1 animate-fade-in">
            {moreItems.map((item) => (
              <Link
                key={item.url}
                to={item.url}
                onClick={() => setMoreOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive(item.url)
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
                  }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.title}</span>
              </Link>
            ))}
          </div>
        )}
        <div className="flex items-center justify-around py-2 px-1">
          {bottomNavItems.map((item, i) => {
            if (item.title === "More") {
              return (
                <button
                  key={i}
                  onClick={() => setMoreOpen(!moreOpen)}
                  className={`flex flex-col items-center gap-0.5 px-2 py-1 text-xs font-medium transition-colors ${moreOpen ? "text-primary" : "text-muted-foreground"
                    }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.title}</span>
                </button>
              );
            }
            return (
              <Link
                key={item.url}
                to={item.url}
                onClick={() => setMoreOpen(false)}
                className={`flex flex-col items-center gap-0.5 px-2 py-1 text-xs font-medium transition-colors ${isActive(item.url) ? "text-primary" : "text-muted-foreground"
                  }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.title}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
