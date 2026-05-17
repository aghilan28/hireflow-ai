import { AppShell } from "@/components/dashboard/app-shell";
import { InterviewWorkbench } from "@/components/interview/interview-workbench";

export default function InterviewPage() {
  return <AppShell title="Interview AI" subtitle="Generate questions, practice with voice, and receive answer feedback."><InterviewWorkbench /></AppShell>;
}
