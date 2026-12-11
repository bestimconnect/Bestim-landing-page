import { Check } from "lucide-react";
import { Phone } from "@/components/Phone";
import { StoreBadges } from "@/components/StoreBadges";
import type { Dictionary, Locale } from "@/lib/i18n";
import { screen } from "@/screens";

// Text on one side, three phones on a lime stage on the other, then the facts row.
// Enters with CSS (animate-rise), so it shows before any JavaScript loads.
export function Hero({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.hero;
  return (
    <section className="px-4 pt-28 md:pt-32">
      <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[1fr_1.05fr] md:gap-10">
        <div className="animate-rise">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-card py-1 ps-1 pe-4 text-sm text-muted">
            <span className="rounded-full bg-lime px-3 py-0.5 text-xs font-bold text-ink">{dict.store.soon}</span>
            {t.pill}
          </p>
          <h1 className="mt-5 text-balance text-[2.6rem] leading-[1.15] font-extrabold md:text-[4.25rem] rtl:leading-[1.3]">
            {t.title} <mark className="bg-transparent text-ink shadow-[inset_0_-0.32em_0_var(--color-lime)]">{t.mark}</mark>
            {t.end}
          </h1>
          <p className="mt-5 max-w-[24em] text-lg leading-8 text-muted md:text-xl md:leading-9">{t.body}</p>
          <StoreBadges dict={dict} className="mt-10" />
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {t.meta.map((m) => (
              <li key={m} className="flex items-center gap-1.5">
                <Check className="size-4 text-ok" strokeWidth={3} aria-hidden />
                {m}
              </li>
            ))}
          </ul>
        </div>

        {/* The stage: home in front, voice and reminders tilted behind. start/end + rtl: mirror it in Arabic. */}
        <div className="relative h-[29rem] animate-rise overflow-hidden rounded-[2rem] bg-lime [animation-delay:150ms] md:h-[40rem] md:rounded-[2.5rem]">
          {/* Phone is position:relative itself, so each one sits in an absolute wrapper. */}
          <div className="absolute start-[2%] -bottom-28 w-40 rotate-[-5deg] md:w-56 rtl:rotate-[5deg]">
            <Phone src={screen(lang, "voice")} priority />
          </div>
          <div className="absolute end-[2%] -bottom-28 w-40 rotate-[5deg] md:w-56 rtl:rotate-[-5deg]">
            <Phone src={screen(lang, "reminders")} priority />
          </div>
          <div className="absolute inset-x-0 -bottom-14 z-10 mx-auto w-56 md:-bottom-16 md:w-72">
            <Phone src={screen(lang, "home")} alt={t.phoneAlt} priority />
          </div>
        </div>
      </div>

      <dl className="mx-auto mt-8 grid max-w-6xl grid-cols-2 overflow-hidden rounded-nav border border-line bg-card md:grid-cols-4">
        {dict.facts.map((f, i) => (
          <div
            key={f.label}
            className={`flex flex-col-reverse p-5 md:p-7 ${i % 2 ? "border-s border-line" : ""} ${i > 1 ? "border-t border-line md:border-t-0" : ""} ${i === 2 ? "md:border-s" : ""}`}
          >
            <dt className="mt-1.5 text-sm text-muted">{f.label}</dt>
            <dd className="text-[2rem] leading-none font-light md:text-[2.5rem]">
              <span dir="ltr" className="inline-block">{f.n}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
