"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import { Monde } from "@/components/monde/monde";
import { AppIcon } from "@/components/ui/app-icon";
import { Glass } from "@/components/ui/glass";
import { useText } from "@/lib/i18n";
import { github, logosFor } from "@/lib/icons";
import { projects } from "@/lib/projects";

export function ProjectPage({ slug }: { slug: string }) {
  const { lang, t } = useText();
  const index = projects.findIndex((project) => project.slug === slug);
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const text = lang === "en" ? project.en : project;
  const label = (action: string) => `${action} : ${project.title} (${t.projects.newTab})`;

  return (
    <Monde decor={project.pictogram} scene={project.pictogram} title={project.title}>
      <div className="duo">
        <Glass className="arrive fiche max-w-md" radius={28} bezel={22} strength={50} blur={4}>
          <p className="text-lg leading-relaxed">{text.description}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label={label(t.projects.site)} className="bouton">
                {t.projects.site}
                <ArrowUpRight className="size-5" aria-hidden="true" />
              </a>
            )}
            {project.github ? (
              <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={label(t.projects.code)} className="bouton-verre">
                <AppIcon logo={github} className="petite" />
                {t.projects.code}
              </a>
            ) : (
              <span className="inline-flex min-h-11 items-center gap-2 font-semibold">
                <Lock className="size-5" aria-hidden="true" />
                {t.projects.private}
              </span>
            )}
          </div>
        </Glass>
        <Glass className="arrive fiche sm:w-92" radius={28} bezel={22} strength={50} blur={4}>
          <h2>{t.pages.made}</h2>
          <ul>
            {project.tags.map((tag) => {
              const [logo] = logosFor(tag);
              return (
                <li key={tag}>
                  {logo && <AppIcon logo={logo} />}
                  {tag}
                </li>
              );
            })}
          </ul>
          <p>{text.credit}, {project.year}</p>
        </Glass>
      </div>
      <nav aria-label={t.pages.others} className="arrive mt-4 flex flex-wrap justify-between gap-3">
        <Link href="/projets" className="bouton-verre simple"><ArrowLeft className="size-4" aria-hidden="true" />{t.projects.title}</Link>
        <Link href={`/projets/${next.slug}`} className="bouton-verre simple">{t.pages.next} : {next.title}<ArrowRight className="size-4" aria-hidden="true" /></Link>
      </nav>
    </Monde>
  );
}
