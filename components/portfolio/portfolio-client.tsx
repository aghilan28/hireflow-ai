"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ProgressRing } from "@/components/ui/progress-ring";
import { defaultPortfolio } from "@/lib/sample-data";
import type { PortfolioAnalysis } from "@/types";

export function PortfolioClient() {
  const [analysis, setAnalysis] = useState<PortfolioAnalysis>(defaultPortfolio);
  const [links, setLinks] = useState({ github: "https://github.com/yourname", linkedin: "https://linkedin.com/in/yourname", portfolio: "https://yourportfolio.dev" });
  async function analyze() {
    const res = await fetch("/api/portfolio", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(links) });
    const data = await res.json();
    setAnalysis(data.analysis ?? defaultPortfolio);
  }
  return <div className="grid gap-5 xl:grid-cols-[.8fr_1.2fr]"><Card className="space-y-3">{Object.entries(links).map(([key, value]) => <input key={key} value={value} onChange={(e) => setLinks({ ...links, [key]: e.target.value })} className="h-11 w-full rounded-lg border border-white/10 bg-white/5 px-4 outline-none" />)}<Button onClick={analyze}>Score portfolio</Button><div className="flex justify-center pt-5"><ProgressRing value={analysis.score} size={140} /></div></Card><Card><h2 className="text-2xl font-semibold">AI recruiter feedback</h2><p className="mt-3 leading-7 text-slate-300">{analysis.recruiterFeedback}</p><div className="mt-6 grid gap-4 md:grid-cols-2"><div><h3 className="font-semibold">Strengths</h3><div className="mt-3 space-y-2">{analysis.strengths.map((s) => <div className="rounded-lg bg-emerald-400/10 p-3 text-sm text-emerald-100" key={s}>{s}</div>)}</div></div><div><h3 className="font-semibold">Improvements</h3><div className="mt-3 space-y-2">{analysis.improvements.map((s) => <div className="rounded-lg bg-violet-400/10 p-3 text-sm text-violet-100" key={s}>{s}</div>)}</div></div></div></Card></div>;
}
