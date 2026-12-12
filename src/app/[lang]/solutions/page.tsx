import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/PageHead";
import { Company } from "@/components/sections/Company";
import { SolutionsBento } from "@/components/sections/SolutionsBento";
import { alternates, getDictionary, hasLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/solutions">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = (await getDictionary(lang)).pages.solutions;
  return { title: t.eyebrow, description: t.body, alternates: alternates(lang, "/solutions") };
}

export default async function Solutions({ params }: PageProps<"/[lang]/solutions">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  return (
    <>
      <PageHead {...dict.pages.solutions} />
      <SolutionsBento dict={dict} />
      <Company dict={dict} />
    </>
  );
}
