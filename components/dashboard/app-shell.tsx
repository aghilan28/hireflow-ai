"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, BarChart3, BriefcaseBusiness, FileText, Home, Mic, Moon, Settings, Sparkles, Target } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/resume-analysis", label: "Resume Analysis", icon: FileText },
  { href: "/interview-ai", label: "Interview AI", icon: Mic },
  { href: "/skill-gap", label: "Skill Gap", icon: Target },
  { href: "/portfolio-score", label: "Portfolio Score", icon: BriefcaseBusiness },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function AppShell({ children, title, subtitle }: { children: React.ReactNode; title: string; subtitle: string }) {
  const pathname = usePathname();
  const { setTheme, theme } = useTheme();
  return (
    <div className="min-h-screen bg-[#05060a] text-white">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-white/10 bg-slate-950/80 p-4 backdrop-blur-xl lg:block">
        <Link href="/" className="mb-8 flex items-center gap-3 px-2 text-xl font-bold"><span className="grid size-10 place-items-center rounded-lg bg-white text-black"><Sparkles size={18} /></span>HireFlow AI</Link>
        <nav className="space-y-1">
          {nav.map((item) => <Link key={item.href} href={item.href} className={cn("flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white", pathname === item.href && "bg-white text-slate-950 hover:bg-white hover:text-slate-950")}><item.icon size={18} />{item.label}</Link>)}
        </nav>
      </aside>
      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/70 px-5 py-4 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-4">
            <div><h1 className="text-2xl font-semibold">{title}</h1><p className="text-sm text-slate-400">{subtitle}</p></div>
            <div className="flex items-center gap-2">
              <button className="grid size-10 place-items-center rounded-lg border border-white/10 bg-white/5"><Bell size={18} /></button>
              <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")} className="grid size-10 place-items-center rounded-lg border border-white/10 bg-white/5"><Moon size={18} /></button>
              <Link href="/settings" className="grid size-10 place-items-center rounded-lg bg-gradient-to-br from-violet-400 to-cyan-300 text-sm font-bold text-slate-950">HF</Link>
            </div>
          </div>
          <div className="mt-4 flex gap-2 overflow-x-auto lg:hidden">
            {nav.map((item) => <Link key={item.href} href={item.href} className={cn("shrink-0 rounded-lg border border-white/10 px-3 py-2 text-sm text-slate-300", pathname === item.href && "bg-white text-black")}>{item.label}</Link>)}
          </div>
        </header>
        <main className="px-5 py-6 md:px-8">{children}</main>
      </div>
    </div>
  );
}
