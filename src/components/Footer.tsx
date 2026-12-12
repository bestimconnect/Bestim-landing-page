import { Mail, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Dictionary, Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { LangSwitch } from "./LangSwitch";

export function Footer({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.footer;
  const columns = [
    {
      title: t.product,
      links: [
        [`/${lang}#problems`, dict.nav.features],
        [`/${lang}#how`, dict.nav.how],
        [`/${lang}#business`, dict.nav.business],
        [`/${lang}#faq`, dict.nav.faq],
      ],
    },
    {
      title: t.legal,
      links: [
        [`/${lang}/privacy`, t.privacy],
        [`/${lang}/terms`, t.terms],
        [`/${lang}/refund`, t.refund],
        [`/${lang}/support`, t.support],
        [`/${lang}/delete-account`, t.deleteAccount],
        [`/${lang}/about`, t.about],
      ],
    },
  ];
  return (
    <footer className="px-4 pt-20 pb-10 md:pt-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div>
            <Image src="/brand/logo-word.png" alt="Bestim" width={900} height={194} className="h-8 w-auto" />
            <p className="mt-4 text-muted">{t.tagline}</p>
            <h2 className="mt-8 text-sm font-semibold">{t.contact}</h2>
            <ul className="mt-4 space-y-3 text-[15px] text-muted">
              <li className="flex items-center gap-2">
                <MapPin className="size-4 shrink-0" aria-hidden />
                {t.address}
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-4 shrink-0" aria-hidden />
                <a href={`mailto:${site.email}`} dir="ltr" className="transition-colors hover:text-ink">
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
          <div className="flex gap-16">
            {columns.map((col) => (
              <div key={col.title}>
                <h2 className="text-sm font-semibold">{col.title}</h2>
                <ul className="mt-4 space-y-3 text-[15px] text-muted">
                  {col.links.map(([href, label]) => (
                    <li key={href}>
                      <Link href={href} className="transition-colors hover:text-ink">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-sm text-muted">
          <p>
            © 2026 Bestim · {t.rights}
          </p>
          <LangSwitch className="font-medium text-ink hover:underline" />
        </div>
      </div>
    </footer>
  );
}
