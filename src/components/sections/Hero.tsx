import Image from "next/image";
import { StoreBadges } from "@/components/StoreBadges";
import { screen, type ScreenName } from "@/screens";
import type { Dictionary, Locale } from "@/lib/i18n";

// Dotted panel from the very top (the notch hangs into it): the message, the store badges, then three app screens
// cut off by the panel's edge, with two cards showing what was said and what got written.
// The panel is exactly one screen tall: type and phones scale with the window height, the phones take what is left.
const fan: { name: ScreenName; className: string }[] = [
  { name: "add", className: "mt-[5svh] -me-2 w-[min(9rem,21svh)] -rotate-6 rtl:rotate-6 md:me-4 md:w-[min(12.5rem,24svh)]" },
  { name: "voice", className: "relative z-10 w-[min(11rem,25svh)] md:w-[min(13.5rem,26.5svh)]" },
  { name: "home", className: "mt-[5svh] -ms-2 w-[min(9rem,21svh)] rotate-6 rtl:-rotate-6 md:ms-4 md:w-[min(12.5rem,24svh)]" },
];
const card = "absolute z-20 rounded-2xl bg-card px-5 py-3 text-start text-sm shadow-float";

export function Hero({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.hero;
  return (
    <section className="px-3">
      <div className="dots relative flex h-svh min-h-[50rem] flex-col overflow-hidden rounded-b-[2.5rem] border border-t-0 border-line px-2 pt-24 text-center md:min-h-[36rem] md:px-4 md:pt-32">
        <div className="shrink-0 animate-rise">
          <h1 className="mx-auto max-w-[18em] text-balance text-[clamp(2rem,min(10vw,6svh),2.6rem)] leading-[1.15] font-bold md:text-[clamp(2.25rem,min(4.6vw,6.8svh),3.5rem)] rtl:leading-[1.35]">
            {t.title} <span className="block text-[#8a928e]">{t.accent}</span>
          </h1>
          <p className="mx-auto mt-[min(1.75rem,2.5svh)] max-w-[62em] text-balance text-base leading-7 text-muted">{t.body}</p>
          <StoreBadges className="mt-[min(2.5rem,3.5svh)] justify-center" />
        </div>

        <div className="relative mx-auto mt-[min(4rem,6svh)] min-h-0 w-full max-w-5xl flex-1">
          {/* The phones start low enough that the panel's edge always cuts them: about three quarters of the middle one shows. */}
          <div aria-hidden className="absolute inset-0 overflow-hidden [container-type:size] [--phone:min(11rem,25svh)] md:[--phone:min(13.5rem,26.5svh)]">
          <div className="flex items-start justify-center pt-[max(1rem,calc(100cqh-var(--phone)*1.75))]">
            {fan.map(({ name, className }) => (
              <div key={name} className={`shrink-0 overflow-hidden rounded-[2.25rem] border-[7px] border-ink bg-card shadow-float ${className}`}>
                <Image src={screen(lang, name)} alt="" priority className="block h-auto w-full" sizes="(max-width: 768px) 190px, 260px" />
              </div>
            ))}
          </div>
          </div>
          <p className={`${card} start-0 top-0 md:start-8 md:top-[30%]`}>
            <span className="block text-muted">{t.saidLabel}</span>
            <b className="block text-base">{t.said}</b>
          </p>
          <p className={`${card} end-0 bottom-1 md:end-8 md:bottom-[14%]`}>
            <span className="block text-muted">{t.wroteLabel}</span>
            <b className="block text-base">{t.wrote}</b>
            <span className="block text-ok">{t.next}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
