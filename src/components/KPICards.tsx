import { Users, CalendarCheck, AlertTriangle, ShieldCheck, TrendingUp, Clock } from "lucide-react";

const kpis = [
  {
    label: "Employés actifs",
    value: "12",
    change: "+1 ce mois",
    positive: true,
    icon: Users,
    // light-green → celadon
    gradient: "from-[#5aac5f] to-[#87d68d]",
    glow: "rgba(135,214,141,0.28)",
  },
  {
    label: "Shifts / semaine",
    value: "42",
    change: "stable",
    positive: null,
    icon: CalendarCheck,
    // muted-teal → light-green
    gradient: "from-[#6b9462] to-[#93b48b]",
    glow: "rgba(147,180,139,0.28)",
  },
  {
    label: "Absences en cours",
    value: "2",
    change: "-1 vs hier",
    positive: true,
    icon: Clock,
    // yellow accent
    gradient: "from-[#c8cc00] to-[#FCFF6C]",
    glow: "rgba(252,255,108,0.30)",
  },
  {
    label: "Taux conformité",
    value: "96%",
    change: "+2% ce mois",
    positive: true,
    icon: ShieldCheck,
    // light-green → muted-teal
    gradient: "from-[#5aac5f] to-[#93b48b]",
    glow: "rgba(135,214,141,0.28)",
  },
  {
    label: "Charge moyenne",
    value: "78%",
    change: "+5% vs S08",
    positive: false,
    icon: TrendingUp,
    // lavender-grey → muted-teal
    gradient: "from-[#6a7989] to-[#8491a3]",
    glow: "rgba(132,145,163,0.28)",
  },
  {
    label: "Alertes actives",
    value: "1",
    change: "Critique",
    positive: false,
    icon: AlertTriangle,
    // keep red for safety alerts
    gradient: "from-[#ef4444] to-[#f87171]",
    glow: "rgba(239,68,68,0.28)",
  },
];

const KPICards = () => (
  <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
    {kpis.map((kpi, i) => (
      <div
        key={kpi.label}
        className="glass rounded-2xl p-5 shadow-glass animate-slide-up flex flex-col gap-3 relative overflow-hidden group hover:-translate-y-0.5 transition-transform duration-200"
        style={{
          animationDelay: `${i * 0.07}s`,
          boxShadow: `0 0 24px -6px ${kpi.glow}`,
        }}
      >
        {/* Ambient gradient orb */}
        <div
          className={`absolute -top-6 -right-6 w-20 h-20 rounded-full bg-gradient-to-br ${kpi.gradient} opacity-10 blur-2xl group-hover:opacity-20 transition-opacity`}
        />
        {/* Icon */}
        <div
          className={`w-9 h-9 rounded-xl bg-gradient-to-br ${kpi.gradient} flex items-center justify-center shadow-md shrink-0`}
        >
          <kpi.icon className="w-4 h-4 text-white" />
        </div>
        {/* Value */}
        <div>
          <p className="text-[28px] font-display font-bold text-foreground leading-none">{kpi.value}</p>
          <p className="text-[11px] text-muted-foreground mt-1 font-medium">{kpi.label}</p>
        </div>
        {/* Change badge */}
        <span
          className={`self-start text-[10px] font-semibold px-2 py-0.5 rounded-full ${
            kpi.positive === true
              ? "bg-[hsl(152_58%_45%/0.15)] text-[hsl(152_58%_55%)]"
              : kpi.positive === false
              ? "bg-[hsl(0_68%_58%/0.12)] text-[hsl(0_68%_65%)]"
              : "bg-[hsl(226_25%_18%)] text-muted-foreground"
          }`}
        >
          {kpi.change}
        </span>
      </div>
    ))}
  </div>
);

export default KPICards;
