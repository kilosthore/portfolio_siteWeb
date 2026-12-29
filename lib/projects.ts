export const GITHUB_URL = "https://github.com/kilosthore";

export type ProjectCategory = "Fullstack" | "IA & Python";

export type Project = {
  title: string;
  description: string;
  tags: string[];
  category: ProjectCategory;
  color: string;
  /** Site en ligne, s'il existe. */
  live?: string;
  /** Dépôt public. Absent = dépôt privé. */
  github?: string;
  /** Qui a fait le projet, d'après l'historique Git. */
  credit: string;
  /** Version anglaise des textes. */
  en: { description: string; credit: string };
};

export const projects: Project[] = [
  {
    title: "TorcolBank",
    description:
      "Une banque en ligne de démonstration, avec de l'argent fictif. On y envoie des virements Interac, on programme ses paiements et on suit ses objectifs d'épargne.",
    tags: ["React", "Express", "PostgreSQL", "Supabase", "Vercel"],
    category: "Fullstack",
    color: "from-violet-500/20 to-purple-500/10",
    live: "https://banque-app-five.vercel.app",
    github: `${GITHUB_URL}/Gestion-de-Banque-`,
    credit: "Projet solo, avec l'aide de l'IA",
    en: {
      description:
        "An online demo bank that uses fictional money. You can send Interac transfers, schedule payments and track savings goals.",
      credit: "Solo project, with help from AI",
    },
  },
  {
    title: "GoldBrainIQ",
    description:
      "Estime les chances de chaque équipe au basketball (NBA) et au soccer, puis compare ses prédictions aux résultats. Projet en cours.",
    tags: ["Python", "scikit-learn", "FastAPI", "Next.js", "PostgreSQL"],
    category: "IA & Python",
    color: "from-amber-500/20 to-orange-500/10",
    credit: "Projet solo, avec l'aide de l'IA",
    en: {
      description:
        "Estimates each team's chances in basketball (NBA) and soccer, then compares its predictions with the results. Work in progress.",
      credit: "Solo project, with help from AI",
    },
  },
  {
    title: "ChokiCutter",
    description:
      "Repère les meilleurs moments d'un stream Twitch, les monte en format vertical et ajoute les sous-titres. Tout se passe sur l'ordinateur, sans service payant.",
    tags: ["Python", "faster-whisper", "FFmpeg", "Remotion"],
    category: "IA & Python",
    color: "from-emerald-500/20 to-teal-500/10",
    credit: "Projet solo, avec l'aide de l'IA",
    en: {
      description:
        "Finds the best moments of a Twitch stream, edits them into vertical clips and adds subtitles. Everything runs on the computer, with no paid service.",
      credit: "Solo project, with help from AI",
    },
  },
  {
    title: "CitéCovoit",
    description:
      "Une plateforme de covoiturage pour publier un trajet et réserver une place. J'y ai développé les signalements et les rapports d'administration.",
    tags: ["Node.js", "Express", "MongoDB", "EJS"],
    category: "Fullstack",
    color: "from-pink-500/20 to-rose-500/10",
    github: `${GITHUB_URL}/PI-Covoiturage`,
    credit: "Projet d'équipe",
    en: {
      description:
        "A carpooling platform where you can post a ride and book a seat. I built the reports feature and the admin reporting pages.",
      credit: "Team project",
    },
  },
];

/** Chiffres calculés à partir de la liste : ils restent exacts quand elle change. */
export const stats = [
  { value: String(projects.length), label: "Projets" },
  { value: String(new Set(projects.flatMap((p) => p.tags)).size), label: "Technologies utilisées" },
];
