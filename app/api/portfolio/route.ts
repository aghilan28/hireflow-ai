import { NextResponse } from "next/server";
import { analyzePortfolio } from "@/services/ai-service";

export async function POST(request: Request) {
  const body = await request.json();
  const analysis = await analyzePortfolio(body);
  return NextResponse.json({ analysis });
}
