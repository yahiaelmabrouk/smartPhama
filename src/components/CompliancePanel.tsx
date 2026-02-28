import { ShieldCheck, AlertTriangle, CheckCircle2 } from "lucide-react";

const rules = [
  { label: "Min. 1 pharmacien par shift", status: "ok" as const, detail: "Tous les shifts conformes", score: 100 },
  { label: "Repos min. 11h entre shifts", status: "ok" as const, detail: "Aucune violation détectée", score: 100 },
  { label: "Max. 44h/semaine par employé", status: "warning" as const, detail: "M. Dupont : 42h (proche limite)", score: 72 },
  { label: "Pause obligatoire > 6h travail", status: "ok" as const, detail: "Toutes les pauses planifiées", score: 100 },
  { label: "Formation continue obligatoire", status: "ok" as const, detail: "Prochaine échéance : 15/04", score: 100 },
];

const CompliancePanel = () => (
  <div className="glass rounded-2xl shadow-glass">
    {/* Header */}
    <div className="px-5 py-4 border-b border-border flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#5aac5f] to-[#87d68d] flex items-center justify-center shadow-md">
          <ShieldCheck className="w-4 h-4 text-white" />
        </div>
        <div>
          <h3 className="font-display font-semibold text-foreground text-sm">Conformité Réglementaire</h3>
          <p className="text-[10px] text-muted-foreground">5 règles surveillées</p>
        </div>
      </div>
      {/* Donut-style score */}
      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-xl font-display font-bold text-[#5aac5f] dark:text-[#87d68d] leading-none">96%</p>
          <p className="text-[10px] text-muted-foreground">conforme</p>
        </div>
        <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{
          background: `conic-gradient(#87d68d 0% 96%, hsl(var(--muted)) 96% 100%)`,
        }}>
          <div className="w-7 h-7 rounded-full bg-card" />
        </div>
      </div>
    </div>

    {/* Rules grid */}
    <div className="p-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
      {rules.map((rule, i) => (
        <div
          key={i}
          className={`flex items-start gap-3 p-3.5 rounded-xl border transition-colors hover:bg-muted/30 ${
            rule.status === "ok"
              ? "border-[#87d68d]/25 bg-[#87d68d]/[0.05]"
              : "border-[#FCFF6C]/30 bg-[#FCFF6C]/[0.07]"
          }`}
        >
          <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
            rule.status === "ok"
              ? "bg-[#87d68d]/20"
              : "bg-[#FCFF6C]/20"
          }`}>
            {rule.status === "ok" ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-[#5aac5f] dark:text-[#87d68d]" />
            ) : (
              <AlertTriangle className="w-3.5 h-3.5 text-[#6b6b00] dark:text-[#e8eb50]" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[12px] font-semibold text-foreground leading-tight">{rule.label}</p>
            <p className="text-[10px] text-muted-foreground mt-0.5">{rule.detail}</p>
            {/* Progress bar */}
            <div className="mt-2 h-1 rounded-full bg-muted overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${rule.score}%`,
                  background: rule.status === "ok"
                    ? "linear-gradient(90deg, #5aac5f, #87d68d)"
                    : "linear-gradient(90deg, #c8cc00, #FCFF6C)",
                }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default CompliancePanel;
