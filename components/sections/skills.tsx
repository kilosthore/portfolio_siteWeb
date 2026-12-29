"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { fadeUp, stagger } from "@/lib/motion";

/** Uniquement ce qui sert vraiment dans les projets présentés plus bas. */
const categories = {
  "Développement": {
    skills: [
      { name: "React / Next.js", use: "TorcolBank, GoldBrainIQ, ce site" },
      { name: "Node.js / Express", use: "TorcolBank, CitéCovoit" },
      { name: "Python / FastAPI", use: "GoldBrainIQ, ChokiCutter" },
    ],
    tags: ["JavaScript", "TypeScript", "Python", "SQL", "HTML", "CSS", "React", "Next.js", "Node.js", "Express", "FastAPI", "Tailwind CSS", "EJS"],
  },
  "Données et IA": {
    skills: [
      { name: "PostgreSQL", use: "TorcolBank, GoldBrainIQ" },
      { name: "MongoDB", use: "CitéCovoit" },
      { name: "scikit-learn", use: "GoldBrainIQ" },
      { name: "faster-whisper", use: "ChokiCutter" },
    ],
    tags: ["PostgreSQL", "Supabase", "MongoDB", "scikit-learn", "faster-whisper"],
  },
  "Outils": {
    skills: [
      { name: "Git / GitHub", use: "tous mes projets" },
      { name: "Vercel", use: "TorcolBank, ce site" },
      { name: "Jest", use: "tests de TorcolBank" },
      { name: "FFmpeg / Remotion", use: "ChokiCutter" },
    ],
    tags: ["Git", "GitHub", "Vercel", "Jest", "FFmpeg", "Remotion", "Claude"],
  },
};

function SkillRow({ name, use }: { name: string; use: string }) {
  return (
    <div className="flex flex-col gap-1 border-b border-border pb-4 last:border-0">
      <span className="text-sm font-medium">{name}</span>
      <span className="text-xs text-muted-foreground">Utilisé dans : {use}</span>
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
              Les technologies que j&apos;utilise dans mes projets.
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
            <div className="flex flex-col gap-4">
              {current.skills.map((skill) => (
                <SkillRow key={skill.name} name={skill.name} use={skill.use} />
              ))}
            </div>

            {/* Tags */}
            <div className="flex flex-col gap-4 justify-center">
              <p className="text-sm text-muted-foreground">Technologies utilisées</p>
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
