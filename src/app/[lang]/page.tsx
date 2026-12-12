import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Bento } from "@/components/sections/Bento";
import { Company } from "@/components/sections/Company";
import { DownloadBand } from "@/components/sections/DownloadBand";
import { Faq } from "@/components/sections/Faq";
import { Fleets } from "@/components/sections/Fleets";
import { Hero } from "@/components/sections/Hero";
import { Plans } from "@/components/sections/Plans";
import { Problems } from "@/components/sections/Problems";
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
      <Hero dict={dict} />
      <Company dict={dict} />
      <Problems dict={dict} />
      <Bento lang={lang} dict={dict} />
      <Steps dict={dict} />
      <Fleets lang={lang} dict={dict} />
      <Plans lang={lang} dict={dict} />
      <Faq dict={dict} />
      <DownloadBand dict={dict} />
    </>
  );
}
