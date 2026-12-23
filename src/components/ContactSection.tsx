"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/LanguageProvider";
import { CONTACT_EMAIL, type ContactBrief } from "@/lib/contact";
import { whatsappLink } from "@/lib/whatsapp";

const ease = [0.22, 1, 0.36, 1] as const;

const EMPTY_BRIEF: ContactBrief = {
  projectType: "",
  stage: "",
  timeline: "",
  budget: "",
  name: "",
  email: "",
  message: "",
};

function FadeInView({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const EnvelopeIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="3" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
  </svg>
);

export default function ContactSection() {
  const { language } = useLanguage();
  const isEnglish = language === "en";
  const [step, setStep] = useState(1);
  const [brief, setBrief] = useState<ContactBrief>(EMPTY_BRIEF);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<"success" | "error" | null>(null);

  const projectTypes = isEnglish
    ? ["Mobile app", "Website", "Digital product", "UX/UI design"]
    : ["Application mobile", "Site web", "Produit digital", "Design UX/UI"];
  const projectStages = isEnglish
    ? ["Just an idea", "Design ready", "Already in progress"]
    : ["Juste une idée", "Maquette prête", "Déjà en cours"];
  const timelines = isEnglish
    ? ["As soon as possible", "Within 1–3 months", "Still flexible"]
    : ["Dès que possible", "Dans 1 à 3 mois", "Encore flexible"];
  const budgets = isEnglish
    ? ["Under $100", "$100–$500", "$500–$1,000", "$1,000–$2,000", "Over $2,000", "To be discussed"]
    : ["Moins de 65 000 FCFA", "65 000 – 330 000 FCFA", "330 000 – 655 000 FCFA", "655 000 – 1 310 000 FCFA", "Plus de 1 310 000 FCFA", "À définir"];

  function updateBrief(field: keyof ContactBrief, value: string) {
    setBrief((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmissionStatus(null);

    const formData = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...brief,
          website: String(formData.get("website") ?? ""),
        }),
      });

      if (!response.ok) {
        throw new Error(`Contact request failed with status ${response.status}.`);
      }

      setBrief(EMPTY_BRIEF);
      setStep(1);
      setSubmissionStatus("success");
    } catch (error) {
      console.error("Could not send contact brief.", error);
      setSubmissionStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden border-t border-line bg-bg px-5 py-16 sm:px-8 md:py-20 lg:px-20 lg:py-24"
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-[400px] w-[400px] rounded-full bg-blue-600/12 blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-10 left-10 h-[300px] w-[300px] rounded-full bg-blue-500/8 blur-[90px]" />

      <div className="relative mx-auto grid max-w-[1280px] gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-14">

        {/* ── Left — copy ── */}
        <FadeInView className="flex flex-col">
          <p className="font-['JetBrains_Mono'] text-xs uppercase tracking-widest text-accent-hi">
            {isEnglish ? "09 — Contact" : "09 — Contact"}
          </p>
          <h2 className="mt-5 font-['Sora'] text-3xl font-bold leading-tight tracking-tight text-fg sm:text-4xl lg:text-5xl">
            {isEnglish
              ? "Have an idea? Let's build something that matters."
              : "Vous avez une idée. Construisons quelque chose qui compte."}
          </h2>
          <p className="mt-5 font-['Manrope'] text-base leading-7 text-muted">
            {isEnglish
              ? "Tell me a little about it. Together, we'll find the right next step."
              : "Parlez-m'en. Ensemble, nous trouverons la prochaine étape adaptée."}
          </p>

          {/* Book a call */}
          <a
            href="https://calendly.com/orouabdoulayeissiaka/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex w-fit min-h-[50px] items-center gap-2.5 rounded-full border border-line-strong bg-surface px-6 font-['Sora'] text-sm font-semibold text-fg-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-surface-2 hover:text-fg"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <rect x="1.5" y="2.5" width="11" height="10" rx="2" stroke="currentColor" strokeWidth="1.4" />
                <path d="M1.5 5.5H12.5M4.5 1.2V3.5M9.5 1.2V3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            {isEnglish ? "Book a free 30-min call" : "Réserver un appel gratuit de 30 min"}
          </a>

          {/* Contact alternatives */}
          <div className="mt-8 flex flex-col gap-3">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="group inline-flex items-center gap-3 font-['Manrope'] text-sm text-muted transition-colors hover:text-fg"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-surface transition-colors group-hover:bg-surface-2">
                <EnvelopeIcon />
              </span>
              {CONTACT_EMAIL}
            </a>
            <a
              href={whatsappLink("contact", isEnglish)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 font-['Manrope'] text-sm text-muted transition-colors hover:text-fg"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-surface transition-colors group-hover:bg-surface-2">
                <WhatsAppIcon />
              </span>
              {isEnglish ? "Chat on WhatsApp" : "Discuter sur WhatsApp"}
            </a>
          </div>
        </FadeInView>

        {/* ── Right — form card ── */}
        <FadeInView
          delay={0.15}
          className="rounded-3xl border border-line bg-surface p-5 text-fg shadow-[0_24px_70px_rgba(0,0,0,0.25)] sm:p-7 lg:p-8"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.16em] text-accent">
                {isEnglish ? "Project brief · 3 steps" : "Brief projet · 3 étapes"}
              </p>
              <h3 className="mt-2 font-['Sora'] text-xl font-bold leading-tight text-fg sm:text-2xl">
                {isEnglish ? "Let's talk about your project." : "Parlons de votre projet."}
              </h3>
            </div>
            <span className="shrink-0 rounded-full bg-accent/10 px-3 py-1.5 font-['JetBrains_Mono'] text-[11px] text-accent">
              {step} / 3
            </span>
          </div>

          <div
            className="mt-5 grid grid-cols-3 gap-2"
            aria-label={isEnglish ? `Step ${step} of 3` : `Étape ${step} sur 3`}
          >
            {[1, 2, 3].map((item) => (
              <div key={item} className="flex flex-col gap-1.5">
                <span className={`h-1 rounded-full transition-colors duration-300 ${item <= step ? "bg-blue-600" : "bg-line-strong"}`} />
                <span className={`font-['JetBrains_Mono'] text-xs uppercase tracking-wider transition-colors duration-300 ${item === step ? "text-accent" : "text-muted"}`}>
                  {isEnglish
                    ? ["Project", "Plan", "Contact"][item - 1]
                    : ["Projet", "Plan", "Contact"][item - 1]}
                </span>
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} aria-busy={isSubmitting}>
            <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
              <label htmlFor="contact-website">Website</label>
              <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            {step === 1 && (
              <fieldset className="mt-5">
                <legend className="font-['Sora'] text-sm font-semibold text-fg">
                  {isEnglish ? "What would you like to create?" : "Quel projet souhaitez-vous réaliser ?"}
                </legend>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {projectTypes.map((option) => (
                    <label key={option} className="cursor-pointer">
                      <input
                        type="radio"
                        name="projectType"
                        value={option}
                        checked={brief.projectType === option}
                        onChange={(event) => updateBrief("projectType", event.target.value)}
                        className="peer sr-only"
                      />
                      <span className="flex min-h-11 items-center rounded-xl border border-line px-3 py-2 font-['Manrope'] text-sm text-muted transition-colors peer-checked:border-blue-500 peer-checked:bg-accent/10 peer-checked:text-accent peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-blue-500">
                        {option}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            )}

            {step === 2 && (
              <div className="mt-5 flex flex-col gap-4">
                <fieldset>
                  <legend className="font-['Sora'] text-sm font-semibold text-fg">
                    {isEnglish ? "Where are you with it?" : "Où en êtes-vous dans le projet ?"}
                  </legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {projectStages.map((option) => (
                      <label key={option} className="cursor-pointer">
                        <input
                          type="radio"
                          name="stage"
                          value={option}
                          checked={brief.stage === option}
                          onChange={(event) => updateBrief("stage", event.target.value)}
                          className="peer sr-only"
                        />
                        <span className="inline-flex min-h-10 items-center rounded-full border border-line px-3 py-1.5 font-['Manrope'] text-sm text-muted transition-colors peer-checked:border-blue-500 peer-checked:bg-accent/10 peer-checked:text-accent peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-blue-500">
                          {option}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <fieldset>
                  <legend className="font-['Sora'] text-sm font-semibold text-fg">
                    {isEnglish ? "When would you like to start?" : "Quand souhaitez-vous commencer ?"}
                  </legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {timelines.map((option) => (
                      <label key={option} className="cursor-pointer">
                        <input
                          type="radio"
                          name="timeline"
                          value={option}
                          checked={brief.timeline === option}
                          onChange={(event) => updateBrief("timeline", event.target.value)}
                          className="peer sr-only"
                        />
                        <span className="inline-flex min-h-10 items-center rounded-full border border-line px-3 py-1.5 font-['Manrope'] text-sm text-muted transition-colors peer-checked:border-blue-500 peer-checked:bg-accent/10 peer-checked:text-accent peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-blue-500">
                          {option}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <label className="flex flex-col gap-1.5 font-['Sora'] text-sm font-semibold text-fg">
                  {isEnglish ? "Estimated budget" : "Budget estimé"}
                  <select
                    required
                    value={brief.budget}
                    onChange={(event) => updateBrief("budget", event.target.value)}
                    className="h-11 rounded-xl border border-line bg-surface px-3 font-['Manrope'] text-sm font-normal text-fg-soft outline-none focus:border-blue-500"
                  >
                    <option value="" disabled>
                      {isEnglish ? "Choose a range" : "Choisissez une fourchette"}
                    </option>
                    {budgets.map((option) => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </label>
              </div>
            )}

            {step === 3 && (
              <div className="mt-5 flex flex-col gap-3">
                <label className="flex flex-col gap-1.5 font-['Sora'] text-sm font-semibold text-fg-soft">
                  {isEnglish ? "A few words about your project" : "Quelques mots sur votre projet"}
                  <textarea
                    required
                    minLength={10}
                    maxLength={1000}
                    rows={3}
                    value={brief.message}
                    onChange={(event) => updateBrief("message", event.target.value)}
                    placeholder={isEnglish ? "What would you like to achieve?" : "Quel résultat souhaitez-vous obtenir ?"}
                    className="resize-y rounded-xl border border-line px-3 py-2.5 font-['Manrope'] text-sm font-normal leading-6 text-fg-soft outline-none placeholder:text-muted focus:border-blue-500"
                  />
                </label>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5 font-['Sora'] text-sm font-semibold text-fg-soft">
                    {isEnglish ? "Your name" : "Votre nom"}
                    <input
                      required
                      minLength={2}
                      maxLength={120}
                      autoComplete="name"
                      value={brief.name}
                      onChange={(event) => updateBrief("name", event.target.value)}
                      className="h-11 rounded-xl border border-line px-3 font-['Manrope'] text-sm font-normal text-fg-soft outline-none focus:border-blue-500"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5 font-['Sora'] text-sm font-semibold text-fg-soft">
                    {isEnglish ? "Your email" : "Votre e-mail"}
                    <input
                      required
                      type="email"
                      maxLength={254}
                      autoComplete="email"
                      value={brief.email}
                      onChange={(event) => updateBrief("email", event.target.value)}
                      className="h-11 rounded-xl border border-line px-3 font-['Manrope'] text-sm font-normal text-fg-soft outline-none focus:border-blue-500"
                    />
                  </label>
                </div>
              </div>
            )}

            <div className="mt-5 flex gap-2">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep((current) => current - 1)}
                  className="min-h-11 rounded-xl border border-line px-4 font-['Sora'] text-sm font-semibold text-fg-soft transition-colors hover:bg-bg"
                >
                  {isEnglish ? "Back" : "Retour"}
                </button>
              )}
              {step < 3 ? (
                <button
                  type="button"
                  disabled={
                    step === 1
                      ? !brief.projectType
                      : !brief.stage || !brief.timeline || !brief.budget
                  }
                  onClick={() => setStep((current) => current + 1)}
                  className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 font-['Sora'] text-sm font-semibold text-white transition-colors hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {isEnglish ? "Continue" : "Continuer"}
                  <span aria-hidden="true">→</span>
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 font-['Sora'] text-sm font-semibold text-white transition-colors hover:bg-blue-500 disabled:cursor-wait disabled:opacity-60"
                >
                  {isSubmitting
                    ? isEnglish ? "Sending…" : "Envoi en cours…"
                    : isEnglish ? "Send my brief" : "Envoyer mon brief"}
                  <span aria-hidden="true">→</span>
                </button>
              )}
            </div>
            <p className="mt-2 text-center font-['Manrope'] text-xs leading-5 text-subtle">
              {isEnglish
                ? `Your brief will be emailed to ${CONTACT_EMAIL}.`
                : `Votre brief sera envoyé à ${CONTACT_EMAIL}.`}
            </p>
            {submissionStatus && (
              <p
                role={submissionStatus === "error" ? "alert" : "status"}
                className={`mt-3 text-center font-['Manrope'] text-sm ${
                  submissionStatus === "success" ? "text-emerald-400" : "text-red-400"
                }`}
              >
                {submissionStatus === "success"
                  ? isEnglish
                    ? "Your brief has been sent. I will get back to you soon."
                    : "Votre brief a été envoyé. Je vous répondrai dès que possible."
                  : isEnglish
                    ? `The email could not be sent. Please try again or email me at ${CONTACT_EMAIL}.`
                    : `L'envoi a échoué. Réessayez ou écrivez-moi à ${CONTACT_EMAIL}.`}
              </p>
            )}
          </form>
        </FadeInView>

      </div>
    </section>
  );
}
