"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

const WHATSAPP_NUMBER = "2290159000892";

/** Lien WhatsApp avec un premier message déjà écrit : le visiteur n'a plus qu'à décrire son projet. */
const whatsappLink = (english: boolean) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    english
      ? "Hello Amadou, I saw your portfolio. I have a project: "
      : "Bonjour Amadou, j'ai vu votre portfolio. J'ai un projet : ",
  )}`;

const WhatsAppIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.48.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.48-8.41z" />
  </svg>
);

const ease = [0.22, 1, 0.36, 1] as const;

export default function HeroSection() {
  const { language } = useLanguage();
  const isEnglish = language === "en";
  const reduce = useReducedMotion();

  /** Une seule séquence d'arrivée : le texte, puis le site, puis l'application. */
  const enter = (delay: number, y = 16) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease },
        };

  return (
    <section
      id="accueil"
      className="relative w-full scroll-mt-16 overflow-hidden bg-bg px-5 pb-20 pt-28 sm:px-8 sm:pt-36 lg:px-20 lg:pb-28"
    >
      {/* Lumière derrière la vitrine de projets */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-[8%] h-[640px] w-[760px] max-w-[120vw] rounded-full bg-[radial-gradient(closest-side,rgba(59,130,246,0.30),transparent)] blur-[30px] [.light_&]:opacity-60"
      />

      <div className="relative mx-auto grid max-w-[1280px] items-center gap-14 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] xl:gap-10">
        {/* ── Le message ── */}
        <div className="max-w-[36rem]">
          <motion.h1
            {...enter(0.05)}
            className="font-['Sora'] text-[2.6rem] font-bold leading-[1.04] tracking-[-0.035em] text-fg sm:text-6xl xl:text-[4rem]"
          >
            {isEnglish
              ? "Apps and websites your customers actually want to use."
              : "Des applications et des sites que vos clients ont envie d'utiliser."}
          </motion.h1>

          <motion.p
            {...enter(0.15)}
            className="mt-6 max-w-[32rem] font-['Manrope'] text-lg leading-[1.65] text-muted"
          >
            {isEnglish
              ? "I'm Amadou, a web and mobile developer in Cotonou. I design your product in Figma, build it and put it online: one person from the first screen to launch."
              : "Je suis Amadou, développeur web et mobile à Cotonou. Je conçois votre produit sur Figma, je le développe et je le mets en ligne : un seul interlocuteur, du premier écran à la publication."}
          </motion.p>

          <motion.div {...enter(0.25)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={whatsappLink(isEnglish)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-blue-600 px-6 py-4 font-['Sora'] text-[15px] font-semibold text-white shadow-[0_14px_34px_-14px_rgba(37,99,235,0.9)] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
            >
              <WhatsAppIcon />
              {isEnglish ? "Tell me about your project" : "Parlez-moi de votre projet"}
            </a>
            <a
              href="#realisations"
              className="inline-flex items-center justify-center rounded-xl border border-line-strong px-6 py-4 font-['Sora'] text-[15px] font-semibold text-fg transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-accent-hi/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
            >
              {isEnglish ? "See my work" : "Voir mes réalisations"}
            </a>
          </motion.div>

          {/* Des preuves réelles : un client, une app publiée */}
          <motion.div {...enter(0.32)} className="mt-9 max-w-[32rem] border-l-2 border-accent/60 pl-4">
            <blockquote className="font-['Manrope'] text-[15px] leading-relaxed text-fg-soft">
              « Working with Amadou was the easiest part of launching my app. »
            </blockquote>
            <p className="mt-1.5 font-['Manrope'] text-sm text-subtle">
              Omar Faruk, client
            </p>
            <a
              href="https://play.google.com/store/apps/details?id=com.cositbenin2021.my_monto_mobile_garage&hl=fr"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 font-['Manrope'] text-sm font-medium text-fg underline-offset-4 hover:text-accent-hi hover:underline"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#34A853" d="M3.6 1.8 13.4 12 3.6 22.2c-.4-.2-.6-.6-.6-1.1V2.9c0-.5.2-.9.6-1.1z" />
                <path fill="#FBBC04" d="m16.8 15.4-3.4-3.4 3.4-3.4 3.8 2.2c1 .6 1 1.8 0 2.4z" />
                <path fill="#4285F4" d="M16.8 8.6 13.4 12 3.6 1.8c.3-.1.7-.1 1 .1z" />
                <path fill="#EA4335" d="M4.6 22.1c-.3.2-.7.2-1 .1L13.4 12l3.4 3.4z" />
              </svg>
              {isEnglish
                ? "I built the Flutter interface of MyMonto, live on Google Play"
                : "J'ai développé l'interface Flutter de MyMonto, disponible sur Google Play"}
            </a>
          </motion.div>

          {/* Une vraie personne, joignable */}
          <motion.div {...enter(0.38)} className="mt-8 flex items-center gap-3.5">
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-surface-2">
              <Image
                src="/amadou-hero.webp"
                alt={isEnglish ? "Amadou Issiaka" : "Amadou Issiaka"}
                fill
                priority
                sizes="48px"
                className="object-cover object-top"
              />
              <span className="absolute bottom-0.5 right-0.5 h-3 w-3 rounded-full border-2 border-bg bg-emerald-400" aria-hidden="true" />
            </div>
            <div className="font-['Manrope'] text-sm leading-snug">
              <p className="font-semibold text-fg">
                {isEnglish ? "Available for new projects" : "Disponible pour de nouveaux projets"}
              </p>
              <p className="text-subtle">
                {isEnglish ? "Reply within 24 hours, in French or English. " : "Réponse sous 24 h, en français ou en anglais. "}
                <a
                  href={isEnglish ? "/cv-en.pdf" : "/cv-fr.pdf"}
                  download
                  className="text-accent-hi underline-offset-4 hover:underline"
                >
                  {isEnglish ? "Download my CV" : "Télécharger mon CV"}
                </a>
              </p>
            </div>
          </motion.div>
        </div>

        {/* ── La vitrine : deux vrais projets, cliquables ── */}
        <div className="relative mx-auto w-full max-w-[680px] pb-20 sm:pb-24 xl:pb-16">
          <motion.div
            initial={reduce ? false : { opacity: 0, x: 40, rotate: 0 }}
            animate={{ opacity: 1, x: 0, rotate: -1.5 }}
            transition={{ duration: 0.9, delay: 0.3, ease }}
            className="origin-bottom-left"
          >
            <Link
              href="/realisations/autovista-motors"
              className="group block rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
              aria-label={isEnglish ? "View the AutoVista Motors project" : "Voir le projet AutoVista Motors"}
            >
              <div className="overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-[0_40px_90px_-40px_rgba(0,0,0,0.85)] transition-transform duration-300 group-hover:-translate-y-1">
                <div className="flex items-center gap-2 border-b border-line bg-surface-2 px-4 py-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  <span className="ml-3 truncate rounded-md bg-bg/60 px-3 py-1 font-['Manrope'] text-[11px] text-subtle">
                    autovista-motors.vercel.app
                  </span>
                </div>
                <div className="relative aspect-[1440/900]">
                  <Image
                    src="/screens/content/autovista-1.jpg"
                    alt={isEnglish ? "AutoVista Motors home page, a car dealership website" : "Accueil d'AutoVista Motors, un site de concession automobile"}
                    fill
                    priority
                    sizes="(max-width: 1279px) 92vw, 680px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <p className="mt-3 pl-1 pr-[34%] font-['Manrope'] text-sm text-muted xl:pr-[24%]">
                <span className="font-semibold text-fg">AutoVista Motors</span>{" "}
                {isEnglish ? "— car dealership website" : "— site de concession automobile"}
              </p>
            </Link>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease }}
            className="absolute -bottom-16 right-1 w-[27%] max-w-[170px] sm:-bottom-20 sm:right-4 xl:-bottom-24 xl:right-[-5%]"
          >
            <Link
              href="/realisations/minizon"
              className="group block rounded-[2rem] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
              aria-label={isEnglish ? "View the MINIZON project" : "Voir le projet MINIZON"}
            >
              <div className="rounded-[1.7rem] bg-[#0a0f16] p-[6px] shadow-[0_30px_70px_-25px_rgba(0,0,0,0.9)] ring-1 ring-white/10 transition-transform duration-300 group-hover:-translate-y-1">
                <div className="relative aspect-[486/1080] overflow-hidden rounded-[1.35rem]">
                  <Image
                    src="/screens/content/minizon-5.jpeg"
                    alt={isEnglish ? "MINIZON ride-sharing app welcome screen" : "Écran d'accueil de l'application de covoiturage MINIZON"}
                    fill
                    priority
                    sizes="170px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <p className="mt-3 text-center font-['Manrope'] text-sm text-muted">
                <span className="font-semibold text-fg">MINIZON</span>
                <span className="block text-xs text-subtle">
                  {isEnglish ? "Ride-sharing app" : "App de covoiturage"}
                </span>
              </p>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
