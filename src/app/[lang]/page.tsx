import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Bento } from "@/components/sections/Bento";
import { DownloadBand } from "@/components/sections/DownloadBand";
import { Faq } from "@/components/sections/Faq";
import { FeatureTabs } from "@/components/sections/FeatureTabs";
import { Hero } from "@/components/sections/Hero";
import { Plans } from "@/components/sections/Plans";
import { Steps } from "@/components/sections/Steps";
import { alternates, getDictionary, hasLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? { alternates: alternates(lang) } : {};
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  return (
    <>
      <Hero lang={lang} dict={dict} />
      <FeatureTabs lang={lang} dict={dict} />
      <Bento lang={lang} dict={dict} />
      <Steps dict={dict} />
      <Plans lang={lang} dict={dict} />
      <Faq dict={dict} />
      <DownloadBand lang={lang} dict={dict} />
    </>
  );
}
