"use client";

import { useState } from "react";
import { useDropzone } from "react-dropzone";
import { FileText, Loader2, UploadCloud } from "lucide-react";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ProgressRing } from "@/components/ui/progress-ring";
import { BreakdownBars } from "@/components/charts/analytics-charts";
import { defaultAnalysis } from "@/lib/sample-data";
import type { ResumeAnalysis } from "@/types";

export function ResumeUploader() {
  const [analysis, setAnalysis] = useState<ResumeAnalysis>(defaultAnalysis);
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState("sample-full-stack-resume.pdf");

  const onDrop = async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;
    setFileName(file.name);
    setLoading(true);
    const form = new FormData();
    form.append("file", file);
    try {
      const response = await fetch("/api/resume/analyze", { method: "POST", body: form });
      const data = await response.json();
      setAnalysis(data.analysis ?? defaultAnalysis);
      toast.success("Resume analysis complete");
    } catch {
      toast.error("Using local fallback analysis");
      setAnalysis(defaultAnalysis);
    } finally {
      setLoading(false);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"], "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"] },
    maxFiles: 1,
  });

  return (
    <div className="grid gap-5 xl:grid-cols-[.8fr_1.2fr]">
      <Card className="space-y-5">
        <div {...getRootProps()} className="grid min-h-72 cursor-pointer place-items-center rounded-lg border border-dashed border-cyan-300/40 bg-cyan-300/5 p-8 text-center transition hover:bg-cyan-300/10">
          <input {...getInputProps()} />
          <div>
            {loading ? <Loader2 className="mx-auto mb-4 animate-spin text-cyan-300" size={42} /> : <UploadCloud className="mx-auto mb-4 text-cyan-300" size={42} />}
            <h2 className="text-2xl font-semibold">{isDragActive ? "Drop the resume here" : "Upload resume"}</h2>
            <p className="mt-3 text-slate-400">PDF or DOCX. We parse, score, and generate an improvement report.</p>
            <Button className="mt-6" disabled={loading}>{loading ? "Analyzing..." : "Choose file"}</Button>
          </div>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/5 p-4">
          <div className="flex items-center gap-3"><FileText className="text-violet-300" /><div><p className="font-semibold">{fileName}</p><p className="text-sm text-slate-400">Parsed text preview and stored analysis ready for AI workflows.</p></div></div>
        </div>
      </Card>
      <Card>
        <div className="flex flex-col gap-6 md:flex-row md:items-center">
          <ProgressRing value={analysis.atsScore} />
          <div><p className="text-sm uppercase tracking-[0.2em] text-cyan-300">ATS Score</p><h2 className="mt-2 text-3xl font-semibold">Recruiter-ready with targeted edits</h2><p className="mt-3 text-slate-300">{analysis.summary}</p></div>
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <div><h3 className="mb-3 font-semibold">Score breakdown</h3><BreakdownBars data={analysis.breakdown} /></div>
          <div><h3 className="mb-3 font-semibold">AI suggestions</h3><div className="space-y-3">{analysis.suggestions.map((item) => <div key={item} className="rounded-lg bg-white/5 p-3 text-sm text-slate-200">{item}</div>)}</div></div>
        </div>
      </Card>
    </div>
  );
}
