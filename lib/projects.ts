export type PictogramName = "bank" | "ball" | "clip" | "car";

export const EMAIL = "josuekilongozi4@gmail.com";
/** Date de la dernière révision du contenu, à changer avec les textes. */
export const UPDATED = "2026-12-30";
export const GITHUB_URL = "https://github.com/kilosthore";

export type Project = {
  /** Adresse de la page : /projets/<slug>. */
  slug: string;
  title: string;
  description: string;
  tags: string[];
  pictogram: PictogramName;
  year: number;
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
    slug: "torcolbank",
    title: "TorcolBank",
    description:
      "Une banque en ligne de démonstration, avec de l'argent fictif. On y envoie des virements Interac, on programme ses paiements et on suit ses objectifs d'épargne.",
    tags: ["React", "Express", "PostgreSQL", "Supabase", "Vercel"],
    pictogram: "bank",
    year: 2026,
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
    slug: "goldbrainiq",
    title: "GoldBrainIQ",
    description:
      "Estime les chances de chaque équipe au basketball (NBA) et au soccer, puis compare ses prédictions aux résultats. Projet en cours.",
    tags: ["Python", "scikit-learn", "FastAPI", "Next.js", "PostgreSQL"],
    pictogram: "ball",
    year: 2026,
    credit: "Projet solo, avec l'aide de l'IA",
    en: {
      description:
        "Estimates each team's chances in basketball (NBA) and soccer, then compares its predictions with the results. Work in progress.",
      credit: "Solo project, with help from AI",
    },
  },
  {
    slug: "chokicutter",
    title: "ChokiCutter",
    description:
      "Repère les meilleurs moments d'un stream Twitch, les monte en format vertical et ajoute les sous-titres. Tout se passe sur l'ordinateur, sans service payant.",
    tags: ["Python", "faster-whisper", "FFmpeg", "Remotion"],
    pictogram: "clip",
    year: 2026,
    credit: "Projet solo, avec l'aide de l'IA",
    en: {
      description:
        "Finds the best moments of a Twitch stream, edits them into vertical clips and adds subtitles. Everything runs on the computer, with no paid service.",
      credit: "Solo project, with help from AI",
    },
  },
  {
    slug: "citecovoit",
    title: "CitéCovoit",
    description:
      "Une plateforme de covoiturage pour publier un trajet et réserver une place. J'y ai développé les signalements et les rapports d'administration.",
    tags: ["Node.js", "Express", "MongoDB", "EJS"],
    pictogram: "car",
    year: 2026,
    github: `${GITHUB_URL}/PI-Covoiturage`,
    credit: "Projet d'équipe",
    en: {
      description:
        "A carpooling platform where you can post a ride and book a seat. I built the reports feature and the admin reporting pages.",
      credit: "Team project",
    },
  },
];

export const THIS_SITE = "ce site";

/** Uniquement ce qui sert vraiment dans les projets ci-dessus. */
export const skills = [
  { name: "React", usedIn: ["TorcolBank", "GoldBrainIQ", THIS_SITE] },
  { name: "Next.js", usedIn: ["GoldBrainIQ", THIS_SITE] },
  { name: "Three.js", usedIn: [THIS_SITE] },
  { name: "Tailwind CSS", usedIn: ["TorcolBank", THIS_SITE] },
  { name: "Node.js, Express", usedIn: ["TorcolBank", "CitéCovoit"] },
  { name: "Python, FastAPI", usedIn: ["GoldBrainIQ", "ChokiCutter"] },
  { name: "scikit-learn", usedIn: ["GoldBrainIQ"] },
  { name: "PostgreSQL", usedIn: ["TorcolBank", "GoldBrainIQ"] },
  { name: "MongoDB", usedIn: ["CitéCovoit"] },
  { name: "FFmpeg, faster-whisper", usedIn: ["ChokiCutter"] },
  { name: "Jest", usedIn: ["TorcolBank"] },
];
