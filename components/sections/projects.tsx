"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Code2, ArrowRight, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { fadeUp, stagger } from "@/lib/motion";
import { projects, GITHUB_URL, type Project } from "@/lib/projects";

const filters = ["Tous", ...new Set(projects.map((p) => p.category))];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      variants={fadeUp}
      custom={index * 0.1}
      className="group relative rounded-2xl border border-border bg-card overflow-hidden transition-all duration-500"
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
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col gap-3">
        <h3 className="font-semibold text-lg group-hover:text-primary transition-colors duration-300">
          {project.title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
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
        <div className="flex flex-wrap items-center gap-4 pt-1 text-xs">
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-primary hover:underline">
              <ExternalLink className="h-3.5 w-3.5" />
              Voir le site
            </a>
          )}
          {project.github ? (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-primary hover:underline">
              <Code2 className="h-3.5 w-3.5" />
              Voir le code
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
              <Lock className="h-3.5 w-3.5" />
              Dépôt privé
            </span>
          )}
          <span className="text-muted-foreground">{project.credit}</span>
        </div>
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
            className="grid md:grid-cols-2 gap-6"
          >
            {filtered.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div variants={fadeUp} className="text-center">
            <motion.a
              href={GITHUB_URL}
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
