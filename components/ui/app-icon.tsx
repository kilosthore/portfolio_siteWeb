import type { Logo } from "@/lib/icons";
import { cn } from "@/lib/utils";

/** Un vrai logo sur une tuile blanche, comme une icône d'application. */
export function AppIcon({ logo, className }: { logo: Logo; className?: string }) {
  return (
    <span className={cn("app-icone", className)}>
      <svg viewBox="0 0 24 24" aria-hidden="true" fill={`#${logo.hex}`}><path d={logo.path} /></svg>
    </span>
  );
}
