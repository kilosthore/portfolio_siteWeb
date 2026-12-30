"use client";

import { useRef, useState, type FormEvent } from "react";
import { Copy, Send } from "lucide-react";
import { Monde } from "@/components/monde/monde";
import { AppIcon } from "@/components/ui/app-icon";
import { useText } from "@/lib/i18n";
import { github, gmail } from "@/lib/icons";
import { EMAIL, GITHUB_URL } from "@/lib/projects";

export function ContactPage() {
  const { t } = useText();
  const [opened, setOpened] = useState(false);
  const [copy, setCopy] = useState<"idle" | "copied" | "copyFailed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Aucun serveur d'envoi : on ouvre la messagerie du visiteur, déjà remplie.
  const prepareEmail = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = `${data.get("message")}\n\n${data.get("name")}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(String(data.get("subject")))}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopy("copied");
    } catch {
      setCopy("copyFailed");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopy("idle"), 3000);
  };

  return (
    <Monde
      decor="courrier"
      scene="plane"
      title={t.contact.title}
      highlight={opened ? "envoi" : null}
      after={
        <form onSubmit={prepareEmail} aria-label={t.contact.send} className="mx-auto grid max-w-3xl gap-5 px-4 pb-10 pt-14 sm:px-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 font-semibold">
              {t.contact.name}
              <input className="champ font-normal" name="name" type="text" autoComplete="name" required />
            </label>
            <label className="grid gap-2 font-semibold">
              {t.contact.subject}
              <input className="champ font-normal" name="subject" type="text" required />
            </label>
          </div>
          <label className="grid gap-2 font-semibold">
            {t.contact.message}
            <textarea className="champ resize-y font-normal" name="message" rows={6} required />
          </label>
          <button type="submit" className="bouton justify-self-start">
            <Send className="size-4" aria-hidden="true" />
            {t.contact.send}
          </button>
          <p role="status" className="max-w-prose text-sm leading-relaxed text-muted-foreground">{opened ? t.contact.opened : t.contact.privacy}</p>
        </form>
      }
    >
      <div className="arrive">
        <p className="text-xl font-semibold">{t.contact.text}</p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <a href={`mailto:${EMAIL}`} className="bouton-verre break-all">
            <AppIcon logo={gmail} className="petite" />
            {EMAIL}
          </a>
          <button type="button" onClick={copyEmail} className="bouton-verre">
            <Copy className="size-5" aria-hidden="true" />
            <span aria-live="polite">{copy === "idle" ? t.contact.copy : t.contact[copy]}</span>
          </button>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="bouton-verre">
            <AppIcon logo={github} className="petite" />
            GitHub<span className="sr-only"> ({t.projects.newTab})</span>
          </a>
        </div>
        <p className="mt-4">{t.contact.place}</p>
      </div>
    </Monde>
  );
}
