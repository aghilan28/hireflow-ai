"use client";

import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { atsTrend, radarData } from "@/lib/sample-data";

export function TrendChart() {
  return <ResponsiveContainer width="100%" height={280}><AreaChart data={atsTrend}><defs><linearGradient id="ats" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.65}/><stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="rgba(255,255,255,.08)" /><XAxis dataKey="month" stroke="#94a3b8" /><YAxis stroke="#94a3b8" /><Tooltip contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,.12)", borderRadius: 8 }} /><Area type="monotone" dataKey="ats" stroke="#a78bfa" fill="url(#ats)" strokeWidth={3} /><Area type="monotone" dataKey="interview" stroke="#22d3ee" fill="transparent" strokeWidth={3} /></AreaChart></ResponsiveContainer>;
}

export function SkillRadar() {
  return <ResponsiveContainer width="100%" height={280}><RadarChart data={radarData}><PolarGrid stroke="rgba(255,255,255,.12)" /><PolarAngleAxis dataKey="subject" tick={{ fill: "#cbd5e1", fontSize: 12 }} /><Radar dataKey="value" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.28} /></RadarChart></ResponsiveContainer>;
}

export function BreakdownBars({ data }: { data: { label: string; score: number }[] }) {
  return <ResponsiveContainer width="100%" height={250}><BarChart data={data}><CartesianGrid stroke="rgba(255,255,255,.08)" /><XAxis dataKey="label" stroke="#94a3b8" /><YAxis stroke="#94a3b8" /><Tooltip contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,.12)", borderRadius: 8 }} /><Bar dataKey="score" radius={[8, 8, 0, 0]} fill="#8b5cf6" /></BarChart></ResponsiveContainer>;
}

export function SignalPie() {
  const data = [{ name: "Ready", value: 62 }, { name: "Improve", value: 24 }, { name: "Risk", value: 14 }];
  return <ResponsiveContainer width="100%" height={250}><PieChart><Pie data={data} dataKey="value" innerRadius={62} outerRadius={92} paddingAngle={4}>{data.map((_, i) => <Cell key={i} fill={["#22d3ee", "#8b5cf6", "#f59e0b"][i]} />)}</Pie><Tooltip contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,.12)", borderRadius: 8 }} /></PieChart></ResponsiveContainer>;
}
