"use client";

import { useSyncExternalStore } from "react";

export type Lang = "fr" | "en";

const KEY = "lang";
const EVENT = "langchange";
/** Sert si le navigateur bloque le stockage local. */
let memory: Lang | null = null;

function read(): Lang {
  if (memory) return memory;
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "fr" || saved === "en") return saved;
  } catch {}
  return navigator.language.toLowerCase().startsWith("fr") ? "fr" : "en";
}

function subscribe(notify: () => void) {
  window.addEventListener(EVENT, notify);
  return () => window.removeEventListener(EVENT, notify);
}

export function setLang(lang: Lang) {
  memory = lang;
  try {
    localStorage.setItem(KEY, lang);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

/** Langue choisie, sinon celle du navigateur. Le serveur répond en français. */
export function useLang(): Lang {
  return useSyncExternalStore(subscribe, read, () => "fr" as const);
}

const fr = {
  skip: "Aller au contenu",
  nav: { label: "Navigation principale", projects: "Projets", about: "Parcours", contact: "Contact", open: "Ouvrir le menu", close: "Fermer le menu", home: "Josué K., accueil" },
  theme: "Changer entre le mode clair et le mode sombre",
  language: "Langue",
  hero: {
    intro: "Développeur fullstack et étudiant en programmation à La Cité, à Ottawa.",
    see: "Voir mes projets",
    projects: "projets",
    write: "Écrivez-moi",
  },
  projects: { title: "Mes projets", site: "Voir le site", code: "Voir le code", private: "Dépôt privé", more: "Tous mes dépôts publics sur GitHub", newTab: "nouvel onglet" },
  about: {
    title: "Je construis mes propres outils",
    text: "J'étudie la programmation à La Cité, à Ottawa. J'aime comprendre comment les choses fonctionnent. Je crée des applications web et des outils en Python, avec l'aide d'outils d'IA comme Claude.",
    used: "Utilisé dans",
    here: "ce site",
  },
  contact: {
    title: "Écrivez-moi",
    text: "Un projet, un stage ou une question ?",
    place: "Ottawa (Ontario)",
    copy: "Copier l'adresse",
    copied: "Adresse copiée",
    copyFailed: "Copie impossible : sélectionnez l'adresse",
    name: "Votre nom",
    subject: "Sujet",
    message: "Message",
    send: "Préparer le courriel",
    privacy: "Votre messagerie s'ouvrira avec le message prêt à envoyer. Ce site n'enregistre pas ce que vous écrivez et n'utilise pas de cookies. Seuls vos choix de langue et de thème restent dans votre navigateur.",
    opened: "Votre messagerie devrait s'ouvrir. Il reste à envoyer le courriel. Si rien ne s'ouvre, copiez l'adresse : votre texte est toujours ici.",
  },
  pages: {
    short: { bank: "Banque en ligne de démonstration", ball: "Prédictions de matchs", clip: "Clips verticaux à partir de Twitch", car: "Plateforme de covoiturage" },
    made: "Fait avec",
    next: "Projet suivant",
    others: "Autres projets",
    tools: "Mes outils, et où ils servent",
  },
  footer: { updated: "Mis à jour le", top: "Haut de page" },
};

const en: typeof fr = {
  skip: "Skip to content",
  nav: { label: "Main navigation", projects: "Projects", about: "Background", contact: "Contact", open: "Open menu", close: "Close menu", home: "Josué K., home" },
  theme: "Switch between light and dark mode",
  language: "Language",
  hero: {
    intro: "Fullstack developer, studying programming at La Cité in Ottawa.",
    see: "See my projects",
    projects: "projects",
    write: "Write to me",
  },
  projects: { title: "My projects", site: "View site", code: "View code", private: "Private repo", more: "All my public repos on GitHub", newTab: "new tab" },
  about: {
    title: "I build my own tools",
    text: "I study programming at La Cité in Ottawa. I like to understand how things work. I build web applications and Python tools, with help from AI tools such as Claude.",
    used: "Used in",
    here: "this site",
  },
  contact: {
    title: "Write to me",
    text: "A project, an internship or a question?",
    place: "Ottawa, Ontario",
    copy: "Copy address",
    copied: "Address copied",
    copyFailed: "Could not copy: select the address",
    name: "Your name",
    subject: "Subject",
    message: "Message",
    send: "Prepare the email",
    privacy: "Your email app will open with the message ready to send. This site does not store what you write and uses no cookies. Only your language and theme choices stay in your browser.",
    opened: "Your email app should open. You still need to send the email. If nothing opens, copy the address: your text is still here.",
  },
  pages: {
    short: { bank: "Online demo bank", ball: "Match predictions", clip: "Vertical clips from Twitch", car: "Carpooling platform" },
    made: "Built with",
    next: "Next project",
    others: "Other projects",
    tools: "My tools, and where I use them",
  },
  footer: { updated: "Updated", top: "Back to top" },
};

const texts = { fr, en };

export function useText() {
  const lang = useLang();
  return { lang, t: texts[lang] };
}
