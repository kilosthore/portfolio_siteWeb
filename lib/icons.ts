import { siEjs, siExpress, siFastapi, siFfmpeg, siGithub, siGmail, siJest, siMongodb, siNextdotjs, siNodedotjs, siPostgresql, siPython, siReact, siScikitlearn, siSupabase, siTailwindcss, siThreedotjs, siVercel } from "simple-icons";

export type Logo = { title: string; path: string; hex: string };

/** Vrais logos (Simple Icons). Un outil absent ici s'affiche avec son nom seul. */
const logos: Record<string, Logo> = {
  React: siReact,
  "Next.js": siNextdotjs,
  "Tailwind CSS": siTailwindcss,
  "Three.js": siThreedotjs,
  "Node.js": siNodedotjs,
  Express: siExpress,
  Python: siPython,
  FastAPI: siFastapi,
  "scikit-learn": siScikitlearn,
  PostgreSQL: siPostgresql,
  Supabase: siSupabase,
  Vercel: siVercel,
  MongoDB: siMongodb,
  EJS: siEjs,
  FFmpeg: siFfmpeg,
  Jest: siJest,
};

export const gmail: Logo = siGmail;
export const github: Logo = siGithub;

/** « Node.js, Express » donne deux logos. */
export const logosFor = (names: string) => names.split(", ").flatMap((name) => logos[name] ?? []);
