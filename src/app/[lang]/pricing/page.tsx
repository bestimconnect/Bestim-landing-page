import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHead } from "@/components/PageHead";
import { DownloadBand } from "@/components/sections/DownloadBand";
import { Faq } from "@/components/sections/Faq";
import { Plans } from "@/components/sections/Plans";
import { RefundNote } from "@/components/sections/PricingExtras";
import { alternates, getDictionary, hasLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/pricing">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = (await getDictionary(lang)).pages.pricing;
  return { title: t.eyebrow, description: t.body, alternates: alternates(lang, "/pricing") };
}

export default async function Pricing({ params }: PageProps<"/[lang]/pricing">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  return (
    <>
      <PageHead {...dict.pages.pricing} />
      <Plans lang={lang} dict={dict} bare />
      <RefundNote lang={lang} dict={dict} />
      <Faq dict={dict} items={dict.pricingFaq.items} />
      <DownloadBand dict={dict} />
    </>
  );
}
