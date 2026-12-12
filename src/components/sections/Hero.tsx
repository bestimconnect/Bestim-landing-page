import { Art } from "@/components/art/Art";
import { Pattern } from "@/components/art/Pattern";
import { StoreBadges } from "@/components/StoreBadges";
import type { Dictionary } from "@/lib/i18n";

// One sentence about the company, store badges, one hero illustration (art/hero).
// Enters with CSS (animate-rise), so it shows before any JavaScript loads.
export function Hero({ dict }: { dict: Dictionary }) {
  const t = dict.hero;
  return (
    <section className="relative isolate overflow-hidden px-4 pt-32 md:pt-40">
      <Pattern kind="grid" className="text-ink/[0.06] [mask-image:linear-gradient(to_bottom,black_50%,transparent)]" />
      <div className="mx-auto grid max-w-6xl items-end gap-10 md:grid-cols-[1.2fr_0.8fr]">
        <div className="animate-rise pb-4 md:pb-20">
          <h1 className="text-balance text-[2.75rem] leading-[1.15] font-extrabold md:text-[5rem] rtl:leading-[1.3]">
            {t.title} <mark className="bg-transparent text-ink shadow-[inset_0_-0.32em_0_var(--color-lime)]">{t.mark}</mark>
            {t.end}
          </h1>
          <p className="mt-6 max-w-[28em] text-lg leading-8 text-muted md:text-2xl md:leading-10">{t.body}</p>
          <StoreBadges dict={dict} className="mt-10" />
        </div>
        <Art name="hero" className="aspect-[4/3] w-full animate-rise [animation-delay:150ms] md:mb-20" />
      </div>
    </section>
  );
}
