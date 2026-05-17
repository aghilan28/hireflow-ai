import { AppShell } from "@/components/dashboard/app-shell";
import { PortfolioClient } from "@/components/portfolio/portfolio-client";

export default function PortfolioPage() {
  return <AppShell title="Portfolio score" subtitle="Evaluate GitHub, LinkedIn, and portfolio strength through a recruiter lens."><PortfolioClient /></AppShell>;
}
