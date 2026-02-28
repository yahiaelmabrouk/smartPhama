import {
  LayoutDashboard,
  MessageSquare,
  CalendarDays,
  BarChart3,
  ShieldCheck,
  Settings,
  Bell,
  LogOut,
  ChevronRight,
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const navItems = [
  { id: "dashboard", label: "Tableau de bord", icon: LayoutDashboard },
  { id: "chat", label: "Assistant IA", icon: MessageSquare, badge: true },
  { id: "planning", label: "Planning", icon: CalendarDays },
  { id: "workload", label: "Charge de Travail", icon: BarChart3 },
  { id: "compliance", label: "Conformité", icon: ShieldCheck },
];

const AppSidebar = ({ activeTab, onTabChange }: SidebarProps) => (
  <aside className="w-60 h-screen gradient-sidebar flex flex-col shrink-0 border-r border-sidebar-border relative overflow-hidden">
    {/* Ambient glow top-left */}
    <div className="pointer-events-none absolute -top-16 -left-16 w-48 h-48 rounded-full bg-[hsl(243_75%_65%/0.08)] blur-3xl" />

    {/* Logo / Brand */}
    <div className="px-5 pt-6 pb-5 flex items-center gap-3">
      <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shadow-lg animate-glow overflow-hidden">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" className="w-6 h-6">
          {/* Person / HR indicator */}
          <circle cx="32" cy="22" r="9" fill="white" opacity="0.95"/>
          <path d="M12 52 Q12 38 32 38 Q52 38 52 52" stroke="white" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.95"/>
          {/* Small Rx cross badge */}
          <circle cx="46" cy="18" r="10" fill="white" opacity="0.2"/>
          <rect x="44" y="11" width="4" height="14" rx="2" fill="white" opacity="0.9"/>
          <rect x="39" y="16" width="14" height="4" rx="2" fill="white" opacity="0.9"/>
        </svg>
      </div>
      <div className="leading-tight">
        <h1 className="font-display font-bold text-sm text-sidebar-foreground tracking-wide">SmartPharma</h1>
        <p className="text-[10px] text-sidebar-foreground/45 font-medium">Agent RH Intelligent</p>
      </div>
    </div>

    {/* Divider */}
    <div className="mx-5 h-px bg-sidebar-border" />

    {/* Nav label */}
    <p className="px-5 pt-4 pb-1 text-[10px] font-semibold uppercase tracking-widest text-sidebar-foreground/30">
      Navigation
    </p>

    {/* Nav items */}
    <nav className="flex-1 px-3 space-y-0.5">
      {navItems.map((item) => {
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={`group w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 relative ${
              isActive
                ? "bg-[hsl(243_75%_65%/0.15)] text-sidebar-primary"
                : "text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent"
            }`}
          >
            {/* Active left bar */}
            {isActive && (
              <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-sidebar-primary" />
            )}
            <item.icon className={`w-[17px] h-[17px] shrink-0 transition-transform duration-200 ${isActive ? "" : "group-hover:scale-110"}`} />
            <span className="flex-1 text-left">{item.label}</span>
            {item.badge && (
              <span className="w-2 h-2 rounded-full bg-sidebar-primary animate-pulse-soft" />
            )}
            {isActive && (
              <ChevronRight className="w-3.5 h-3.5 opacity-50" />
            )}
          </button>
        );
      })}
    </nav>

    {/* Bottom section */}
    <div className="p-3 space-y-2">
      {/* Notification banner */}
      <div className="mx-2 px-3 py-2.5 rounded-xl inset-card flex items-center gap-2.5">
        <div className="relative shrink-0">
          <Bell className="w-4 h-4 text-sidebar-foreground/50" />
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[hsl(0_68%_58%)]" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[11px] font-semibold text-sidebar-foreground/80 truncate">1 alerte active</p>
          <p className="text-[10px] text-sidebar-foreground/40">Surcharge lundi</p>
        </div>
      </div>

      {/* Divider */}
      <div className="mx-2 h-px bg-sidebar-border" />

      {/* Settings button */}
      <button className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-sidebar-foreground/45 hover:text-sidebar-foreground hover:bg-sidebar-accent transition-all">
        <Settings className="w-4 h-4" />
        <span>Paramètres</span>
      </button>

      {/* User profile */}
      <div className="mx-2 p-3 rounded-xl inset-card flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center text-white font-bold text-xs shrink-0">
          AK
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-sidebar-foreground truncate">Dr. A. Karimi</p>
          <p className="text-[10px] text-sidebar-foreground/40 truncate">Pharmacie Central</p>
        </div>
        <button className="text-sidebar-foreground/30 hover:text-sidebar-foreground/70 transition-colors">
          <LogOut className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  </aside>
);

export default AppSidebar;

