"use client";

import { motion } from "framer-motion";
import { Code2, Mail } from "lucide-react";
import { GITHUB_URL } from "@/lib/projects";

const socials = [
  { icon: Code2, href: GITHUB_URL, label: "GitHub" },
  { icon: Mail, href: "mailto:josuekilongozi4@gmail.com", label: "Email" },
];

export function Footer() {
  return (
    <footer className="border-t border-border/50 py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-1">
          <span className="font-mono text-sm font-semibold gradient-text-light">&lt;JK /&gt;</span>
          <p className="text-xs text-muted-foreground">Développeur fullstack</p>
        </div>

        <div className="flex items-center gap-4">
          {socials.map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-200"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon className="h-4 w-4" />
            </motion.a>
          ))}
        </div>

        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} — Josué K.
        </p>
      </div>
    </footer>
  );
}
