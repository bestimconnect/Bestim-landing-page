import { site } from "@/lib/site";
import type { Locale } from "@/lib/i18n";

// The NFC business card at /card. Editors change it in the dashboard (Business card), it is stored in
// app_config key "business_card". Until someone saves it, these defaults show. An emptied field hides its row.
export const CARD_DEFAULTS = {
  name_en: "Ahmed Hamdy",
  name_ar: "أحمد حمدي",
  title_en: "Founder · Bestim",
  title_ar: "المؤسس · بستيم",
  about_en: "I'm building Bestim, the car record book you fill in by voice. Say what you did to your car, and it's logged.",
  about_ar: "ببني بستيم، دفتر صيانة العربية اللي بتملاه بصوتك. قول عملت إيه للعربية، ويتسجل.",
  app_en: "Your car's history, logged by voice",
  app_ar: "تاريخ عربيتك متسجل بصوتك",
  phone: "",
  whatsapp: "",
  email: "",
  website: site.url,
  linkedin: "",
  instagram: "",
  link1_en: "",
  link1_ar: "",
  link1_url: "",
  link2_en: "",
  link2_ar: "",
  link2_url: "",
  logo: "",
  logo_back: "",
  photo: "",
};
export type Card = typeof CARD_DEFAULTS;
export const CARD_PICTURES = ["logo", "logo_back", "photo"] as const;

// Whatever is stored is checked here before it reaches a link or a picture address.
export function cleanCard(raw: unknown): Card {
  const o = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const card = { ...CARD_DEFAULTS };
  for (const key of Object.keys(card) as (keyof Card)[]) {
    if (typeof o[key] !== "string") continue;
    let v = o[key].trim().slice(0, key.startsWith("about") ? 600 : 200);
    if (key === "website" || key === "linkedin" || key === "instagram" || key.endsWith("_url")) v = /^https:\/\/\S+$/.test(v) ? v : "";
    else if (key === "phone") v = v.replace(/[^+\d ]/g, "");
    else if (key === "whatsapp") v = v.replace(/\D/g, "");
    else if (key === "email") v = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(v) ? v : "";
    else if ((CARD_PICTURES as readonly string[]).includes(key)) v = /^card\/[\w.-]+$/.test(v) ? v : "";
    card[key] = v;
  }
  return card;
}

export async function getCard(): Promise<Card> {
  const res = await fetch(`${site.supabaseUrl}/rest/v1/app_config?key=eq.business_card&select=value`, {
    headers: { apikey: site.supabaseKey },
    next: { revalidate: 60 },
  }).catch(() => null);
  const rows = res?.ok ? ((await res.json()) as { value: unknown }[]) : [];
  return cleanCard(rows[0]?.value);
}

export const pictureUrl = (path: string) => `${site.supabaseUrl}/storage/v1/object/public/catalog/${path}`;

// The Arabic field, or the English one when the Arabic is left empty.
export const pick = (card: Card, key: "name" | "title" | "about" | "app" | "link1" | "link2", lang: Locale) =>
  (lang === "ar" && card[`${key}_ar`]) || card[`${key}_en`];
