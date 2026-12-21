import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/PageHead";
import { Faq } from "@/components/sections/Faq";
import { FeatureList } from "@/components/sections/FeatureList";
import { Shots } from "@/components/sections/Shots";
import { Keep } from "@/components/sections/Keep";
import { StoreBadges } from "@/components/StoreBadges";
import { alternates, getDictionary, hasLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/app">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = (await getDictionary(lang)).pages.app;
  return { title: t.eyebrow, description: t.body, alternates: alternates(lang, "/app") };
}

export default async function AppPage({ params }: PageProps<"/[lang]/app">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  return (
    <>
      <PageHead {...dict.pages.app}>
        <StoreBadges soon={dict.store.soon} className="mt-8 justify-center" />
      </PageHead>
      <Shots lang={lang} dict={dict} />
      <Keep dict={dict} />
      <FeatureList dict={dict} />
      <Faq dict={dict} />
    </>
  );
}
