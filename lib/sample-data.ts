import { BarChart3, Brain, BriefcaseBusiness, FileText, Gauge, Mic, Radar, Sparkles, Target, Trophy } from "lucide-react";
import type { InterviewQuestion, PortfolioAnalysis, ResumeAnalysis, SkillRoadmap } from "@/types";

export const features = [
  { icon: FileText, title: "AI Resume Intelligence", copy: "Parse PDF and DOCX resumes, detect structure, score ATS readiness, and surface high-impact edits." },
  { icon: Brain, title: "Interview AI", copy: "Generate role-specific technical, behavioral, HR, scenario, and system design questions with answer hints." },
  { icon: Mic, title: "Voice Simulator", copy: "Practice answers with speech-to-text, timers, filler-word detection, confidence scoring, and feedback." },
  { icon: Radar, title: "Skill Gap Roadmaps", copy: "Compare your resume against target roles and receive a practical learning roadmap." },
  { icon: BriefcaseBusiness, title: "Portfolio Scoring", copy: "Review GitHub, LinkedIn, and portfolio URLs through a recruiter-grade lens." },
  { icon: BarChart3, title: "Progress Analytics", copy: "Track ATS score trends, interview readiness, resume strength, and skill growth over time." },
];

export const dashboardStats = [
  { title: "ATS Score", value: 86, delta: "+12%", icon: Gauge, tone: "from-violet-500 to-fuchsia-500" },
  { title: "Resume Strength", value: 78, delta: "+9%", icon: FileText, tone: "from-sky-500 to-cyan-400" },
  { title: "Interview Readiness", value: 82, delta: "+18%", icon: Mic, tone: "from-emerald-400 to-teal-500" },
  { title: "Skill Match", value: 74, delta: "+7%", icon: Target, tone: "from-blue-500 to-indigo-500" },
  { title: "Portfolio Rating", value: 81, delta: "+15%", icon: Trophy, tone: "from-amber-400 to-pink-500" },
];

export const atsTrend = [
  { month: "Jan", ats: 54, interview: 42, skill: 48 },
  { month: "Feb", ats: 61, interview: 50, skill: 53 },
  { month: "Mar", ats: 68, interview: 58, skill: 61 },
  { month: "Apr", ats: 73, interview: 66, skill: 67 },
  { month: "May", ats: 86, interview: 82, skill: 74 },
];

export const radarData = [
  { subject: "React", value: 92 },
  { subject: "Node", value: 78 },
  { subject: "System Design", value: 66 },
  { subject: "Databases", value: 74 },
  { subject: "AI Tools", value: 88 },
  { subject: "Communication", value: 80 },
];

export const defaultAnalysis: ResumeAnalysis = {
  atsScore: 86,
  resumeStrength: 78,
  interviewReadiness: 82,
  skillMatch: 74,
  portfolioRating: 81,
  summary: "Strong full-stack profile with clear technical breadth. The resume will perform better with quantified outcomes, tighter role keywords, and a sharper project impact section.",
  missingKeywords: ["PostgreSQL", "CI/CD", "system design", "observability", "A/B testing"],
  weakSections: ["Achievements", "Leadership signals", "Cloud deployment details"],
  suggestions: [
    "Rewrite bullets to include measurable outcomes such as latency reduction, revenue impact, or adoption.",
    "Add a compact skills matrix aligned to the target role rather than a long keyword list.",
    "Move the strongest production project above coursework and describe architecture choices.",
    "Include deployment, monitoring, and collaboration details to increase seniority signal.",
  ],
  breakdown: [
    { label: "Formatting", score: 92 },
    { label: "Keywords", score: 78 },
    { label: "Experience", score: 84 },
    { label: "Projects", score: 88 },
    { label: "Impact", score: 70 },
  ],
};

export const defaultQuestions: InterviewQuestion[] = [
  { id: "q1", category: "Technical", difficulty: "Core", question: "Walk me through how you would optimize a slow Next.js dashboard that renders many charts.", hint: "Discuss server/client boundaries, memoization, data shape, dynamic imports, and profiling." },
  { id: "q2", category: "Behavioral", difficulty: "Warmup", question: "Tell me about a time you improved an existing product without being asked.", hint: "Use a concise situation, action, measurable result, and reflection." },
  { id: "q3", category: "System Design", difficulty: "Senior", question: "Design a resume analysis pipeline that handles uploads, parsing, AI scoring, and audit history.", hint: "Cover queues, storage, parsing workers, schema, retries, and privacy." },
  { id: "q4", category: "Scenario", difficulty: "Core", question: "A recruiter says your project feels impressive but unclear. How would you rewrite it?", hint: "Prioritize user, problem, stack, complexity, result, and link to proof." },
];

export const defaultRoadmap: SkillRoadmap = {
  match: 74,
  missingSkills: ["System design", "PostgreSQL indexing", "CI/CD pipelines", "Cloud observability", "Testing strategy"],
  certifications: ["AWS Cloud Practitioner", "Meta Front-End Developer", "Google UX Design"],
  roadmap: [
    { step: "Week 1", focus: "Role keyword alignment and resume proof points", duration: "5 days" },
    { step: "Week 2", focus: "Build one deployable system design case study", duration: "7 days" },
    { step: "Week 3", focus: "Add CI/CD, tests, logs, and metrics to portfolio project", duration: "7 days" },
    { step: "Week 4", focus: "Mock interviews and recruiter narrative polish", duration: "5 days" },
  ],
};

export const defaultPortfolio: PortfolioAnalysis = {
  score: 81,
  recruiterFeedback: "The portfolio communicates strong execution and product taste. It needs clearer project outcomes, more live demos, and evidence of collaboration to feel recruiter-ready.",
  strengths: ["Modern stack", "Clean visual presentation", "Practical AI product ideas", "Consistent GitHub activity"],
  improvements: ["Pin the strongest repositories", "Add architecture diagrams", "Write case studies with metrics", "Improve LinkedIn headline and featured links"],
};

export const activity = [
  { title: "Resume analyzed", detail: "ATS score improved from 74 to 86", icon: Sparkles },
  { title: "Interview set generated", detail: "18 questions for Frontend Engineer", icon: Brain },
  { title: "Skill roadmap updated", detail: "System design moved to priority lane", icon: Target },
];
