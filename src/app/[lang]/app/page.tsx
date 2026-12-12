import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/PageHead";
import { DownloadBand } from "@/components/sections/DownloadBand";
import { Faq } from "@/components/sections/Faq";
import { FeatureList } from "@/components/sections/FeatureList";
import { Shots } from "@/components/sections/Shots";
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
      <PageHead {...dict.pages.app} />
      <Shots lang={lang} dict={dict} />
      <FeatureList dict={dict} />
      <Faq dict={dict} />
      <DownloadBand dict={dict} />
    </>
  );
}
