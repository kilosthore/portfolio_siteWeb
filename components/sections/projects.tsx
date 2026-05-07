"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Code2, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { fadeUp, stagger } from "@/lib/motion";

const projects = [
  {
    id: 1,
    title: "CitéCovoit",
    description: "Plateforme de covoiturage urbain avec matching intelligent, gestion des trajets en temps réel et système de réputation intégré.",
    longDesc: "Application fullstack avec Express.js, MongoDB, authentification JWT, et interface EJS responsive. Système de matching algorithme basé sur les préférences utilisateur.",
    tags: ["Node.js", "Express", "MongoDB", "EJS", "JWT"],
    category: "Fullstack",
    color: "from-violet-500/20 to-purple-500/10",
    accent: "oklch(0.68 0.22 275)",
    live: "#",
    github: "#",
    featured: true,
  },
  {
    id: 2,
    title: "Design System Pro",
    description: "Système de design complet avec composants réutilisables, tokens de design et documentation Storybook.",
    longDesc: "Bibliothèque de composants React avec Tailwind CSS, variantes CVA, thème dark/light, et documentation complète.",
    tags: ["React", "Tailwind", "Storybook", "TypeScript", "Figma"],
    category: "Design",
    color: "from-pink-500/20 to-rose-500/10",
    accent: "oklch(0.68 0.2 0)",
    live: "#",
    github: "#",
    featured: true,
  },
  {
    id: 3,
    title: "Analytics Dashboard",
    description: "Dashboard d'analytics en temps réel avec visualisations avancées, filtres dynamiques et export de données.",
    longDesc: "Interface de visualisation de données avec graphiques interactifs, filtres temps réel et export CSV/PDF.",
    tags: ["Next.js", "TypeScript", "Recharts", "shadcn/ui"],
    category: "Frontend",
    color: "from-cyan-500/20 to-blue-500/10",
    accent: "oklch(0.70 0.18 220)",
    live: "#",
    github: "#",
    featured: false,
  },
  {
    id: 4,
    title: "AI Chat Interface",
    description: "Interface conversationnelle avec streaming de réponses, historique et support markdown enrichi.",
    longDesc: "Intégration Claude API avec streaming SSE, rendu markdown, code highlighting et historique persistant.",
    tags: ["Next.js", "Claude API", "Framer Motion", "Prisma"],
    category: "Fullstack",
    color: "from-emerald-500/20 to-teal-500/10",
    accent: "oklch(0.70 0.18 160)",
    live: "#",
    github: "#",
    featured: false,
  },
  {
    id: 5,
    title: "E-commerce UI",
    description: "Interface e-commerce haut de gamme avec animations fluides, panier optimiste et checkout simplifié.",
    longDesc: "Frontend e-commerce avec animations Framer Motion, gestion d'état Zustand et intégration Stripe.",
    tags: ["React", "Framer Motion", "Stripe", "Zustand"],
    category: "Frontend",
    color: "from-amber-500/20 to-orange-500/10",
    accent: "oklch(0.72 0.2 70)",
    live: "#",
    github: "#",
    featured: false,
  },
  {
    id: 6,
    title: "Portfolio UX Study",
    description: "Étude de cas UX complète d'une app mobile de gestion financière personnelle.",
    longDesc: "Research, wireframes, prototypes haute fidélité, tests utilisateurs et itérations design pour une fintech.",
    tags: ["Figma", "UX Research", "Prototyping", "User Testing"],
    category: "Design",
    color: "from-indigo-500/20 to-violet-500/10",
    accent: "oklch(0.68 0.22 265)",
    live: "#",
    github: "#",
    featured: false,
  },
];

const filters = ["Tous", "Fullstack", "Frontend", "Design"];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      variants={fadeUp}
      custom={index * 0.1}
      className={`group relative rounded-2xl border border-border bg-card overflow-hidden transition-all duration-500 ${
        project.featured ? "lg:col-span-1" : ""
      }`}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
    >
      {/* Top gradient */}
      <div className={`h-40 bg-gradient-to-br ${project.color} relative overflow-hidden`}>
        <div className="absolute inset-0 flex items-center justify-center opacity-20">
          <div className="w-32 h-32 rounded-full border-2 border-white/30" />
          <div className="absolute w-20 h-20 rounded-full border border-white/20" />
        </div>
        <div className="absolute top-4 left-4">
          <Badge variant="secondary" className="text-xs font-mono border border-white/10 bg-white/10 text-white backdrop-blur-sm">
            {project.category}
          </Badge>
        </div>
        {/* Hover overlay */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center gap-3"
          initial={{ opacity: 0 }}
          animate={hovered ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.a
            href={project.live}
            className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ExternalLink className="h-4 w-4" />
          </motion.a>
          <motion.a
            href={project.github}
            className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Code2 className="h-4 w-4" />
          </motion.a>
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col gap-3">
        <h3 className="font-semibold text-lg group-hover:text-primary transition-colors duration-300">
          {project.title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.tags.slice(0, 4).map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs px-2 py-0.5 font-mono">
              {tag}
            </Badge>
          ))}
          {project.tags.length > 4 && (
            <Badge variant="secondary" className="text-xs px-2 py-0.5 font-mono text-muted-foreground">
              +{project.tags.length - 4}
            </Badge>
          )}
        </div>
        <motion.div
          className="flex items-center gap-1 text-xs text-primary mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          animate={hovered ? { x: 4 } : { x: 0 }}
          transition={{ duration: 0.2 }}
        >
          <span>Voir le projet</span>
          <ArrowRight className="h-3 w-3" />
        </motion.div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState("Tous");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const filtered = activeFilter === "Tous"
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" ref={ref} className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex flex-col gap-12"
        >
          {/* Header */}
          <motion.div variants={fadeUp} className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-3">
              <span className="text-sm font-mono text-primary tracking-widest uppercase">Projets</span>
              <h2 className="text-4xl md:text-5xl font-bold">
                Ce que j&apos;ai <span className="gradient-text-light">construit</span>
              </h2>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-4 py-1.5 rounded-full text-sm transition-all duration-300 ${
                    activeFilter === f
                      ? "bg-primary text-primary-foreground"
                      : "border border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Grid */}
          <motion.div
            key={activeFilter}
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div variants={fadeUp} className="text-center">
            <motion.a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
              whileHover={{ x: 4 }}
            >
              <Code2 className="h-4 w-4" />
              Voir plus sur GitHub
              <ArrowRight className="h-3.5 w-3.5" />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
