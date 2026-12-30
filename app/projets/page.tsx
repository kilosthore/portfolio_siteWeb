import type { Metadata } from "next";
import { ProjectsPage } from "@/components/pages/projects-page";

export const metadata: Metadata = {
  title: "Mes projets | Josué K.",
  description: "Les projets de Josué K. : TorcolBank, GoldBrainIQ, ChokiCutter et CitéCovoit.",
};

export default function Page() {
  return <ProjectsPage />;
}
