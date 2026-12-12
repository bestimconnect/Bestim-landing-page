import { Pattern } from "@/components/art/Pattern";
import { Part } from "@/components/art/Part";
import { StoreBadges } from "@/components/StoreBadges";
import type { Dictionary } from "@/lib/i18n";

// One sentence about the company, store badges, and a cluster of the app's 3D car parts on a gradient field.
// Enters with CSS (animate-rise), so it shows before any JavaScript loads.
export function Hero({ dict }: { dict: Dictionary }) {
  const t = dict.hero;
  return (
    <section className="relative isolate overflow-hidden px-4 pt-32 md:pt-40">
      {/* Gradient field: soft lime and green glows, then the grid fades out below. */}
      <div aria-hidden className="absolute inset-0 -z-20 [background:radial-gradient(60rem_40rem_at_85%_20%,rgb(211_245_61/0.45),transparent_60%),radial-gradient(40rem_30rem_at_10%_80%,rgb(76_154_74/0.22),transparent_60%)] rtl:[background:radial-gradient(60rem_40rem_at_15%_20%,rgb(211_245_61/0.45),transparent_60%),radial-gradient(40rem_30rem_at_90%_80%,rgb(76_154_74/0.22),transparent_60%)]" />
      <Pattern kind="grid" className="text-ink/[0.06] [mask-image:linear-gradient(to_bottom,black_50%,transparent)]" />
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.2fr_0.8fr]">
        <div className="animate-rise pb-4 md:pb-20">
          <h1 className="text-balance text-[2.75rem] leading-[1.15] font-extrabold md:text-[5rem] rtl:leading-[1.3]">
            {t.title} <mark className="bg-transparent text-ink shadow-[inset_0_-0.32em_0_var(--color-lime)]">{t.mark}</mark>
            {t.end}
          </h1>
          <p className="mt-6 max-w-[28em] text-lg leading-8 text-muted md:text-2xl md:leading-10">{t.body}</p>
          <StoreBadges dict={dict} className="mt-10" />
        </div>
        <div aria-hidden className="relative mx-auto h-72 w-full max-w-sm animate-rise [animation-delay:150ms] md:mb-20 md:h-[30rem]">
          <Part name="engine" priority className="absolute inset-x-0 top-[22%] mx-auto w-[74%] animate-float" />
          <Part name="brakeDisc" priority className="absolute start-0 top-[2%] w-[34%] animate-float [animation-delay:-2s]" />
          <Part name="sparkPlug" priority className="absolute end-[2%] top-[0%] w-[26%] animate-float [animation-delay:-4s]" />
          <Part name="shock" priority className="absolute start-[4%] bottom-[2%] w-[28%] animate-float [animation-delay:-6s]" />
          <Part name="tyre" priority className="absolute end-0 bottom-[4%] w-[36%] animate-float [animation-delay:-3s]" />
        </div>
      </div>
    </section>
  );
}
