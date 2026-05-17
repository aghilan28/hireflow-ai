import { NextResponse } from "next/server";
import { evaluateInterviewAnswer } from "@/services/ai-service";

export async function POST(request: Request) {
  const body = await request.json();
  const result = await evaluateInterviewAnswer(body.question ?? "", body.answer ?? "");
  return NextResponse.json(result);
}
