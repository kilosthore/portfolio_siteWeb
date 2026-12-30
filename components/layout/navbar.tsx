"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Glass } from "@/components/ui/glass";
import { setLang, useText, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const languages: { code: Lang; name: string }[] = [
  { code: "fr", name: "Français" },
  { code: "en", name: "English" },
];

function LanguageSwitch() {
  const { lang, t } = useText();
  return (
    <div role="group" aria-label={t.language} className="flex">
      {languages.map(({ code, name }) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-label={name}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          className={cn("h-11 min-w-10 rounded-full px-2 text-sm font-bold", lang === code ? "underline decoration-peche decoration-3 underline-offset-6" : "text-muted-foreground")}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export function Navbar() {
  const { lang, t } = useText();
  const path = usePathname();
  const current = (href: string) => (path === href ? "page" : path.startsWith(`${href}/`) ? "true" : undefined);
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const links = [
    { label: t.nav.projects, href: "/projets" },
    { label: t.nav.about, href: "/parcours" },
    { label: t.nav.contact, href: "/contact" },
  ];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <header ref={header} className="fixed inset-x-0 top-3 z-50 mx-auto max-w-7xl px-4 sm:top-4 sm:px-6">
      <Glass className="verre-lisible flex h-14 items-center justify-between gap-2 pl-6 pr-2" radius={28} bezel={22} strength={46} blur={5}>
        <Link href="/" aria-label={t.nav.home} className="text-lg font-bold tracking-tight">
          Josué K.
        </Link>
        <nav aria-label={t.nav.label} className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} aria-current={current(link.href)} className="flex h-11 items-center rounded-full px-4 font-semibold hover:bg-foreground/10 aria-[current]:bg-foreground aria-[current]:text-background">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center">
          <LanguageSwitch />
          <ThemeToggle />
          <button
            ref={toggle}
            type="button"
            aria-label={open ? t.nav.close : t.nav.open}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen(!open)}
            className="flex size-11 items-center justify-center rounded-full hover:bg-foreground/10 md:hidden"
          >
            {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
          </button>
        </div>
      </Glass>

      <nav id="menu-mobile" aria-label={t.nav.label} hidden={!open} className="mt-2 rounded-[1.75rem] border bg-card p-3 shadow-xl md:hidden">
        {links.map((link) => (
          <Link key={link.href} href={link.href} aria-current={current(link.href)} onClick={() => setOpen(false)} className="flex min-h-14 items-center rounded-2xl px-4 text-2xl font-bold hover:bg-muted aria-[current]:bg-muted">
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
