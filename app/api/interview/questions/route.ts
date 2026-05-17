import { NextResponse } from "next/server";
import { generateInterviewQuestions } from "@/services/ai-service";

export async function POST(request: Request) {
  const body = await request.json();
  const questions = await generateInterviewQuestions({
    role: body.role ?? "Frontend Engineer",
    skills: body.skills ?? ["React", "TypeScript"],
    level: body.level ?? "mid",
  });
  return NextResponse.json({ questions });
}
