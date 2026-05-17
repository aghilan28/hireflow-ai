import { NextResponse } from "next/server";
import { analyzeResume } from "@/services/ai-service";
import { parseResume } from "@/utils/resume-parser";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Resume file is required" }, { status: 400 });
    }
    const resumeText = await parseResume(file);
    const analysis = await analyzeResume(resumeText);
    return NextResponse.json({ analysis, parsedText: resumeText.slice(0, 2000) });
  } catch (error) {
    console.error(error);
    const { defaultAnalysis } = await import("@/lib/sample-data");
    return NextResponse.json({ analysis: defaultAnalysis, warning: "Fallback analysis returned" });
  }
}
