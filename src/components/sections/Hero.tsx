import { BellRing, Check, Gauge } from "lucide-react";
import Link from "next/link";
import { Expenses, Health, Note, Reminders, Tile, Voice } from "@/components/art/Ui";
import type { Dictionary, Locale } from "@/lib/i18n";

// Dotted panel from the very top (the notch hangs into it): a centred headline with pieces of the app around it.
// Wide screens: the pieces sit in the corners. Narrower: they line up under the buttons.
export function Hero({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.hero;
  const float = "absolute hidden animate-float xl:block";
  return (
    <section className="px-3">
      <div className="dots relative flex flex-col items-center justify-center overflow-hidden rounded-b-[2.5rem] border border-t-0 border-line px-4 pt-32 text-center xl:min-h-[max(44rem,100svh-1rem)] xl:pb-24">
        <div aria-hidden className="pointer-events-none absolute start-1/2 top-1/3 size-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(211_245_61/0.35),transparent)] rtl:translate-x-1/2" />

        <div aria-hidden className={`${float} start-10 top-28`}><Note dict={dict} /><Tile className="ms-32 -mt-5 -rotate-6"><Check className="size-9 rounded-lg bg-ink p-1.5 text-lime" strokeWidth={3} /></Tile></div>
        <div aria-hidden className={`${float} end-10 top-32 rotate-3 [animation-delay:-2s]`}><Tile className="relative z-10 -ms-8 -mb-6"><BellRing className="size-9 text-soon" /></Tile><Reminders dict={dict} /></div>
        <div aria-hidden className={`${float} start-12 -bottom-4 rotate-3 [animation-delay:-4s]`}><Expenses dict={dict} /></div>
        <div aria-hidden className={`${float} end-12 bottom-10 -rotate-3 [animation-delay:-5s]`}><Health dict={dict} /><Tile className="ms-auto -mt-4 rotate-6"><Gauge className="size-9" /></Tile></div>

        <div className="relative animate-rise">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-1.5 text-sm font-medium shadow-float">
            <span aria-hidden className="size-2 rounded-full bg-ok" />
            {t.badge}
          </p>
          <h1 className="mx-auto mt-7 max-w-[11em] text-balance text-[2.6rem] leading-[1.15] font-bold md:text-[4.5rem] rtl:leading-[1.35]">
            {t.title} <span className="block text-[#8a928e]">{t.accent}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-[30em] text-lg leading-8 text-muted">{t.body}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href={`/${lang}#download`} className="inline-flex h-14 items-center rounded-full bg-ink px-8 font-semibold text-paper transition-transform hover:-translate-y-0.5">{dict.nav.download}</Link>
            <Link href={`/${lang}/app`} className="inline-flex h-14 items-center rounded-full border border-line bg-card px-8 font-semibold shadow-float transition-transform hover:-translate-y-0.5">{t.more}</Link>
          </div>
          <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium">
            {t.points.map((p) => (
              <li key={p} className="flex items-center gap-2"><Check aria-hidden className="size-4 text-ok" strokeWidth={3} />{p}</li>
            ))}
          </ul>
        </div>

        <div aria-hidden className="relative -mb-6 mt-12 flex w-full items-start justify-center gap-4 xl:hidden">
          <div className="hidden -rotate-3 md:block"><Reminders dict={dict} /></div>
          <Voice dict={dict} />
          <div className="hidden rotate-3 md:block"><Expenses dict={dict} /></div>
        </div>
      </div>
    </section>
  );
}
