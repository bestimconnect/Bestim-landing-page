import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { About } from "@/components/sections/About";
import { Blocks } from "@/components/sections/Blocks";
import { Contact } from "@/components/sections/Contact";
import { DownloadBand } from "@/components/sections/DownloadBand";
import { Hero } from "@/components/sections/Hero";
import { Numbers } from "@/components/sections/Numbers";
import { ProblemList } from "@/components/sections/ProblemList";
import { Serve } from "@/components/sections/Serve";
import { Steps } from "@/components/sections/Steps";
import { Values } from "@/components/sections/Values";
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
      <Blocks dict={dict} />
      <About dict={dict} />
      <ProblemList lang={lang} dict={dict} />
      <Serve dict={dict} />
      <Values dict={dict} />
      <Numbers dict={dict} />
      <Steps lang={lang} dict={dict} />
      <Contact dict={dict} />
      <DownloadBand dict={dict} />
    </>
  );
}
