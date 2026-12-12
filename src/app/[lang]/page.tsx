import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Company } from "@/components/sections/Company";
import { Hero } from "@/components/sections/Hero";
import { Keep } from "@/components/sections/Keep";
import { Plans } from "@/components/sections/Plans";
import { Solve } from "@/components/sections/Solve";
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
      <Solve lang={lang} dict={dict} />
      <Keep dict={dict} />
      <Company dict={dict} />
      <Plans lang={lang} dict={dict} />
    </>
  );
}
