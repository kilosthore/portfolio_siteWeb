"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { PictogramName } from "@/lib/projects";
import { Glass } from "@/components/ui/glass";
import { useText } from "@/lib/i18n";
import { projects } from "@/lib/projects";
import type { OrbitScene } from "./orbit-scene";
import portrait from "./josue.webp";
import relief from "./josue-relief.webp";

const text = {
  fr: { title: "Des idées qui tournent, et qui marchent.", work: "Collaborer avec moi", alt: "Josué, souriant, en pull gris", list: "Aller à un projet" },
  en: { title: "Ideas that go around, and work.", work: "Work with me", alt: "Josué, smiling, in a grey sweater", list: "Go to a project" },
};

const icons: Record<PictogramName, string> = {
  bank: "M4 9.5 12 4l8 5.5zM6 10v7M10 10v7M14 10v7M18 10v7M4 20h16",
  ball: "M3.5 12a8.5 8.5 0 1 0 17 0 8.5 8.5 0 1 0-17 0M12 3.5v17M3.5 12h17M6 6c3.5 3 3.5 9 0 12M18 6c-3.5 3-3.5 9 0 12",
  clip: "M9.5 2.5h5a3 3 0 0 1 3 3v13a3 3 0 0 1-3 3h-5a3 3 0 0 1-3-3v-13a3 3 0 0 1 3-3M10.500 9l4 3-4 3z",
  car: "M5.500 16.500H3v-4l3-1L8.500 7h7l2.500 4.500 3 1v4h-2.500M9.500 16.500h5M5.500 16.500a2 2 0 1 0 4 0 2 2 0 1 0-4 0M14.500 16.500a2 2 0 1 0 4 0 2 2 0 1 0-4 0",
};

const pageOf = (name: PictogramName) => `/projets/${projects.find(({ pictogram }) => pictogram === name)!.slug}`;

export function OrbitHero() {
  const { lang, t } = useText();
  const router = useRouter();
  const words = text[lang];
  const canvas = useRef<HTMLCanvasElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const scene = useRef<OrbitScene>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const options = {
      canvas: canvas.current!,
      image: image.current!,
      photoUrl: portrait.src,
      reliefUrl: relief.src,
      projects: projects.map((project) => project.pictogram),
      calm: matchMedia("(prefers-reduced-motion: reduce)").matches,
      onReady: () => !cancelled && setReady(true),
    };
    // Three.js se charge après la page. S'il échoue, la photo HTML reste en place.
    const start = async () => {
      const { createOrbit } = await import("./orbit-scene");
      if (cancelled) return;
      const created = await createOrbit(options);
      if (cancelled) created.dispose();
      else scene.current = created;
    };
    start().catch((error) => console.warn("Orbite 3D indisponible :", error));
    return () => {
      cancelled = true;
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  const onCanvasClick = (event: MouseEvent) => {
    const name = scene.current?.pick(event.clientX, event.clientY);
    if (name) router.push(pageOf(name));
  };

  return (
    <section className="orbite">
      <Image ref={image} src={portrait} alt={words.alt} unoptimized preload className="orbite-photo" data-cachee={ready} />
      <canvas ref={canvas} aria-hidden="true" className="orbite-toile" data-prete={ready} onClick={onCanvasClick} />
      <div className="orbite-texte">
        <h1>{words.title}</h1>
        <p>{t.hero.intro}</p>
        <div className="orbite-actions">
          <Link href="/projets" className="orbite-lien">
            <Glass className="flex min-h-13 items-center justify-center px-6 font-bold" radius={26} bezel={18} strength={56} blur={1.5}>{t.hero.see}</Glass>
          </Link>
          <Link href="/contact" className="orbite-lien">
            <Glass className="flex min-h-13 items-center justify-center px-6 font-bold" radius={26} bezel={18} strength={56} blur={1.5}>{words.work}</Glass>
          </Link>
        </div>
      </div>
      <nav aria-label={words.list} className="orbite-menu">
        <Glass className="flex justify-between gap-1 p-1.5" radius={30} bezel={22} strength={60} blur={2.5}>
          {projects.map(({ pictogram, title }) => (
            <Link
              key={pictogram}
              href={pageOf(pictogram)}
              onPointerEnter={() => scene.current?.highlight(pictogram)}
              onPointerLeave={() => scene.current?.highlight(null)}
              onFocus={() => scene.current?.highlight(pictogram)}
              onBlur={() => scene.current?.highlight(null)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-5 shrink-0">
                <path d={icons[pictogram]} />
              </svg>
              <span>{title}</span>
            </Link>
          ))}
        </Glass>
      </nav>
    </section>
  );
}
