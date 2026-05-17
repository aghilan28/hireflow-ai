import { NextResponse } from "next/server";
import { generateSkillRoadmap } from "@/services/ai-service";

export async function POST(request: Request) {
  const body = await request.json();
  const roadmap = await generateSkillRoadmap(body.role ?? "Software Engineer", body.resumeText ?? "");
  return NextResponse.json({ roadmap });
}
