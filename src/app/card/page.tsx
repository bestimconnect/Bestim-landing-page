import type { Metadata } from "next";
import { CardView } from "@/components/card/CardView";
import { getCard, pick } from "@/lib/card";
import { getDictionary } from "@/lib/i18n";
import { site } from "@/lib/site";

// The address written on the NFC cards: bestim-eg.com/card (English; ?lang=ar for Arabic).
export async function generateMetadata(): Promise<Metadata> {
  const card = await getCard();
  return { metadataBase: new URL(site.url), title: `${card.name_en} · ${card.title_en}`, description: card.about_en };
}

export default async function CardPage({ searchParams }: PageProps<"/card">) {
  const lang = (await searchParams).lang === "ar" ? "ar" : "en";
  const [card, dict] = await Promise.all([getCard(), getDictionary(lang)]);
  const text = { name: pick(card, "name", lang), title: pick(card, "title", lang), about: pick(card, "about", lang), app: pick(card, "app", lang) };
  const extra = (["link1", "link2"] as const).map((k) => ({ label: pick(card, k, lang), url: card[`${k}_url`] })).filter((l) => l.label && l.url);
  return <CardView lang={lang} card={card} text={text} extra={extra} t={dict.card} />;
}
