"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Palette, Zap, Globe } from "lucide-react";
import { fadeUp, stagger, slideLeft } from "@/lib/motion";

const traits = [
  { icon: Code2, title: "Développement", desc: "Architecture propre, code maintenable, performances optimisées." },
  { icon: Palette, title: "Design", desc: "Interfaces intuitives, systèmes de design cohérents et accessibles." },
  { icon: Zap, title: "Performance", desc: "Chaque milliseconde compte — optimisation Core Web Vitals." },
  { icon: Globe, title: "Fullstack", desc: "Du frontend soigné au backend robuste, end-to-end." },
];

export function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left — Text */}
          <div className="flex flex-col gap-8">
            <motion.div variants={fadeUp} custom={0} className="flex flex-col gap-3">
              <span className="text-sm font-mono text-primary tracking-widest uppercase">À propos</span>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                Je crée des{" "}
                <span className="gradient-text-light">expériences</span>
                <br />
                qui ont du sens
              </h2>
            </motion.div>

            <motion.div variants={fadeUp} custom={0.1} className="flex flex-col gap-4 text-muted-foreground leading-relaxed">
              <p>
                Passionné par l&apos;intersection du code et du design, je m&apos;efforce de créer
                des produits digitaux qui ne se contentent pas de fonctionner — ils inspirent.
              </p>
              <p>
                Avec une solide expérience en développement fullstack et un œil aiguisé pour le
                design UX/UI, j&apos;accompagne des startups et entreprises dans la création de
                produits mémorables.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} custom={0.2} className="flex items-center gap-6">
              <div className="flex flex-col gap-0.5">
                <span className="text-3xl font-bold gradient-text-light">3+</span>
                <span className="text-xs text-muted-foreground">Années d&apos;expérience</span>
              </div>
              <div className="w-px h-10 bg-border" />
              <div className="flex flex-col gap-0.5">
                <span className="text-3xl font-bold gradient-text-light">20+</span>
                <span className="text-xs text-muted-foreground">Projets livrés</span>
              </div>
              <div className="w-px h-10 bg-border" />
              <div className="flex flex-col gap-0.5">
                <span className="text-3xl font-bold gradient-text-light">100%</span>
                <span className="text-xs text-muted-foreground">Satisfaction client</span>
              </div>
            </motion.div>
          </div>

          {/* Right — Trait cards */}
          <motion.div variants={stagger} className="grid grid-cols-2 gap-4">
            {traits.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                variants={fadeUp}
                custom={i * 0.1}
                className="group p-5 rounded-2xl border border-border bg-card hover:border-primary/30 hover:bg-accent/30 transition-all duration-300 cursor-default"
                whileHover={{ y: -4 }}
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-sm mb-1.5">{title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
