"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { type ReactNode } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { getProject } from "@/data/projects";

const ease = [0.22, 1, 0.36, 1] as const;

const svg = (children: ReactNode) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

/** Secteurs réels, chacun relié aux projets livrés dans ce secteur. */
const SECTORS: { icon: ReactNode; label: { fr: string; en: string }; projects: string[] }[] = [
  {
    icon: svg(<><path d="M5 17h14l-1.5-5.5A2 2 0 0 0 15.6 10H8.4a2 2 0 0 0-1.9 1.5z" /><circle cx="8" cy="17.5" r="1.8" /><circle cx="16" cy="17.5" r="1.8" /></>),
    label: { fr: "Transport & mobilité", en: "Transport & mobility" },
    projects: ["minizon"],
  },
  {
    icon: svg(<><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /><path d="M9 11h2l1-2 1.5 4 1-2H16" /></>),
    label: { fr: "Santé", en: "Healthcare" },
    projects: ["medicare-bj"],
  },
  {
    icon: svg(<><path d="M12 21V10" /><path d="M12 14c-3.5 0-6-2.5-6-6 3.5 0 6 2.5 6 6z" /><path d="M12 11c0-3.5 2.5-6 6-6 0 3.5-2.5 6-6 6z" /></>),
    label: { fr: "Agriculture", en: "Agriculture" },
    projects: ["sim-ah"],
  },
  {
    icon: svg(<><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="2.5" /><path d="M12 4v5.5M5.2 15.5l4.6-2.3M18.8 15.5l-4.6-2.3" /></>),
    label: { fr: "Automobile", en: "Automotive" },
    projects: ["mymonto"],
  },
  {
    icon: svg(<><path d="M4 9h16l-1.2 10.2a1 1 0 0 1-1 .8H6.2a1 1 0 0 1-1-.8z" /><path d="M9 9V7a3 3 0 0 1 6 0v2" /></>),
    label: { fr: "Commerce & e-commerce", en: "Retail & e-commerce" },
    projects: ["dorofaba", "ecommerce-app", "learning-shop"],
  },
  {
    icon: svg(<><path d="M3 15h18" /><path d="M5 15a7 7 0 0 1 14 0" /><path d="M12 6V4.5" /><path d="M4 19h16" /></>),
    label: { fr: "Livraison de repas", en: "Food delivery" },
    projects: ["fastgrab"],
  },
  {
    icon: svg(<><path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8z" /><path d="M18.5 15.5l.8 1.7 1.7.8-1.7.8-.8 1.7-.8-1.7-1.7-.8 1.7-.8z" /></>),
    label: { fr: "Beauté & bien-être", en: "Beauty & wellness" },
    projects: ["the-cabe"],
  },
  {
    icon: svg(<><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" /><path d="M9 9h6M9 13h6" /></>),
    label: { fr: "Médias & contenus", en: "Media & content" },
    projects: ["the-globul"],
  },
  {
    icon: svg(<><path d="M12 21s-6-5.3-6-10.5a6 6 0 0 1 12 0C18 15.7 12 21 12 21z" /><circle cx="12" cy="10.5" r="2.2" /></>),
    label: { fr: "Vente terrain & télécoms", en: "Field sales & telecom" },
    projects: ["salesium"],
  },
  {
    icon: svg(<><path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" /></>),
    label: { fr: "Communautés tech", en: "Tech communities" },
    projects: ["devlink-africa"],
  },
];

export default function SectorsStrip() {
  const { language } = useLanguage();
  const locale = language === "en" ? "en" : "fr";

  return (
    <div id="secteurs" className="scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease }}
        className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
      >
        <div>
          <p className="font-['JetBrains_Mono'] text-xs uppercase tracking-widest text-accent-hi">
            {locale === "en" ? "Industries" : "Secteurs"}
          </p>
          <h3 className="mt-3 font-['Sora'] text-2xl font-bold leading-tight tracking-tight text-fg sm:text-3xl">
            {locale === "en" ? "Industries I have already delivered for." : "Des secteurs où j'ai déjà livré."}
          </h3>
        </div>
        <p className="max-w-sm font-['Manrope'] text-sm leading-6 text-subtle">
          {locale === "en"
            ? "Each industry links to the real project behind it."
            : "Chaque secteur renvoie au projet réalisé."}
        </p>
      </motion.div>

      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {SECTORS.map((sector, i) => (
          <motion.li
            key={sector.label.en}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: 0.04 * i, ease }}
            className="flex flex-col rounded-2xl border border-line bg-surface p-3 transition-colors duration-200 hover:border-accent/40 sm:p-4"
          >
            <div className="flex items-start gap-2 sm:flex-col sm:gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-accent/25 bg-accent/10 text-accent-hi sm:h-9 sm:w-9 sm:rounded-xl">
                {sector.icon}
              </span>
              <p className="pt-1 font-['Sora'] text-[13px] font-semibold leading-snug text-fg sm:pt-0 sm:text-sm">
                {sector.label[locale]}
              </p>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1">
              {sector.projects.map((slug) => {
                const project = getProject(slug);
                if (!project) return null;
                return (
                  <Link
                    key={slug}
                    href={`/realisations/${slug}`}
                    className="inline-flex items-center gap-1 rounded-md border border-line bg-surface-2/70 px-1.5 py-0.5 font-['JetBrains_Mono'] text-[10.5px] text-fg-soft transition-colors hover:border-accent/50 hover:text-accent-hi"
                  >
                    {project.name}
                    <span aria-hidden="true">↗</span>
                  </Link>
                );
              })}
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
