import React from "react";
import { BarChart3 } from "lucide-react";

const CHART_HEIGHT = 160;
const OPTIMAL = 70;

const workloadData = [
  { day: "Lun", load: 95 },
  { day: "Mar", load: 52 },
  { day: "Mer", load: 74 },
  { day: "Jeu", load: 68 },
  { day: "Ven", load: 88 },
  { day: "Sam", load: 60 },
  { day: "Dim", load: 0 },
];

const getBarStyle = (load: number): React.CSSProperties => {
  // Critique — keep red (safety standard)
  if (load >= 90) return { background: "linear-gradient(to top, #ef4444, #f87171aa)" };
  // Élevé — yellow #FCFF6C
  if (load >= 75) return { background: "linear-gradient(to top, #c8cc00, #FCFF6Caa)" };
  // Normal — light-green #87d68d
  if (load > 0)   return { background: "linear-gradient(to top, #5aac5f, #87d68daa)" };
  return { background: "transparent" };
};

const WorkloadChart = () => {
  const optimalY = CHART_HEIGHT - (OPTIMAL / 100) * CHART_HEIGHT;

  return (
    <div className="glass rounded-2xl shadow-glass">
      {/* Header */}
      <div className="px-5 py-4 border-b border-border flex items-center gap-3">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#5aac5f] to-[#93b48b] flex items-center justify-center shadow-md">
          <BarChart3 className="w-4 h-4 text-white" />
        </div>
        <div>
          <h3 className="font-display font-semibold text-foreground text-sm">Charge de Travail</h3>
          <p className="text-[10px] text-muted-foreground">Prévision hebdomadaire vs capacité optimale</p>
        </div>
      </div>

      <div className="p-5 pb-4">
        {/* Chart */}
        <div className="relative w-full" style={{ height: CHART_HEIGHT }}>
          {/* Optimal dashed line */}
          <div
            className="absolute left-0 right-0 border-t-2 border-dashed z-10 pointer-events-none"
            style={{ top: optimalY, borderColor: "#bcebcb" }}
          />
          {/* Grid lines */}
          {[25, 50, 75].map((pct) => (
            <div
              key={pct}
              className="absolute left-0 right-0 border-t border-dashed pointer-events-none"
              style={{ bottom: `${pct}%`, borderColor: "hsl(125 18% 22%)" }}
            />
          ))}

          {/* Bars */}
          <div className="absolute inset-0 flex items-end gap-2 px-1">
            {workloadData.map((d) => {
              const barH = d.load > 0 ? (d.load / 100) * CHART_HEIGHT : 0;
              return (
                <div key={d.day} className="flex-1 flex flex-col items-center">
                  <span
                    className="text-[11px] font-bold leading-none mb-1.5 font-display"
                    style={{
                      color:
                        d.load >= 90 ? "#ef4444"
                        : d.load >= 75 ? "#c8cc00"
                        : d.load > 0 ? "#5aac5f"
                        : "hsl(215 14% 58%)",
                    }}
                  >
                    {d.load > 0 ? `${d.load}%` : "—"}
                  </span>
                  <div
                    className="w-full rounded-t-lg transition-all duration-700 relative overflow-hidden"
                    style={{ height: barH, ...getBarStyle(d.load) }}
                  >
                    {/* Shimmer */}
                    <div className="absolute inset-0 bg-white/10 w-1/3 skew-x-12 -translate-x-full" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Day labels */}
        <div className="flex gap-2 px-1 mt-2">
          {workloadData.map((d) => (
            <div key={d.day} className="flex-1 text-center">
              <span className="text-[10px] text-muted-foreground font-medium">{d.day}</span>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 mt-4 justify-center flex-wrap">
          {[
            { label: "Normal", color: "#87d68d" },
            { label: "Élevé", color: "#FCFF6C" },
            { label: "Critique", color: "#ef4444" },
          ].map((l) => (
            <div key={l.label} className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-sm" style={{ background: l.color }} />
              <span className="text-[10px] text-muted-foreground">{l.label}</span>
            </div>
          ))}
          <div className="flex items-center gap-1.5">
            <div className="w-5 h-0 border-t-2 border-dashed" style={{ borderColor: "#bcebcb" }} />
            <span className="text-[10px] text-muted-foreground">Optimal</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkloadChart;
