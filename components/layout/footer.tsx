"use client";

import { ArrowUp } from "lucide-react";
import { useText } from "@/lib/i18n";
import { UPDATED } from "@/lib/projects";

export function Footer() {
  const { lang, t } = useText();
  const date = new Intl.DateTimeFormat(lang === "fr" ? "fr-CA" : "en-CA", { dateStyle: "long", timeZone: "UTC" }).format(new Date(UPDATED));

  return (
    <footer className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-2 px-4 py-12 sm:px-6">
      <p className="font-bold">Josué K.</p>
      <p className="text-sm text-muted-foreground">
        {t.footer.updated} <time dateTime={UPDATED}>{date}</time>
      </p>
      <a href="#" className="lien">
        {t.footer.top}
        <ArrowUp className="size-4" aria-hidden="true" />
      </a>
    </footer>
  );
}
