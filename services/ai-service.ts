import OpenAI from "openai";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { defaultAnalysis, defaultPortfolio, defaultQuestions, defaultRoadmap } from "@/lib/sample-data";
import type { InterviewQuestion, PortfolioAnalysis, ResumeAnalysis, SkillRoadmap } from "@/types";

function openai() {
  return process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;
}

function gemini() {
  return process.env.GEMINI_API_KEY ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY) : null;
}

async function structuredJson<T>(prompt: string, fallback: T): Promise<T> {
  try {
    const client = openai();
    if (client) {
      const response = await client.chat.completions.create({
        model: "gpt-4o-mini",
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: "You are HireFlow AI. Return concise, valid JSON only. Score fields must be 0-100." },
          { role: "user", content: prompt },
        ],
      });
      return JSON.parse(response.choices[0]?.message?.content ?? "{}") as T;
    }

    const google = gemini();
    if (google) {
      const model = google.getGenerativeModel({ model: "gemini-1.5-flash" });
      const result = await model.generateContent(`${prompt}\nReturn JSON only.`);
      return JSON.parse(result.response.text()) as T;
    }
  } catch (error) {
    console.error("AI provider failed, using fallback", error);
  }
  return fallback;
}

export async function analyzeResume(resumeText: string): Promise<ResumeAnalysis> {
  return structuredJson<ResumeAnalysis>(
    `Analyze this resume for ATS readiness. Return keys: atsScore, resumeStrength, interviewReadiness, skillMatch, portfolioRating, summary, missingKeywords, weakSections, suggestions, breakdown. Resume: ${resumeText.slice(0, 12000)}`,
    defaultAnalysis,
  );
}

export async function generateInterviewQuestions(input: { role: string; skills: string[]; level: string }): Promise<InterviewQuestion[]> {
  const data = await structuredJson<{ questions: InterviewQuestion[] }>(
    `Generate 10 interview questions for role ${input.role}, level ${input.level}, skills ${input.skills.join(", ")}. Categories must include Technical, Behavioral, HR, System Design, Scenario. Return { "questions": [...] }.`,
    { questions: defaultQuestions },
  );
  return data.questions;
}

export async function evaluateInterviewAnswer(question: string, answer: string) {
  return structuredJson(
    `Evaluate this interview answer. Return JSON with feedback, confidenceScore, communicationScore, fillerWords, improvements. Question: ${question}. Answer: ${answer}`,
    {
      feedback: "Strong direction. Lead with a clearer first sentence, quantify the outcome, and close with what you learned.",
      confidenceScore: 84,
      communicationScore: 82,
      fillerWords: ["um", "like"],
      improvements: ["Use STAR structure", "Add one metric", "Reduce filler words"],
    },
  );
}

export async function generateSkillRoadmap(role: string, resumeText = ""): Promise<SkillRoadmap> {
  return structuredJson<SkillRoadmap>(
    `Create a skill gap analysis for ${role}. Return match, missingSkills, certifications, roadmap with step/focus/duration. Resume context: ${resumeText.slice(0, 6000)}`,
    defaultRoadmap,
  );
}

export async function analyzePortfolio(links: Record<string, string>): Promise<PortfolioAnalysis> {
  return structuredJson<PortfolioAnalysis>(
    `Analyze candidate portfolio links for recruiter appeal. Return score, recruiterFeedback, strengths, improvements. Links: ${JSON.stringify(links)}`,
    defaultPortfolio,
  );
}
