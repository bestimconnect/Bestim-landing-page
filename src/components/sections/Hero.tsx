import Image from "next/image";
import { StoreBadges } from "@/components/StoreBadges";
import { screen, type ScreenName } from "@/screens";
import type { Dictionary, Locale } from "@/lib/i18n";

// Dotted panel from the very top (the notch hangs into it): the message, the store badges, then three app screens
// cut off by the panel's edge, with two cards showing what was said and what got written.
const fan: { name: ScreenName; className: string }[] = [
  { name: "add", className: "mt-12 -me-4 w-40 -rotate-8 rtl:rotate-8 md:w-60" },
  { name: "voice", className: "relative z-10 w-48 md:w-65" },
  { name: "home", className: "mt-12 -ms-4 w-40 rotate-8 rtl:-rotate-8 md:w-60" },
];
const card = "absolute z-20 rounded-2xl bg-card px-5 py-3 text-start text-sm shadow-float";

export function Hero({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.hero;
  return (
    <section className="px-3">
      <div className="dots relative overflow-hidden rounded-b-[2.5rem] border border-t-0 border-line px-4 pt-32 text-center">
        <div className="animate-rise">
          <h1 className="mx-auto max-w-[18em] text-balance text-[2.4rem] leading-[1.15] font-bold md:text-[4.5rem] rtl:leading-[1.35]">
            {t.title} <span className="block text-[#8a928e]">{t.accent}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-[62em] text-balance text-lg leading-8 text-muted">{t.body}</p>
          <StoreBadges className="mt-9 justify-center" />
        </div>

        <div className="relative mx-auto mt-12 max-w-4xl">
          <div aria-hidden className="flex h-96 items-start justify-center overflow-hidden pt-9 md:h-[27rem]">
            {fan.map(({ name, className }) => (
              <div key={name} className={`shrink-0 overflow-hidden rounded-[2.25rem] border-[7px] border-ink bg-card shadow-float ${className}`}>
                <Image src={screen(lang, name)} alt="" priority className="block h-auto w-full" sizes="(max-width: 768px) 190px, 260px" />
              </div>
            ))}
          </div>
          <p className={`${card} start-0 top-16 md:start-4 md:top-32`}>
            <span className="block text-muted">{t.saidLabel}</span>
            <b className="block text-base">{t.said}</b>
          </p>
          <p className={`${card} end-0 bottom-6 md:end-4 md:bottom-20`}>
            <span className="block text-muted">{t.wroteLabel}</span>
            <b className="block text-base">{t.wrote}</b>
            <span className="block text-ok">{t.next}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
