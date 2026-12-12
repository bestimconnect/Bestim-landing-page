import { Phone } from "@/components/Phone";
import { StoreBadges } from "@/components/StoreBadges";
import type { Dictionary, Locale } from "@/lib/i18n";
import { screen } from "@/screens";

// One sentence about the company, store badges, one real app screen cropped off the bottom.
// Enters with CSS (animate-rise), so it shows before any JavaScript loads.
export function Hero({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.hero;
  return (
    <section className="overflow-hidden px-4 pt-32 md:pt-40">
      <div className="mx-auto grid max-w-6xl items-end gap-10 md:grid-cols-[1.2fr_0.8fr]">
        <div className="animate-rise pb-4 md:pb-20">
          <h1 className="text-balance text-[2.75rem] leading-[1.15] font-extrabold md:text-[5rem] rtl:leading-[1.3]">
            {t.title} <mark className="bg-transparent text-ink shadow-[inset_0_-0.32em_0_var(--color-lime)]">{t.mark}</mark>
            {t.end}
          </h1>
          <p className="mt-6 max-w-[28em] text-lg leading-8 text-muted md:text-2xl md:leading-10">{t.body}</p>
          <StoreBadges dict={dict} className="mt-10" />
        </div>
        <div className="mx-auto h-[26rem] w-64 animate-rise overflow-hidden [mask-image:linear-gradient(to_bottom,black_70%,transparent)][animation-delay:150ms] md:h-[40rem] md:w-80">
          <Phone src={screen(lang, "home")} alt={t.phoneAlt} priority />
        </div>
      </div>
    </section>
  );
}
