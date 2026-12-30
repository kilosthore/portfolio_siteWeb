"use client";

import { useEffect, useRef, useState } from "react";
import type { Stage as Engine, World } from "./engine";

/** Chaque page ne télécharge que sa propre scène. */
const scenes = {
  balloons: () => import("./scenes/balloons"),
  bank: () => import("./scenes/bank"),
  ball: () => import("./scenes/ball"),
  clip: () => import("./scenes/clip"),
  car: () => import("./scenes/car"),
  tools: () => import("./scenes/tools"),
  plane: () => import("./scenes/plane"),
} satisfies Record<string, () => Promise<{ build: () => World }>>;

export type SceneName = keyof typeof scenes;

type Props = { scene: SceneName; highlight?: string | null; onPick?: (key: string) => void };

export function Stage({ scene, highlight = null, onPick }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const engine = useRef<Engine>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const start = async () => {
      const [{ createStage }, { build }] = await Promise.all([import("./engine"), scenes[scene]()]);
      if (cancelled || !host.current) return;
      const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const created = await createStage(host.current, build, calm, () => !cancelled && setReady(true));
      if (cancelled) created.dispose();
      else engine.current = created;
    };
    // Sans WebGL, le décor dessiné et les textes suffisent.
    start().catch((error) => console.warn("Scène 3D indisponible :", error));
    return () => {
      cancelled = true;
      engine.current?.dispose();
      engine.current = null;
    };
  }, [scene]);

  useEffect(() => engine.current?.highlight(highlight), [highlight, ready]);

  return (
    <div
      ref={host}
      aria-hidden="true"
      className="monde-scene"
      data-prete={ready}
      onClick={(event) => {
        const key = engine.current?.pick(event.clientX, event.clientY);
        if (key) onPick?.(key);
      }}
    />
  );
}
