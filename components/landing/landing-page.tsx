"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, Play, Sparkles } from "lucide-react";
import { features } from "@/lib/sample-data";

const testimonials = [
  "HireFlow helped me turn a scattered resume into a focused interview story in one weekend.",
  "The dashboard looks and feels like something our recruiting team would actually buy.",
  "The voice simulator exposed filler words I had no idea I was repeating.",
];

const faqs = [
  ["Can I use it without an AI key?", "Yes. The app ships with deterministic fallback responses so demos still work locally."],
  ["Does it support PDF and DOCX?", "Yes. Uploads are parsed server-side with pdf-parse and mammoth."],
  ["Is the dashboard protected?", "Yes. Clerk middleware protects all product routes."],
  ["Can this deploy on Vercel?", "Yes. It is built with Next.js API routes, Prisma, and environment variables."],
];

export function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#05060a] text-white">
      <section className="noise relative min-h-screen px-5 py-5">
        <div className="absolute inset-0 aurora opacity-80" />
        <nav className="glass relative z-10 mx-auto flex max-w-7xl items-center justify-between rounded-lg px-4 py-3">
          <Link href="/" className="flex items-center gap-2 font-bold">
            <span className="grid size-9 place-items-center rounded-lg bg-white text-black"><Sparkles size={18} /></span>
            HireFlow AI
          </Link>
          <div className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <Link href="/dashboard">Dashboard</Link>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/sign-in" className="hidden rounded-lg px-4 py-2 text-sm text-slate-200 hover:bg-white/10 sm:block">Login</Link>
            <Link href="/sign-up" className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black">Sign Up</Link>
          </div>
        </nav>

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 pb-16 pt-20 lg:grid-cols-[1fr_.9fr] lg:pt-28">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/10 px-3 py-2 text-sm text-cyan-100">
              <Sparkles size={16} /> AI Resume & Interview Intelligence Platform
            </div>
            <h1 className="text-balance max-w-5xl text-5xl font-semibold tracking-tight text-white md:text-7xl">
              HireFlow AI
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
              Turn resumes, portfolios, and interview practice into a measurable career operating system with AI scoring, ATS intelligence, voice feedback, and role-specific skill roadmaps.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/resume-analysis" className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-white px-6 font-semibold text-black shadow-2xl shadow-violet-500/20">
                Analyze Resume <ArrowRight size={18} />
              </Link>
              <Link href="/interview-ai" className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/10 px-6 font-semibold text-white">
                <Play size={18} /> Try Interview AI
              </Link>
            </div>
            <div className="mt-10 grid max-w-xl grid-cols-3 gap-3 text-sm text-slate-300">
              {["ATS scoring", "Voice practice", "Skill maps"].map((item) => (
                <div className="rounded-lg border border-white/10 bg-white/5 p-3" key={item}><Check className="mb-2 text-cyan-300" size={16} />{item}</div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15, duration: 0.7 }} className="glass relative rounded-lg p-4">
            <div className="rounded-lg border border-white/10 bg-slate-950/80 p-4">
              <div className="mb-4 flex items-center justify-between">
                <div><p className="text-sm text-slate-400">Candidate intelligence</p><h2 className="text-xl font-semibold">Frontend Engineer</h2></div>
                <span className="rounded-lg bg-emerald-400/15 px-3 py-1 text-sm text-emerald-200">Investor-demo ready</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {["ATS 86", "Interview 82", "Skills 74", "Portfolio 81"].map((metric, index) => (
                  <div key={metric} className="rounded-lg border border-white/10 bg-white/[.06] p-4">
                    <div className="mb-6 text-sm text-slate-400">Signal {index + 1}</div>
                    <div className="text-3xl font-bold">{metric}</div>
                    <div className="mt-3 h-2 rounded-full bg-white/10"><div className="h-2 rounded-full bg-gradient-to-r from-violet-400 to-cyan-300" style={{ width: `${86 - index * 5}%` }} /></div>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-lg border border-cyan-300/20 bg-cyan-300/10 p-4 text-sm leading-6 text-cyan-50">
                AI recommendation: add quantified project impact, cloud deployment details, and a sharper system design narrative before applying.
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-5 py-20">
        <div className="mb-10 max-w-2xl"><p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Product suite</p><h2 className="mt-3 text-4xl font-semibold">Everything candidates need to become recruiter-readable.</h2></div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => <div key={feature.title} className="glass rounded-lg p-6"><feature.icon className="mb-5 text-cyan-300" /><h3 className="text-xl font-semibold">{feature.title}</h3><p className="mt-3 leading-7 text-slate-300">{feature.copy}</p></div>)}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-16 lg:grid-cols-2">
        <div className="glass rounded-lg p-8"><h2 className="text-3xl font-semibold">Product showcase</h2><p className="mt-4 text-slate-300">Upload a resume, select a target role, generate questions, practice by voice, and track every score from one unified workspace.</p><div className="mt-8 grid gap-3">{["Resume parser", "AI scoring engine", "Voice interview simulator", "Portfolio evaluator"].map((item) => <div className="rounded-lg bg-white/10 p-4" key={item}>{item}</div>)}</div></div>
        <div className="glass rounded-lg p-8"><h2 className="text-3xl font-semibold">Loved by ambitious builders</h2><div className="mt-6 grid gap-4">{testimonials.map((quote) => <blockquote className="rounded-lg border border-white/10 bg-white/5 p-5 text-slate-200" key={quote}>&ldquo;{quote}&rdquo;</blockquote>)}</div></div>
      </section>

      <section id="pricing" className="mx-auto max-w-7xl px-5 py-20">
        <h2 className="text-4xl font-semibold">Pricing for every hiring sprint</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {["Starter", "Pro", "Team"].map((plan, index) => <div className="glass rounded-lg p-6" key={plan}><h3 className="text-2xl font-semibold">{plan}</h3><p className="mt-3 text-4xl font-bold">{index === 0 ? "$0" : index === 1 ? "$19" : "$79"}<span className="text-base text-slate-400">/mo</span></p><ul className="mt-6 space-y-3 text-slate-300"><li>ATS scoring</li><li>Interview AI</li><li>{index === 0 ? "3 reports" : "Unlimited reports"}</li><li>{index === 2 ? "Team analytics" : "Portfolio scoring"}</li></ul></div>)}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-16">
        <h2 className="text-4xl font-semibold">FAQ</h2>
        <div className="mt-8 grid gap-3">
          {faqs.map(([q, a]) => <details key={q} className="glass rounded-lg p-5"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-3 text-slate-300">{a}</p></details>)}
        </div>
      </section>

      <footer className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-10 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
        <p>© 2026 HireFlow AI. Built for candidate intelligence.</p>
        <div className="flex gap-5"><Link href="/dashboard">Dashboard</Link><Link href="/settings">Settings</Link><a href="#features">Features</a></div>
      </footer>
    </main>
  );
}
