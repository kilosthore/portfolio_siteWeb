"use client";

import { motion, useInView } from "framer-motion";
import { Fragment, useRef } from "react";
import { Code2, Palette, Zap, Globe } from "lucide-react";
import { fadeUp, stagger, slideLeft } from "@/lib/motion";
import { stats } from "@/lib/projects";

const traits = [
  { icon: Code2, title: "Développement", desc: "Des applications web avec React, Node.js et Express." },
  { icon: Palette, title: "Interface", desc: "Des écrans simples, pensés pour l'ordinateur et le téléphone." },
  { icon: Zap, title: "Python et IA", desc: "Des outils qui analysent des données ou des vidéos." },
  { icon: Globe, title: "Fullstack", desc: "De la base de données jusqu'à l'écran." },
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
                Je construis mes{" "}
                <span className="gradient-text-light">propres outils</span>
              </h2>
            </motion.div>

            <motion.div variants={fadeUp} custom={0.1} className="flex flex-col gap-4 text-muted-foreground leading-relaxed">
              <p>
                J&apos;étudie la programmation à La Cité, à Ottawa. J&apos;aime comprendre
                comment les choses fonctionnent, puis construire mes propres outils.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} custom={0.2} className="flex items-center gap-6">
              {stats.map(({ value, label }, i) => (
                <Fragment key={label}>
                  {i > 0 && <div className="w-px h-10 bg-border" />}
                  <div className="flex flex-col gap-0.5">
                    <span className="text-3xl font-bold gradient-text-light">{value}</span>
                    <span className="text-xs text-muted-foreground">{label}</span>
                  </div>
                </Fragment>
              ))}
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
