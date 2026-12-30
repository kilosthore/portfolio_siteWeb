"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Monde } from "@/components/monde/monde";
import { AppIcon } from "@/components/ui/app-icon";
import { Glass } from "@/components/ui/glass";
import { useText } from "@/lib/i18n";
import { github, logosFor } from "@/lib/icons";
import { GITHUB_URL, projects } from "@/lib/projects";

export function ProjectsPage() {
  const { t } = useText();
  const router = useRouter();
  const [active, setActive] = useState<string | null>(null);

  return (
    <Monde
      decor="montgolfieres"
      scene="balloons"
      title={t.projects.title}
      highlight={active}
      onPick={(key) => router.push(`/projets/${projects.find(({ pictogram }) => pictogram === key)!.slug}`)}
    >
      <ul className="cartes">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link
              href={`/projets/${project.slug}`}
              onPointerEnter={() => setActive(project.pictogram)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(project.pictogram)}
              onBlur={() => setActive(null)}
            >
              <Glass className="carte" radius={24} bezel={18} strength={40} blur={4}>
                <h2>{project.title}</h2>
                <p>{t.pages.short[project.pictogram]}</p>
                <span className="flex gap-1.5">
                  {project.tags.flatMap(logosFor).slice(0, 4).map((logo) => <AppIcon key={logo.title} logo={logo} className="petite" />)}
                </span>
                <ArrowUpRight className="carte-fleche" aria-hidden="true" />
              </Glass>
            </Link>
          </li>
        ))}
      </ul>
      <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="bouton-verre mt-3">
        <AppIcon logo={github} className="petite" />
        {t.projects.more}
      </a>
    </Monde>
  );
}
