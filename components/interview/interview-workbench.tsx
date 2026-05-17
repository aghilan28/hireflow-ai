"use client";

import { useMemo, useState } from "react";
import { Brain, ChevronDown, Loader2, Mic, Square } from "lucide-react";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { defaultQuestions } from "@/lib/sample-data";
import type { InterviewQuestion } from "@/types";

type SimpleSpeechRecognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onresult: ((event: { results: { [key: number]: { [key: number]: { transcript: string } } } }) => void) | null;
  start: () => void;
};

type SpeechRecognitionConstructor = new () => SimpleSpeechRecognition;

export function InterviewWorkbench() {
  const [role, setRole] = useState("Frontend Engineer");
  const [questions, setQuestions] = useState<InterviewQuestion[]>(defaultQuestions);
  const [loading, setLoading] = useState(false);
  const [recording, setRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [feedback, setFeedback] = useState("Answer feedback will appear after you record or type a response.");

  const activeQuestion = questions[0];
  const confidence = useMemo(() => Math.min(94, 62 + transcript.split(" ").filter(Boolean).length), [transcript]);
  const fillerCount = useMemo(() => (transcript.match(/\b(um|uh|like|basically|actually)\b/gi) ?? []).length, [transcript]);

  async function generate() {
    setLoading(true);
    try {
      const res = await fetch("/api/interview/questions", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ role, skills: ["React", "Next.js", "TypeScript"], level: "mid" }) });
      const data = await res.json();
      setQuestions(data.questions ?? defaultQuestions);
      toast.success("Interview set generated");
    } finally {
      setLoading(false);
    }
  }

  function speak() {
    if (!activeQuestion || typeof window === "undefined") return;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(new SpeechSynthesisUtterance(activeQuestion.question));
  }

  function startRecording() {
    const SpeechRecognitionCtor = (window as unknown as { SpeechRecognition?: SpeechRecognitionConstructor; webkitSpeechRecognition?: SpeechRecognitionConstructor }).SpeechRecognition ?? (window as unknown as { webkitSpeechRecognition?: SpeechRecognitionConstructor }).webkitSpeechRecognition;
    if (!SpeechRecognitionCtor) {
      toast.error("SpeechRecognition is not available in this browser");
      return;
    }
    const recognition = new SpeechRecognitionCtor();
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.onstart = () => setRecording(true);
    recognition.onend = () => setRecording(false);
    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      setTranscript(text);
      evaluate(text);
    };
    recognition.start();
  }

  async function evaluate(answer = transcript) {
    const res = await fetch("/api/interview/evaluate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question: activeQuestion.question, answer }) });
    const data = await res.json();
    setFeedback(data.feedback ?? "Strong structure. Add a measurable result and reduce filler words for a sharper answer.");
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[.9fr_1.1fr]">
      <Card>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input value={role} onChange={(e) => setRole(e.target.value)} className="h-11 flex-1 rounded-lg border border-white/10 bg-white/5 px-4 outline-none focus:border-cyan-300" />
          <Button onClick={generate} disabled={loading}>{loading ? <Loader2 className="animate-spin" size={18} /> : <Brain size={18} />} Generate</Button>
        </div>
        <div className="mt-5 space-y-3">
          {questions.map((q) => <details key={q.id} className="rounded-lg border border-white/10 bg-white/5 p-4" open={q.id === activeQuestion.id}><summary className="flex cursor-pointer list-none items-center justify-between gap-3"><span><span className="mr-2 rounded-lg bg-cyan-300/10 px-2 py-1 text-xs text-cyan-200">{q.category}</span>{q.question}</span><ChevronDown size={16} /></summary><p className="mt-3 text-sm text-slate-300">{q.hint}</p></details>)}
        </div>
      </Card>
      <Card>
        <div className="flex items-center justify-between gap-4"><div><p className="text-sm text-slate-400">Voice simulator</p><h2 className="text-2xl font-semibold">Live answer coach</h2></div><Button variant="secondary" onClick={speak}>Text-to-speech</Button></div>
        <div className="my-6 flex h-28 items-center justify-center gap-2 rounded-lg bg-white/5">{Array.from({ length: 24 }).map((_, i) => <span key={i} className={`w-1 rounded-full bg-cyan-300 ${recording ? "animate-pulse" : ""}`} style={{ height: `${18 + ((i * 17) % 58)}px` }} />)}</div>
        <div className="flex gap-3"><Button onClick={startRecording}>{recording ? <Square size={18} /> : <Mic size={18} />} {recording ? "Recording" : "Answer with mic"}</Button><Button variant="secondary" onClick={() => evaluate()}>Evaluate typed answer</Button></div>
        <textarea value={transcript} onChange={(e) => setTranscript(e.target.value)} className="mt-5 min-h-32 w-full rounded-lg border border-white/10 bg-white/5 p-4 outline-none focus:border-cyan-300" placeholder="Live transcript or typed response..." />
        <div className="mt-4 grid gap-3 md:grid-cols-3"><Metric label="Confidence" value={`${confidence}%`} /><Metric label="Communication" value="84%" /><Metric label="Fillers" value={String(fillerCount)} /></div>
        <div className="mt-4 rounded-lg border border-violet-300/20 bg-violet-300/10 p-4 text-sm leading-6 text-violet-50">{feedback}</div>
      </Card>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return <div className="rounded-lg bg-white/5 p-4"><p className="text-sm text-slate-400">{label}</p><p className="mt-1 text-2xl font-bold">{value}</p></div>;
}
