import type { Metadata } from "next";
import { AboutPage } from "@/components/pages/about-page";

export const metadata: Metadata = {
  title: "Parcours | Josué K.",
  description: "Josué K. étudie la programmation à La Cité, à Ottawa. Ses outils, et les projets où ils servent.",
};

export default function Page() {
  return <AboutPage />;
}
