export const WHATSAPP_NUMBER = "2290159000892";

/** Endroits du site d'où part un clic WhatsApp, visibles dans Vercel Analytics (onglet UTM Parameters). */
export type WhatsAppSource = "hero" | "bouton-flottant" | "contact" | "footer";

export const whatsappMessage = (english: boolean) =>
  english
    ? "Hello Amadou, I saw your portfolio. I have a project: "
    : "Bonjour Amadou, j'ai vu votre portfolio. J'ai un projet : ";

export const whatsappDirectUrl = (english: boolean) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage(english))}`;

/**
 * Lien interne vers /whatsapp : la page est comptée par Vercel Analytics,
 * puis elle ouvre WhatsApp. On sait ainsi combien de visiteurs ont voulu écrire, et depuis quel bouton.
 */
export const whatsappLink = (source: WhatsAppSource, english: boolean) =>
  `/whatsapp?utm_source=${source}&lang=${english ? "en" : "fr"}`;
