import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { StoreBadges } from "@/components/StoreBadges";
import { alternates, getDictionary, hasLocale } from "@/lib/i18n";
import { site } from "@/lib/site";

// The business card: the address written on the NFC cards is bestim-eg.com/card.
export async function generateMetadata({ params }: PageProps<"/[lang]/card">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return { title: { absolute: "Bestim" }, description: (await getDictionary(lang)).footer.tagline, alternates: alternates(lang, "/card") };
}

export default async function CardPage({ params }: PageProps<"/[lang]/card">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const rows = [
    { href: site.url, text: site.url.replace("https://", "") },
    { href: `mailto:${site.email}`, text: site.email },
  ];
  return (
    <section className="px-3 pb-12">
      <div className="dots rounded-b-[2.5rem] border border-t-0 border-line px-4 pt-28 pb-12 text-center">
        <div className="mx-auto max-w-sm animate-rise rounded-[2rem] bg-card p-6 shadow-float">
          <Image src="/brand/logo-word.png" alt="Bestim" width={160} height={44} priority className="mx-auto h-auto w-40" />
          <h1 className="mt-4 text-balance text-xl font-bold leading-8">{dict.footer.tagline}</h1>
          <p className="mt-1 text-muted">{dict.footer.address}</p>
          <a href="/card.vcf" className="mt-6 block rounded-full bg-lime px-6 py-3 font-bold">{dict.card.save}</a>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {rows.map((r) => (
              <li key={r.href}><a href={r.href} dir="ltr" className="block py-3 font-medium">{r.text}</a></li>
            ))}
          </ul>
          <StoreBadges className="mt-5 justify-center" />
        </div>
      </div>
    </section>
  );
}
