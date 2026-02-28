import { CalendarDays } from "lucide-react";

const days = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
const daysFull = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];

interface Shift {
  name: string;
  initials: string;
  role: string;
  hours: string;
  status: "confirmed" | "pending" | "alert";
}

const schedule: Record<string, Shift[]> = {
  Lun: [
    { name: "Dr. Karimi", initials: "AK", role: "Pharmacien", hours: "8h–16h", status: "confirmed" },
    { name: "Mme. Benali", initials: "SB", role: "Préparatrice", hours: "9h–17h", status: "confirmed" },
    { name: "M. Dupont", initials: "MD", role: "Assistant", hours: "10h–18h", status: "alert" },
  ],
  Mar: [
    { name: "Dr. Karimi", initials: "AK", role: "Pharmacien", hours: "8h–16h", status: "confirmed" },
    { name: "Mme. Leroy", initials: "CL", role: "Préparatrice", hours: "9h–17h", status: "confirmed" },
  ],
  Mer: [
    { name: "Dr. Morel", initials: "PM", role: "Pharmacien", hours: "8h–16h", status: "confirmed" },
    { name: "Mme. Benali", initials: "SB", role: "Préparatrice", hours: "9h–17h", status: "pending" },
    { name: "M. Dupont", initials: "MD", role: "Assistant", hours: "14h–20h", status: "confirmed" },
  ],
  Jeu: [
    { name: "Dr. Karimi", initials: "AK", role: "Pharmacien", hours: "8h–16h", status: "confirmed" },
    { name: "Mme. Leroy", initials: "CL", role: "Préparatrice", hours: "9h–17h", status: "confirmed" },
  ],
  Ven: [
    { name: "Dr. Morel", initials: "PM", role: "Pharmacien", hours: "8h–16h", status: "confirmed" },
    { name: "Mme. Benali", initials: "SB", role: "Préparatrice", hours: "9h–17h", status: "confirmed" },
    { name: "M. Dupont", initials: "MD", role: "Assistant", hours: "10h–18h", status: "alert" },
  ],
  Sam: [
    { name: "Dr. Karimi", initials: "AK", role: "Pharmacien", hours: "9h–13h", status: "confirmed" },
    { name: "Mme. Benali", initials: "SB", role: "Préparatrice", hours: "9h–13h", status: "confirmed" },
  ],
  Dim: [],
};

const statusStyle = {
  // light-green #87d68d
  confirmed: {
    pill: "bg-[#87d68d]/[0.16] text-[#2e7035] border border-[#87d68d]/30 dark:text-[#a8e6ad]",
    dot: "bg-[#87d68d]",
    avatar: "bg-[#87d68d]/20 text-[#2e7035] dark:text-[#a8e6ad]",
  },
  // yellow #FCFF6C
  pending: {
    pill: "bg-[#FCFF6C]/[0.16] text-[#5e5e00] border border-[#FCFF6C]/30 dark:text-[#e8eb50]",
    dot: "bg-[#c8cc00]",
    avatar: "bg-[#FCFF6C]/20 text-[#5e5e00] dark:text-[#e8eb50]",
  },
  // keep red for alert
  alert: {
    pill: "bg-red-500/[0.12] text-red-600 border border-red-500/25 dark:text-red-400",
    dot: "bg-red-500",
    avatar: "bg-red-500/20 text-red-600 dark:text-red-400",
  },
};

const ScheduleView = () => (
  <div className="glass rounded-2xl shadow-glass overflow-hidden">
    {/* Header */}
    <div className="px-5 py-4 border-b border-border flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#6b9462] to-[#93b48b] flex items-center justify-center shadow-md">
          <CalendarDays className="w-4 h-4 text-white" />
        </div>
        <div>
          <h3 className="font-display font-semibold text-foreground text-sm">Planning Hebdomadaire</h3>
          <p className="text-[10px] text-muted-foreground">Mar — Dim, Semaine 09</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-[#87d68d]/20 text-[#2e7035] dark:text-[#87d68d]">Semaine 09</span>
      </div>
    </div>

    {/* Grid */}
    <div className="overflow-x-auto">
      <div className="grid grid-cols-7 min-w-[720px]">
        {/* Day headers */}
        {days.map((day, di) => (
          <div key={day} className="border-r border-border last:border-r-0">
            <div className={`px-3 py-2.5 text-center border-b border-border ${
              day === "Dim" ? "bg-muted/20" : "bg-muted/40"
            }`}>
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{day}</p>
              <p className="text-[11px] font-semibold text-foreground mt-0.5">{["24","25","26","27","28","29","30"][di]}</p>
            </div>
            <div className="p-2 space-y-1.5 min-h-[150px]">
              {schedule[day]?.length === 0 && (
                <div className="flex flex-col items-center justify-center h-20 gap-1">
                  <div className="w-5 h-5 rounded-full bg-muted/50 flex items-center justify-center">
                    <span className="text-[8px] text-muted-foreground">—</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground/60">Fermé</p>
                </div>
              )}
              {schedule[day]?.map((shift, i) => {
                const s = statusStyle[shift.status];
                return (
                  <div
                    key={i}
                    className={`rounded-xl px-2.5 py-2 ${s.pill} transition-all hover:scale-[1.02] cursor-default`}
                  >
                    <div className="flex items-center gap-1.5">
                      <div className={`w-5 h-5 rounded-md text-[9px] font-bold flex items-center justify-center shrink-0 ${s.avatar}`}>
                        {shift.initials}
                      </div>
                      <span className="text-[11px] font-semibold truncate flex-1">{shift.name.split(" ")[1] || shift.name}</span>
                      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${s.dot}`} />
                    </div>
                    <p className="text-[10px] opacity-75 mt-0.5 pl-0.5">{shift.hours}</p>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Footer legend */}
    <div className="px-5 py-3 border-t border-border flex items-center gap-5">
      {[
        { label: "Confirmé", dot: "bg-[#87d68d]" },
        { label: "En attente", dot: "bg-[#c8cc00]" },
        { label: "Alerte", dot: "bg-red-500" },
      ].map((l) => (
        <div key={l.label} className="flex items-center gap-1.5">
          <span className={`w-2 h-2 rounded-full ${l.dot}`} />
          <span className="text-[10px] text-muted-foreground font-medium">{l.label}</span>
        </div>
      ))}
    </div>
  </div>
);

export default ScheduleView;
