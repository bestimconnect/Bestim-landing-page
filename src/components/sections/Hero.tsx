import Image from "next/image";
import { StoreBadges } from "@/components/StoreBadges";
import { screen, type ScreenName } from "@/screens";
import type { Dictionary, Locale } from "@/lib/i18n";

// Dotted panel from the very top (the notch hangs into it), exactly one screen tall: three app screens with two
// cards (what was said, what got written), then the message and the store badges under them.
// The phones take whatever height the text leaves and are always cut at the bottom, fading into the panel.
const fan: { name: ScreenName; className: string }[] = [
  { name: "add", className: "mt-[5cqh] -me-2 w-[calc(var(--phone)*.9)] -rotate-6 rtl:rotate-6 md:me-4" },
  { name: "voice", className: "relative z-10 w-(--phone)" },
  { name: "home", className: "mt-[5cqh] -ms-2 w-[calc(var(--phone)*.9)] rotate-6 rtl:-rotate-6 md:ms-4" },
];
const card = "absolute z-20 rounded-2xl bg-card px-5 py-3 text-start text-sm shadow-float";

export function Hero({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.hero;
  return (
    <section className="px-3">
      <div className="dots relative flex h-svh min-h-[50rem] flex-col overflow-hidden rounded-b-[2.5rem] border border-t-0 border-line px-2 pt-22 text-center md:min-h-[36rem] md:px-4 md:pt-26">
        <div className="relative mx-auto min-h-0 w-full max-w-5xl flex-1">
          <div aria-hidden className="absolute inset-0 overflow-hidden [container-type:size] [mask-image:linear-gradient(to_bottom,black_75%,transparent)]">
            <div className="flex items-start justify-center pt-4 [--phone:min(62cqh,11rem)] md:[--phone:min(62cqh,18rem)]">
              {fan.map(({ name, className }) => (
                <div key={name} className={`shrink-0 overflow-hidden rounded-[2.25rem] border-[7px] border-ink bg-card shadow-float ${className}`}>
                  <Image src={screen(lang, name)} alt="" priority className="block h-auto w-full" sizes="(max-width: 768px) 190px, 260px" />
                </div>
              ))}
            </div>
          </div>
          <p className={`${card} start-0 top-[12%] md:start-8 md:top-[28%]`}>
            <span className="block text-muted">{t.saidLabel}</span>
            <b className="block text-base">{t.said}</b>
          </p>
          <p className={`${card} end-0 bottom-2 md:end-8 md:bottom-[18%]`}>
            <span className="block text-muted">{t.wroteLabel}</span>
            <b className="block text-base">{t.wrote}</b>
            <span className="block text-ok">{t.next}</span>
          </p>
        </div>

        <div className="shrink-0 animate-rise pt-[min(1.5rem,2svh)] pb-[min(3rem,5svh)]">
          <h1 className="mx-auto max-w-[18em] text-balance text-[clamp(2rem,min(10vw,6svh),2.6rem)] leading-[1.15] font-bold md:text-[clamp(2.25rem,min(4.6vw,6.8svh),3.5rem)] rtl:leading-[1.35]">
            {t.title} <span className="block text-[#8a928e]">{t.accent}</span>
          </h1>
          <p className="mx-auto mt-[min(1.25rem,2svh)] max-w-[62em] text-balance text-base leading-7 text-muted">{t.body}</p>
          <StoreBadges soon={dict.store.soon} className="mt-[min(1.75rem,3svh)] justify-center" />
        </div>
      </div>
    </section>
  );
}
