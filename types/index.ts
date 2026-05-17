export type ResumeAnalysis = {
  atsScore: number;
  resumeStrength: number;
  interviewReadiness: number;
  skillMatch: number;
  portfolioRating: number;
  summary: string;
  missingKeywords: string[];
  weakSections: string[];
  suggestions: string[];
  breakdown: { label: string; score: number }[];
};

export type InterviewQuestion = {
  id: string;
  category: "Technical" | "Behavioral" | "HR" | "System Design" | "Scenario";
  difficulty: "Warmup" | "Core" | "Senior";
  question: string;
  hint: string;
};

export type SkillRoadmap = {
  match: number;
  missingSkills: string[];
  certifications: string[];
  roadmap: { step: string; focus: string; duration: string }[];
};

export type PortfolioAnalysis = {
  score: number;
  recruiterFeedback: string;
  strengths: string[];
  improvements: string[];
};
