import { AppShell } from "@/components/dashboard/app-shell";
import { SkillGapClient } from "@/components/skill-gap/skill-gap-client";

export default function SkillGapPage() {
  return <AppShell title="Skill gap" subtitle="Compare your current resume against the role you want next."><SkillGapClient /></AppShell>;
}
