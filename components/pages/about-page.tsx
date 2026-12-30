"use client";

import { useState } from "react";
import { Monde } from "@/components/monde/monde";
import { AppIcon } from "@/components/ui/app-icon";
import { Glass } from "@/components/ui/glass";
import { useText } from "@/lib/i18n";
import { logosFor } from "@/lib/icons";
import { skills, THIS_SITE } from "@/lib/projects";

export function AboutPage() {
  const { t } = useText();
  const [active, setActive] = useState<string | null>(null);

  return (
    <Monde
      decor="sentier"
      scene="tools"
      title={t.nav.about}
      highlight={active}
      onPick={(key) => setActive(key === active ? null : key)}
      after={
        <section aria-labelledby="outils" className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6">
          <h2 id="outils" className="text-4xl font-bold sm:text-5xl">{t.pages.tools}</h2>
          <dl className="outils">
            {skills.map((skill) => (
              <div key={skill.name}>
                <span className="flex gap-1.5">{logosFor(skill.name).map((logo) => <AppIcon key={logo.title} logo={logo} />)}</span>
                <dt>{skill.name}</dt>
                <dd>
                  <span className="sr-only">{t.about.used} </span>
                  {skill.usedIn.map((name) => (name === THIS_SITE ? t.about.here : name)).join(", ")}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      }
    >
      <Glass className="arrive fiche max-w-lg" radius={28} bezel={22} strength={50} blur={4}>
        <h2 className="text-3xl font-bold leading-tight sm:text-4xl">{t.about.title}</h2>
        <p className="mt-3 text-lg leading-relaxed">{t.about.text}</p>
      </Glass>
    </Monde>
  );
}
