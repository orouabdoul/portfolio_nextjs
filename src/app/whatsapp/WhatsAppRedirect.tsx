"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { whatsappDirectUrl } from "@/lib/whatsapp";

/**
 * Laisse le temps à Vercel Analytics de compter la visite, puis ouvre WhatsApp.
 * Le bouton reste là si la redirection automatique est bloquée.
 */
export default function WhatsAppRedirect() {
  const params = useSearchParams();
  const english = params.get("lang") === "en";
  const target = whatsappDirectUrl(english);

  useEffect(() => {
    const timer = window.setTimeout(() => window.location.replace(target), 1200);
    return () => window.clearTimeout(timer);
  }, [target]);

  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center gap-5 px-6 text-center">
      <p className="font-['Sora'] text-2xl font-semibold text-fg">
        {english ? "Opening WhatsApp…" : "Ouverture de WhatsApp…"}
      </p>
      <p className="max-w-sm font-['Manrope'] text-base text-muted">
        {english
          ? "If nothing happens, tap the button below."
          : "Si rien ne se passe, appuyez sur le bouton ci-dessous."}
      </p>
      <a
        href={target}
        className="inline-flex items-center justify-center rounded-xl bg-[#25D366] px-6 py-3.5 font-['Sora'] text-[15px] font-semibold text-white transition-colors hover:bg-[#2ee06f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
      >
        {english ? "Open WhatsApp" : "Ouvrir WhatsApp"}
      </a>
    </main>
  );
}
