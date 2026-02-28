import React, { useState } from "react";
import AppSidebar from "@/components/AppSidebar";
import KPICards from "@/components/KPICards";
import ChatPanel from "@/components/ChatPanel";
import ScheduleView from "@/components/ScheduleView";
import DecisionPanel from "@/components/DecisionPanel";
import CompliancePanel from "@/components/CompliancePanel";
import WorkloadChart from "@/components/WorkloadChart";
import { LayoutDashboard, MessageSquare, CalendarDays, BarChart3, ShieldCheck, Sun, Moon } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";

const pageMeta: Record<string, { title: string; subtitle: string; icon: React.ElementType }> = {
  dashboard: { title: "Tableau de bord", subtitle: "Vue d'ensemble — Semaine 09", icon: LayoutDashboard },
  chat: { title: "Assistant IA", subtitle: "Posez vos questions RH à l'IA", icon: MessageSquare },
  planning: { title: "Planning", subtitle: "Gestion des shifts et des employés", icon: CalendarDays },
  workload: { title: "Analyse de Charge", subtitle: "Prévisions et recommandations", icon: BarChart3 },
  compliance: { title: "Conformité", subtitle: "Suivi réglementaire pharmaceutique", icon: ShieldCheck },
};

const Index = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const { theme, toggleTheme } = useTheme();
  const meta = pageMeta[activeTab];
  const PageIcon = meta.icon;

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <AppSidebar activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top header bar */}
        <header className="shrink-0 flex items-center gap-4 px-8 py-4 border-b border-border bg-card/40 backdrop-blur-sm">
          <div className="w-8 h-8 rounded-lg bg-[#87d68d]/[0.16] flex items-center justify-center">
            <PageIcon className="w-4 h-4 text-[#2e7035] dark:text-[#87d68d]" />
          </div>
          <div className="flex-1">
            <h2 className="font-display text-base font-semibold text-foreground leading-tight">{meta.title}</h2>
            <p className="text-xs text-muted-foreground">{meta.subtitle}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 rounded-lg bg-[#87d68d]/[0.14] text-[#2e7035] dark:text-[#87d68d] text-xs font-medium">
              28 Fév 2026
            </span>
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-9 h-9 rounded-xl flex items-center justify-center border border-border bg-card/60 hover:bg-muted/60 transition-all hover:scale-105 active:scale-95"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-[hsl(38_85%_55%)]" />
              ) : (
                <Moon className="w-4 h-4 text-[#8491a3]" />
              )}
            </button>
          </div>
        </header>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto">
          {activeTab === "dashboard" && (
            <div className="p-7 space-y-6 max-w-[1280px]">
              <KPICards />
              <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
                <div className="xl:col-span-2">
                  <WorkloadChart />
                </div>
                <div className="xl:col-span-3">
                  <DecisionPanel />
                </div>
              </div>
              <ScheduleView />
              <CompliancePanel />
            </div>
          )}

          {activeTab === "chat" && (
            <div className="h-full max-w-3xl mx-auto px-4">
              <ChatPanel />
            </div>
          )}

          {activeTab === "planning" && (
            <div className="p-7 space-y-6 max-w-[1280px]">
              <ScheduleView />
            </div>
          )}

          {activeTab === "workload" && (
            <div className="p-7 space-y-6 max-w-[1280px]">
              <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
                <div className="xl:col-span-2">
                  <WorkloadChart />
                </div>
                <div className="xl:col-span-3">
                  <DecisionPanel />
                </div>
              </div>
            </div>
          )}

          {activeTab === "compliance" && (
            <div className="p-7 space-y-6 max-w-[1280px]">
              <CompliancePanel />
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Index;
