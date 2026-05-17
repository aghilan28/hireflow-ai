import { AppShell } from "@/components/dashboard/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  const sections = ["Profile settings", "Theme settings", "API key management", "Notification settings", "Resume management"];
  return (
    <AppShell title="Settings" subtitle="Manage profile preferences, AI providers, notifications, and resume assets.">
      <div className="grid gap-5 lg:grid-cols-2">
        {sections.map((section) => <Card key={section}><h2 className="text-xl font-semibold">{section}</h2><p className="mt-3 text-slate-400">Production-ready settings surface for {section.toLowerCase()}.</p><div className="mt-5 grid gap-3"><input className="h-11 rounded-lg border border-white/10 bg-white/5 px-4 outline-none" placeholder={section} /><Button variant="secondary">Save changes</Button></div></Card>)}
      </div>
    </AppShell>
  );
}
