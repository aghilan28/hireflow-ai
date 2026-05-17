"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ProgressRing } from "@/components/ui/progress-ring";
import { SkillRadar } from "@/components/charts/analytics-charts";
import { defaultRoadmap } from "@/lib/sample-data";
import type { SkillRoadmap } from "@/types";

export function SkillGapClient() {
  const [role, setRole] = useState("AI Product Engineer");
  const [roadmap, setRoadmap] = useState<SkillRoadmap>(defaultRoadmap);
  async function analyze() {
    const res = await fetch("/api/skill-gap", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ role }) });
    const data = await res.json();
    setRoadmap(data.roadmap ?? defaultRoadmap);
  }
  return <div className="grid gap-5 xl:grid-cols-[.8fr_1.2fr]"><Card><input value={role} onChange={(e) => setRole(e.target.value)} className="h-11 w-full rounded-lg border border-white/10 bg-white/5 px-4 outline-none" /><Button className="mt-4" onClick={analyze}>Analyze gap</Button><div className="mt-8 flex justify-center"><ProgressRing value={roadmap.match} size={140} /></div><p className="mt-5 text-center text-slate-300">Skill match for {role}</p></Card><Card><div className="grid gap-5 lg:grid-cols-2"><div><h3 className="font-semibold">Radar</h3><SkillRadar /></div><div><h3 className="font-semibold">Missing skills</h3><div className="mt-4 flex flex-wrap gap-2">{roadmap.missingSkills.map((skill) => <span className="rounded-lg bg-white/10 px-3 py-2 text-sm" key={skill}>{skill}</span>)}</div><h3 className="mt-6 font-semibold">Certifications</h3><div className="mt-3 space-y-2">{roadmap.certifications.map((cert) => <div className="rounded-lg bg-white/5 p-3 text-sm" key={cert}>{cert}</div>)}</div></div></div><div className="mt-6 grid gap-3 md:grid-cols-4">{roadmap.roadmap.map((item) => <div className="rounded-lg border border-white/10 bg-white/5 p-4" key={item.step}><p className="text-sm text-cyan-300">{item.step}</p><h4 className="mt-2 font-semibold">{item.focus}</h4><p className="mt-3 text-sm text-slate-400">{item.duration}</p></div>)}</div></Card></div>;
}
