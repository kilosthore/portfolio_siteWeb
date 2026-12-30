"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Lens = { url: string; w: number; h: number };

/**
 * Dessine la carte de déformation d'une plaque de verre : neutre au centre,
 * de plus en plus forte vers le bord. Rouge = décalage en x, vert = en y.
 */
function drawLens(w: number, h: number, radius: number, bezel: number): Lens | null {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const image = ctx.createImageData(w, h);
  const r = Math.min(radius, w / 2, h / 2);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5 - w / 2;
      const py = y + 0.5 - h / 2;
      const qx = Math.abs(px) - (w / 2 - r);
      const qy = Math.abs(py) - (h / 2 - r);
      const outside = Math.hypot(Math.max(qx, 0), Math.max(qy, 0));
      const edge = r - outside - Math.min(Math.max(qx, qy), 0);
      let nx = 0;
      let ny = 0;
      if (qx > 0 && qy > 0) {
        nx = (qx / (outside || 1)) * Math.sign(px);
        ny = (qy / (outside || 1)) * Math.sign(py);
      } else if (qx > qy) nx = Math.sign(px);
      else ny = Math.sign(py);
      const t = Math.min(1, Math.max(0, 1 - edge / bezel));
      const force = 1 - Math.sqrt(1 - t * t);
      const i = (y * w + x) * 4;
      image.data[i] = 128 - nx * force * 127;
      image.data[i + 1] = 128 - ny * force * 127;
      image.data[i + 2] = 128;
      image.data[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  return { url: canvas.toDataURL(), w, h };
}

/** Seul Chromium applique un filtre SVG à l'arrière-plan. Ailleurs : flou CSS. */
const canRefract = () => "userAgentData" in navigator;

type GlassProps = {
  children?: ReactNode;
  className?: string;
  radius?: number;
  /** Largeur du bord qui déforme, en pixels. */
  bezel?: number;
  strength?: number;
  blur?: number;
};

export function Glass({ children, className, radius = 28, bezel = 28, strength = 70, blur = 2 }: GlassProps) {
  const ref = useRef<HTMLDivElement>(null);
  const id = `verre-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const [lens, setLens] = useState<Lens | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !canRefract()) return;
    let frame = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const w = Math.round(el.offsetWidth);
        const h = Math.round(el.offsetHeight);
        if (w && h) setLens((old) => (old?.w === w && old.h === h ? old : drawLens(w, h, radius, bezel)));
      });
    });
    observer.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [radius, bezel]);

  const style: CSSProperties = { borderRadius: radius };
  if (lens) style.backdropFilter = `url(#${id}) saturate(1.35)`;

  return (
    <div ref={ref} className={cn("verre", className)} style={style}>
      {lens && (
        <svg aria-hidden="true" width="0" height="0" className="absolute">
          <filter id={id} filterUnits="userSpaceOnUse" x="0" y="0" width={lens.w} height={lens.h} colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation={blur} result="flou" />
            <feImage href={lens.url} x="0" y="0" width={lens.w} height={lens.h} result="carte" />
            <feDisplacementMap in="flou" in2="carte" scale={strength} xChannelSelector="R" yChannelSelector="G" result="verre" />
            <feGaussianBlur in="verre" stdDeviation="0.7" />
          </filter>
        </svg>
      )}
      {children}
    </div>
  );
}
