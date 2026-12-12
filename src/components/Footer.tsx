import { BellRing, CalendarDays, Camera, Car, Gauge, Mic, QrCode, Wrench } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Dictionary, Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { Tile } from "./art/Ui";
import { LangSwitch } from "./LangSwitch";
import { StoreBadges } from "./StoreBadges";

// The closing panel: slogan, store badges (where every "Get the app" button lands), links, scattered tiles.
const tiles = [Mic, BellRing, Gauge, QrCode, Wrench, CalendarDays, Camera, Car];
const tilt = ["-rotate-12", "rotate-6 translate-y-8", "-rotate-3 translate-y-2", "rotate-12 translate-y-10", "-rotate-6", "rotate-3 translate-y-9", "-rotate-12 translate-y-3", "rotate-6 translate-y-6"];

export function Footer({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.footer;
  const columns = [
    { title: t.product, links: [[`/${lang}`, dict.nav.homeLink], [`/${lang}/solutions`, dict.nav.solutions], [`/${lang}/app`, dict.nav.app], [`/${lang}/pricing`, dict.nav.plans]] },
    { title: t.legal, links: [[`/${lang}/privacy`, t.privacy], [`/${lang}/terms`, t.terms], [`/${lang}/refund`, t.refund], [`/${lang}/support`, t.support], [`/${lang}/delete-account`, t.deleteAccount], [`/${lang}/about`, t.about]] },
  ];
  return (
    <footer id="download" className="scroll-mt-4 px-3 pt-24 pb-3 md:pt-32">
      <div className="dots overflow-hidden rounded-[2.5rem] border border-line px-5 py-12 md:px-16">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-12 md:flex-row">
            <div>
              <Image src="/brand/logo-word.png" alt="Bestim" width={900} height={194} className="h-7 w-auto" />
              <p className="mt-6 max-w-[11em] text-[2.25rem] leading-[1.25] font-bold md:text-[3rem] rtl:leading-[1.45]">{dict.foot.title}</p>
              <StoreBadges dict={dict} className="mt-8" />
            </div>
            <div className="flex gap-12 md:gap-16">
              {columns.map((col) => (
                <div key={col.title}>
                  <h2 className="text-sm font-semibold">{col.title}</h2>
                  <ul className="mt-4 space-y-3 text-[15px] text-muted">
                    {col.links.map(([href, label]) => (
                      <li key={href}><Link href={href} className="transition-colors hover:text-ink">{label}</Link></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div aria-hidden className="mt-16 mb-10 flex flex-wrap justify-center gap-4 pb-8 md:justify-between">
            {tiles.map((Icon, i) => (
              <Tile key={i} className={`size-16 md:size-20 ${tilt[i]}`}><Icon className={`size-7 ${i % 3 === 1 ? "text-ok" : ""}`} /></Tile>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-sm text-muted">
            <p>© 2026 Bestim · {t.rights}</p>
            <p>{t.address} · <a href={`mailto:${site.email}`} dir="ltr" className="inline-block hover:text-ink">{site.email}</a></p>
            <LangSwitch className="font-medium text-ink hover:underline" />
          </div>
        </div>
      </div>
    </footer>
  );
}
