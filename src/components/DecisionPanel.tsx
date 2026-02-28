import { AlertTriangle, TrendingUp, Lightbulb, ArrowRight, Sparkles } from "lucide-react";

const recommendations = [
  {
    type: "critical" as const,
    title: "Surcharge détectée — Lundi",
    description: "Charge prévue +35%. Risque de non-conformité avec seulement 2 employés planifiés.",
    action: "Ajouter 1 pharmacien + 1 préparateur",
    impact: "Réduction à 85% — Conformité assurée",
  },
  {
    type: "warning" as const,
    title: "Heures supp. — M. Dupont",
    description: "42h/semaine atteintes. Limite légale 44h. Risque de dépassement vendredi.",
    action: "Redistribuer les shifts de vendredi",
    impact: "Maintien sous le seuil légal",
  },
  {
    type: "info" as const,
    title: "Optimisation possible — Mardi",
    description: "Charge faible (52%). Possibilité d'alléger l'effectif ou de placer des formations.",
    action: "Planifier formation continue",
    impact: "Valorisation du temps creux",
  },
];

const typeConfig = {
  critical: {
    // keep red — medical/safety alert standard
    icon: AlertTriangle,
    gradient: "from-[#ef4444] to-[#f87171]",
    border: "border-[hsl(0_65%_55%/0.28)]",
    bg: "bg-[hsl(0_65%_55%/0.06)]",
    badge: "bg-[hsl(0_65%_55%/0.14)] text-[hsl(0_65%_52%)] dark:text-[hsl(0_65%_68%)]",
    dot: "bg-[hsl(0_65%_55%)]",
  },
  warning: {
    // yellow #FCFF6C
    icon: TrendingUp,
    gradient: "from-[#c8cc00] to-[#FCFF6C]",
    border: "border-[#FCFF6C]/30",
    bg: "bg-[#FCFF6C]/[0.07]",
    badge: "bg-[#FCFF6C]/[0.18] text-[#6b6b00] dark:text-[#e8eb50]",
    dot: "bg-[#c8cc00]",
  },
  info: {
    // light-green #87d68d
    icon: Lightbulb,
    gradient: "from-[#5aac5f] to-[#87d68d]",
    border: "border-[#87d68d]/30",
    bg: "bg-[#87d68d]/[0.07]",
    badge: "bg-[#87d68d]/[0.18] text-[#2e7035] dark:text-[#87d68d]",
    dot: "bg-[#87d68d]",
  },
};

const typeLabel = { critical: "Critique", warning: "Attention", info: "Info" };

const DecisionPanel = () => (
  <div className="glass rounded-2xl shadow-glass flex flex-col h-full">
    {/* Header */}
    <div className="px-5 py-4 border-b border-border flex items-center gap-3">
      <div className="w-8 h-8 rounded-xl gradient-primary flex items-center justify-center">
        <Sparkles className="w-4 h-4 text-white" />
      </div>
      <div className="flex-1">
        <h3 className="font-display font-semibold text-foreground text-sm">Recommandations IA</h3>
        <p className="text-[10px] text-muted-foreground">Analyse en temps réel</p>
      </div>
      <span className="text-[10px] px-2.5 py-1 rounded-full bg-[hsl(0_68%_58%/0.15)] text-[hsl(0_68%_65%)] font-semibold">
        1 critique
      </span>
    </div>

    {/* Recs */}
    <div className="p-4 space-y-3 flex-1">
      {recommendations.map((rec, i) => {
        const cfg = typeConfig[rec.type];
        const Icon = cfg.icon;
        return (
          <div
            key={i}
            className={`rounded-xl border ${cfg.border} ${cfg.bg} p-4 animate-slide-up`}
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <div className="flex items-start gap-3">
              {/* Icon */}
              <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${cfg.gradient} flex items-center justify-center shrink-0 shadow-md`}>
                <Icon className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="font-semibold text-[13px] text-foreground leading-tight">{rec.title}</h4>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${cfg.badge}`}>
                    {typeLabel[rec.type]}
                  </span>
                </div>
                <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed">{rec.description}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1.5 rounded-lg gradient-primary text-white hover:opacity-90 active:scale-95 transition-all shadow-sm">
                    {rec.action}
                    <ArrowRight className="w-3 h-3" />
                  </button>
                  <span className="text-[11px] text-muted-foreground">{rec.impact}</span>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

export default DecisionPanel;
