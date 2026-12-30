import type { Metadata } from "next";
import { ContactPage } from "@/components/pages/contact-page";

export const metadata: Metadata = {
  title: "Contact | Josué K.",
  description: "Écrire à Josué K. pour un projet, un stage ou une question.",
};

export default function Page() {
  return <ContactPage />;
}
