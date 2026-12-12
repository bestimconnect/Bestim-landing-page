import Link from "next/link";
import { SectionLink } from "@/components/SectionLink";
import type { Dictionary, Locale } from "@/lib/i18n";

// Company sentence on a soft lime glow. Text only. Enters with CSS (animate-rise).
export function Hero({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.hero;
  return (
    <section className="relative isolate overflow-hidden px-4 pt-32 pb-20 md:pt-44 md:pb-28">
      <div aria-hidden className="absolute inset-0 -z-10 [background:radial-gradient(48rem_26rem_at_12%_0%,rgb(211_245_61/0.45),transparent_65%),radial-gradient(32rem_24rem_at_100%_100%,rgb(76_154_74/0.16),transparent_65%)] rtl:[background:radial-gradient(48rem_26rem_at_88%_0%,rgb(211_245_61/0.45),transparent_65%),radial-gradient(32rem_24rem_at_0%_100%,rgb(76_154_74/0.16),transparent_65%)]" />
      <div className="mx-auto max-w-6xl animate-rise">
        <h1 className="max-w-[11em] text-balance text-[2.75rem] leading-[1.15] font-extrabold md:text-[6.5rem] rtl:leading-[1.3]">
          {t.title} <mark className="bg-transparent text-ink shadow-[inset_0_-0.3em_0_var(--color-lime)]">{t.mark}</mark>
          {t.end}
        </h1>
        <p className="mt-8 max-w-[30em] text-lg leading-8 text-muted md:text-[1.7rem] md:leading-[1.8]">{t.body}</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link href={`/${lang}#download`} className="inline-flex h-14 items-center rounded-full bg-lime px-8 text-lg font-extrabold text-ink transition-transform hover:-translate-y-0.5">
            {dict.nav.download}
          </Link>
          <SectionLink href={`/${lang}/app`}>{t.more}</SectionLink>
        </div>
      </div>
    </section>
  );
}
