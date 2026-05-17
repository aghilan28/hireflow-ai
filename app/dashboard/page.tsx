"use client";

import { AppShell } from "@/components/dashboard/app-shell";
import { StatCard } from "@/components/dashboard/stat-card";
import { Card } from "@/components/ui/card";
import { SignalPie, SkillRadar, TrendChart } from "@/components/charts/analytics-charts";
import { activity, dashboardStats } from "@/lib/sample-data";

export default function DashboardPage() {
  return (
    <AppShell title="Command center" subtitle="Live career intelligence across resumes, interviews, skills, and portfolio signals.">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {dashboardStats.map((stat) => <StatCard key={stat.title} {...stat} />)}
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[1.4fr_.8fr]">
        <Card><div className="mb-5"><h2 className="text-xl font-semibold">Performance trend</h2><p className="text-sm text-slate-400">ATS, interview, and skill growth over time.</p></div><TrendChart /></Card>
        <Card><div className="mb-5"><h2 className="text-xl font-semibold">Readiness mix</h2><p className="text-sm text-slate-400">Opportunity areas by signal.</p></div><SignalPie /></Card>
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[.9fr_1.1fr]">
        <Card><h2 className="text-xl font-semibold">Skill radar</h2><SkillRadar /></Card>
        <Card><h2 className="text-xl font-semibold">Recent activity</h2><div className="mt-4 space-y-3">{activity.map((item) => <div key={item.title} className="flex gap-3 rounded-lg bg-white/5 p-4"><item.icon className="text-cyan-300" /><div><p className="font-semibold">{item.title}</p><p className="text-sm text-slate-400">{item.detail}</p></div></div>)}</div></Card>
      </div>
    </AppShell>
  );
}
