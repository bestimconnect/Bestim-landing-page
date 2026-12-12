import { BellRing, Check, Gauge } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Expenses, Health, Note, Reminders, Tile } from "@/components/art/Ui";
import { Phone } from "@/components/Phone";
import type { Dictionary, Locale } from "@/lib/i18n";
import { screen } from "@/screens";

// Dotted panel: a centred two-tone headline, app pieces floating in the corners, one phone rising from the bottom.
export function Hero({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.hero;
  const float = "absolute hidden animate-float lg:block";
  return (
    <section className="px-3 pt-24">
      <div className="dots relative overflow-hidden rounded-[2.5rem] border border-line px-4 pt-14 text-center md:pt-20">
        <div aria-hidden className={`${float} start-8 top-16`}><Note dict={dict} /><Tile className="ms-28 -mt-6 -rotate-6"><Check className="size-9 rounded-lg bg-ink p-1.5 text-lime" strokeWidth={3} /></Tile></div>
        <div aria-hidden className={`${float} end-8 top-20 rotate-3 [animation-delay:-2s]`}><Tile className="relative z-10 -ms-8 -mb-6"><BellRing className="size-9 text-soon" /></Tile><Reminders dict={dict} /></div>
        <div aria-hidden className={`${float} start-12 bottom-14 rotate-2 [animation-delay:-4s]`}><Expenses dict={dict} /></div>
        <div aria-hidden className={`${float} end-10 bottom-20 -rotate-2 [animation-delay:-5s]`}><Health dict={dict} /><Tile className="ms-auto -mt-4 rotate-6"><Gauge className="size-9" /></Tile></div>

        <div className="relative animate-rise">
          <Tile className="mx-auto"><Image src="/brand/logo-word.png" alt="" width={900} height={194} className="w-14" /></Tile>
          <h1 className="mx-auto mt-8 max-w-[12em] text-balance text-[2.75rem] leading-[1.15] font-bold md:text-[5rem] rtl:leading-[1.35]">
            {t.title} <span className="block text-[#9aa19d]">{t.accent}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-[30em] text-lg leading-8 text-muted">{t.body}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href={`/${lang}#download`} className="inline-flex h-14 items-center rounded-full bg-ink px-8 font-semibold text-paper transition-transform hover:-translate-y-0.5">{dict.nav.download}</Link>
            <Link href={`/${lang}/app`} className="inline-flex h-14 items-center rounded-full border border-ink bg-card px-8 font-semibold transition-transform hover:-translate-y-0.5">{t.more}</Link>
          </div>
        </div>

        <div className="relative mx-auto mt-14 h-[22rem] max-w-3xl md:h-[26rem]">
          {[36, 46].map((r) => (
            <div key={r} aria-hidden className="absolute start-1/2 top-10 aspect-square -translate-x-1/2 rounded-full border border-line rtl:translate-x-1/2" style={{ width: `${r}rem` }} />
          ))}
          <div aria-hidden className="absolute start-1/2 top-24 aspect-square w-[28rem] -translate-x-1/2 rounded-full bg-gradient-to-b from-lime/70 to-transparent rtl:translate-x-1/2" />
          <Phone src={screen(lang, "home")} alt="" priority className="mx-auto w-64 md:w-80" />
        </div>
      </div>
    </section>
  );
}
