"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { fadeUp, stagger } from "@/lib/motion";

const categories = {
  "Développement": {
    color: "oklch(0.68 0.22 275)",
    skills: [
      { name: "React / Next.js", level: 92 },
      { name: "TypeScript", level: 88 },
      { name: "Node.js", level: 82 },
      { name: "Python", level: 75 },
      { name: "MongoDB / PostgreSQL", level: 80 },
      { name: "Docker / CI/CD", level: 70 },
    ],
    tags: ["React", "Next.js", "TypeScript", "Node.js", "Python", "GraphQL", "REST API", "PostgreSQL", "MongoDB", "Redis", "Docker", "Git"],
  },
  "Design": {
    color: "oklch(0.68 0.2 310)",
    skills: [
      { name: "Figma", level: 90 },
      { name: "Design System", level: 85 },
      { name: "Prototypage", level: 88 },
      { name: "Recherche UX", level: 78 },
      { name: "Motion Design", level: 72 },
      { name: "Accessibilité", level: 80 },
    ],
    tags: ["Figma", "Framer", "Adobe XD", "Tailwind CSS", "shadcn/ui", "Storybook", "Webflow", "Illustrator"],
  },
  "Outils": {
    color: "oklch(0.70 0.18 245)",
    skills: [
      { name: "Git / GitHub", level: 90 },
      { name: "VS Code", level: 95 },
      { name: "Vercel / Netlify", level: 85 },
      { name: "Linux / Terminal", level: 78 },
      { name: "Jira / Notion", level: 82 },
      { name: "Postman / Insomnia", level: 80 },
    ],
    tags: ["Git", "GitHub Actions", "Vercel", "Netlify", "Linux", "Notion", "Jira", "Postman", "Jest", "Vitest"],
  },
};

function SkillBar({ name, level, color, delay }: { name: string; level: number; color: string; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="flex flex-col gap-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium">{name}</span>
        <span className="text-xs text-muted-foreground font-mono">{level}%</span>
      </div>
      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}aa, ${color})` }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay }}
        />
      </div>
    </div>
  );
}

export function Skills() {
  const [active, setActive] = useState<keyof typeof categories>("Développement");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const current = categories[active];

  return (
    <section id="skills" ref={ref} className="py-32 px-6 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex flex-col gap-12"
        >
          {/* Header */}
          <motion.div variants={fadeUp} className="flex flex-col gap-3 text-center">
            <span className="text-sm font-mono text-primary tracking-widest uppercase">Compétences</span>
            <h2 className="text-4xl md:text-5xl font-bold">
              Ma <span className="gradient-text-light">boîte à outils</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Un écosystème de technologies soigneusement choisi pour créer des produits de qualité.
            </p>
          </motion.div>

          {/* Tabs */}
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-2 flex-wrap">
            {Object.keys(categories).map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat as keyof typeof categories)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  active === cat
                    ? "bg-primary text-primary-foreground glow-sm"
                    : "border border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Content */}
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="grid lg:grid-cols-2 gap-12"
          >
            {/* Bars */}
            <div className="flex flex-col gap-5">
              {current.skills.map((skill, i) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  color={current.color}
                  delay={i * 0.08}
                />
              ))}
            </div>

            {/* Tags */}
            <div className="flex flex-col gap-4 justify-center">
              <p className="text-sm text-muted-foreground">Technologies maîtrisées</p>
              <div className="flex flex-wrap gap-2">
                {current.tags.map((tag, i) => (
                  <motion.div
                    key={tag}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05, duration: 0.3 }}
                  >
                    <Badge
                      variant="secondary"
                      className="px-3 py-1 text-xs font-mono hover:bg-primary/10 hover:text-primary hover:border-primary/30 border border-transparent transition-all duration-200 cursor-default"
                    >
                      {tag}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
