"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, Mail, MapPin, Clock, CheckCircle2 } from "lucide-react";
import { fadeUp, stagger } from "@/lib/motion";

export function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    setLoading(false);
    setSent(true);
  };

  return (
    <section id="contact" ref={ref} className="py-32 px-6 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid lg:grid-cols-2 gap-16"
        >
          {/* Left */}
          <div className="flex flex-col gap-8">
            <motion.div variants={fadeUp} className="flex flex-col gap-3">
              <span className="text-sm font-mono text-primary tracking-widest uppercase">Contact</span>
              <h2 className="text-4xl md:text-5xl font-bold">
                Travaillons<br />
                <span className="gradient-text-light">ensemble</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Un projet en tête ? Une question ? Je suis toujours ouvert à de nouvelles
                collaborations et opportunités passionnantes.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} custom={0.1} className="flex flex-col gap-4">
              {[
                { icon: Mail, label: "Email", value: "josuekilongozi4@gmail.com" },
                { icon: MapPin, label: "Localisation", value: "Disponible à distance" },
                { icon: Clock, label: "Disponibilité", value: "Réponse sous 24h" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{label}</p>
                    <p className="text-sm font-medium">{value}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Form */}
          <motion.div variants={fadeUp} custom={0.2}>
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="h-full flex flex-col items-center justify-center gap-4 rounded-2xl border border-border bg-card p-10 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                >
                  <CheckCircle2 className="h-12 w-12 text-primary" />
                </motion.div>
                <h3 className="text-xl font-semibold">Message envoyé !</h3>
                <p className="text-sm text-muted-foreground">
                  Merci pour votre message. Je vous réponds sous 24h.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-2 text-xs text-primary hover:underline"
                >
                  Envoyer un autre message
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-border bg-card p-8 flex flex-col gap-5"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-muted-foreground">Prénom</label>
                    <input
                      type="text"
                      required
                      placeholder="Jean"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/10 transition-all duration-200"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-muted-foreground">Nom</label>
                    <input
                      type="text"
                      required
                      placeholder="Dupont"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/10 transition-all duration-200"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-muted-foreground">Email</label>
                  <input
                    type="email"
                    required
                    placeholder="jean@exemple.com"
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/10 transition-all duration-200"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-muted-foreground">Sujet</label>
                  <input
                    type="text"
                    required
                    placeholder="Proposition de projet, collaboration..."
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/10 transition-all duration-200"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-muted-foreground">Message</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Décrivez votre projet ou votre demande..."
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/10 transition-all duration-200 resize-none"
                  />
                </div>
                <motion.button
                  type="submit"
                  disabled={loading}
                  className="flex items-center justify-center gap-2 w-full px-6 py-3.5 rounded-xl bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 disabled:opacity-60 transition-all duration-200 glow-sm"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {loading ? (
                    <motion.div
                      className="w-4 h-4 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground"
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                    />
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Envoyer le message
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
