import { AppShell } from "@/components/dashboard/app-shell";
import { Card } from "@/components/ui/card";
import { SignalPie, SkillRadar, TrendChart } from "@/components/charts/analytics-charts";

export default function AnalyticsPage() {
  return (
    <AppShell title="Analytics" subtitle="Track readiness trends, improvements, and candidate signal quality.">
      <div className="grid gap-5 xl:grid-cols-2">
        <Card><h2 className="mb-5 text-xl font-semibold">ATS and interview trends</h2><TrendChart /></Card>
        <Card><h2 className="mb-5 text-xl font-semibold">Skill radar</h2><SkillRadar /></Card>
        <Card><h2 className="mb-5 text-xl font-semibold">Resume improvements</h2><TrendChart /></Card>
        <Card><h2 className="mb-5 text-xl font-semibold">Readiness distribution</h2><SignalPie /></Card>
      </div>
    </AppShell>
  );
}
