"use client";

import { useEffect, useRef, ViewTransition, type CSSProperties, type ReactNode } from "react";
import { Footer } from "@/components/layout/footer";
import { Decor, type DecorName } from "./decor";
import { Stage, type SceneName } from "./stage";

type Props = {
  decor: DecorName;
  scene: SceneName;
  title: string;
  highlight?: string | null;
  onPick?: (key: string) => void;
  /** Contenu posé sur le décor. */
  children: ReactNode;
  /** Suite de la page, sous le décor. */
  after?: ReactNode;
};

/** Le modèle commun : un décor dessiné, un mot géant, un objet 3D devant, puis le contenu. */
export function Monde({ decor, scene, title, highlight, onPick, children, after }: Props) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (event: PointerEvent) => {
      root.current?.style.setProperty("--px", String(1 - (event.clientX / innerWidth) * 2));
      root.current?.style.setProperty("--py", String(1 - (event.clientY / innerHeight) * 2));
    };
    addEventListener("pointermove", move);
    return () => removeEventListener("pointermove", move);
  }, []);

  return (
    <ViewTransition enter="page" exit="page" default="none">
      <div className="monde" data-decor={decor}>
        <main id="contenu" tabIndex={-1} className="isolate outline-none">
          <section ref={root} className="monde-vue">
            <Decor name={decor} />
            <h1 className="monde-mot" style={{ "--n": Math.max(title.length, 8) } as CSSProperties} aria-label={title}>
              {Array.from(title, (letter, i) => (
                <span key={i} aria-hidden="true" style={{ "--i": i } as CSSProperties}>{letter === " " ? "\u00a0" : letter}</span>
              ))}
            </h1>
            <Stage scene={scene} highlight={highlight} onPick={onPick} />
            <div className="monde-contenu">{children}</div>
          </section>
          {after}
        </main>
        <Footer />
      </div>
    </ViewTransition>
  );
}
