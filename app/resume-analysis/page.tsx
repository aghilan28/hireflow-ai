import { AppShell } from "@/components/dashboard/app-shell";
import { ResumeUploader } from "@/components/resume/resume-uploader";

export default function ResumeAnalysisPage() {
  return <AppShell title="Resume analysis" subtitle="Upload PDF or DOCX resumes and generate ATS intelligence."><ResumeUploader /></AppShell>;
}
