import { BellRing, Check, Gauge } from "lucide-react";
import Link from "next/link";
import { Expenses, Health, Note, Reminders, Tile } from "@/components/art/Ui";
import type { Dictionary, Locale } from "@/lib/i18n";

// Dotted panel from the very top (the notch hangs into it): a centred two-tone headline, app pieces floating in the corners.
export function Hero({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.hero;
  const float = "absolute hidden animate-float lg:block";
  return (
    <section className="px-3">
      <div className="dots relative flex min-h-[38rem] items-center justify-center overflow-hidden rounded-b-[2.5rem] border border-t-0 border-line px-4 pt-28 pb-20 text-center lg:min-h-[48rem]">
        <div aria-hidden className={`${float} start-8 top-16`}><Note dict={dict} /><Tile className="ms-28 -mt-6 -rotate-6"><Check className="size-9 rounded-lg bg-ink p-1.5 text-lime" strokeWidth={3} /></Tile></div>
        <div aria-hidden className={`${float} end-8 top-20 rotate-3 [animation-delay:-2s]`}><Tile className="relative z-10 -ms-8 -mb-6"><BellRing className="size-9 text-soon" /></Tile><Reminders dict={dict} /></div>
        <div aria-hidden className={`${float} start-12 bottom-14 rotate-2 [animation-delay:-4s]`}><Expenses dict={dict} /></div>
        <div aria-hidden className={`${float} end-10 bottom-20 -rotate-2 [animation-delay:-5s]`}><Health dict={dict} /><Tile className="ms-auto -mt-4 rotate-6"><Gauge className="size-9" /></Tile></div>

        <div className="relative animate-rise">
          <h1 className="mx-auto max-w-[12em] text-balance text-[2.75rem] leading-[1.15] font-bold md:text-[5rem] rtl:leading-[1.35]">
            {t.title} <span className="block text-[#9aa19d]">{t.accent}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-[30em] text-lg leading-8 text-muted">{t.body}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href={`/${lang}#download`} className="inline-flex h-14 items-center rounded-full bg-ink px-8 font-semibold text-paper transition-transform hover:-translate-y-0.5">{dict.nav.download}</Link>
            <Link href={`/${lang}/app`} className="inline-flex h-14 items-center rounded-full border border-ink bg-card px-8 font-semibold transition-transform hover:-translate-y-0.5">{t.more}</Link>
          </div>
        </div>

      </div>
    </section>
  );
}
