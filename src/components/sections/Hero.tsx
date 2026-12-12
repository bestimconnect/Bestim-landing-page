import { Pattern } from "@/components/art/Pattern";
import { StoreBadges } from "@/components/StoreBadges";
import type { Dictionary } from "@/lib/i18n";

// One sentence about the company, store badges, on a gradient field. Text only..
// Enters with CSS (animate-rise), so it shows before any JavaScript loads.
export function Hero({ dict }: { dict: Dictionary }) {
  const t = dict.hero;
  return (
    <section className="relative isolate overflow-hidden px-4 pt-32 md:pt-40">
      {/* Gradient field: soft lime and green glows, then the grid fades out below. */}
      <div aria-hidden className="absolute inset-0 -z-20 [background:radial-gradient(60rem_40rem_at_85%_20%,rgb(211_245_61/0.45),transparent_60%),radial-gradient(40rem_30rem_at_10%_80%,rgb(76_154_74/0.22),transparent_60%)] rtl:[background:radial-gradient(60rem_40rem_at_15%_20%,rgb(211_245_61/0.45),transparent_60%),radial-gradient(40rem_30rem_at_90%_80%,rgb(76_154_74/0.22),transparent_60%)]" />
      <Pattern kind="grid" className="text-ink/[0.06] [mask-image:linear-gradient(to_bottom,black_50%,transparent)]" />
      <div className="mx-auto max-w-6xl">
        <div className="animate-rise pb-12 md:pb-24">
          <h1 className="text-balance text-[2.75rem] leading-[1.15] font-extrabold md:text-[5rem] rtl:leading-[1.3]">
            {t.title} <mark className="bg-transparent text-ink shadow-[inset_0_-0.32em_0_var(--color-lime)]">{t.mark}</mark>
            {t.end}
          </h1>
          <p className="mt-6 max-w-[34em] text-lg leading-8 text-muted md:text-2xl md:leading-10">{t.body}</p>
          <StoreBadges dict={dict} className="mt-10" />
        </div>
      </div>
    </section>
  );
}
