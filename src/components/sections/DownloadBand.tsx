import { Reveal } from "@/components/Motion";
import { StoreBadges } from "@/components/StoreBadges";
import type { Dictionary } from "@/lib/i18n";

// The closing call to action on a lime gradient: where every "Get the app" button lands.
export function DownloadBand({ dict }: { dict: Dictionary }) {
  const t = dict.cta;
  return (
    <section id="download" className="scroll-mt-28 px-4 pt-24 md:pt-36">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] p-8 [background:linear-gradient(135deg,#e4ff6b,#d3f53d_45%,#b5dc2c)] md:rounded-[2.5rem] md:p-16">
        <svg aria-hidden viewBox="0 0 520 520" className="absolute -end-28 -bottom-56 size-[32rem]" fill="none" stroke="#171b19" strokeOpacity="0.14" strokeWidth="2">
          <circle cx="260" cy="260" r="250" />
          <circle cx="260" cy="260" r="190" />
          <circle cx="260" cy="260" r="130" />
          <circle cx="260" cy="260" r="70" />
        </svg>
        <div className="relative">
          <h2 className="max-w-[12em] text-balance text-[2.25rem] leading-[1.2] font-extrabold md:text-[3.5rem] rtl:leading-[1.35]">{t.title}</h2>
          <p className="mt-4 max-w-[26em] text-lg leading-8 md:text-2xl md:leading-10">{t.body}</p>
          <StoreBadges dict={dict} className="mt-10" />
          <p className="mt-4 text-sm">{t.note}</p>
        </div>
      </Reveal>
    </section>
  );
}
