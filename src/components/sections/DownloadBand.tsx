import { Ticks } from "@/components/art/Ticks";
import { Reveal } from "@/components/Motion";
import { StoreBadges } from "@/components/StoreBadges";
import type { Dictionary } from "@/lib/i18n";

// The closing call to action: where every "Get the app" button lands.
export function DownloadBand({ dict }: { dict: Dictionary }) {
  const t = dict.cta;
  return (
    <section id="download" className="scroll-mt-28 px-4 pt-20 pb-4 md:pt-32">
      <Reveal className="mx-auto max-w-6xl">
        <Ticks className="mb-12 text-line" />
        <h2 className="max-w-[14em] text-balance text-[2.5rem] leading-[1.15] font-extrabold md:text-[4.5rem] rtl:leading-[1.3]">{t.title}</h2>
        <p className="mt-5 max-w-[26em] text-lg leading-8 text-muted md:text-2xl md:leading-10">{t.body}</p>
        <StoreBadges dict={dict} className="mt-10" />
      </Reveal>
    </section>
  );
}
