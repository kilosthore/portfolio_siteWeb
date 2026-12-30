"use client";

import { useText } from "@/lib/i18n";

export function SkipLink() {
  const { t } = useText();
  return (
    <a href="#contenu" className="bouton fixed left-4 top-4 z-60 -translate-y-28 focus:translate-y-0">
      {t.skip}
    </a>
  );
}
