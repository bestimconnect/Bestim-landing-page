import { Pattern } from "@/components/art/Pattern";
import { Cube, Ring, Sphere } from "@/components/art/Shapes";
import { Reveal } from "@/components/Motion";
import { StoreBadges } from "@/components/StoreBadges";
import type { Dictionary } from "@/lib/i18n";

// The closing call to action: where every "Get the app" button lands.
export function DownloadBand({ dict }: { dict: Dictionary }) {
  const t = dict.cta;
  return (
    <section id="download" className="scroll-mt-28 px-4 pt-20 pb-12 md:pt-32 md:pb-20">
      <Reveal className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-[2rem] [background:linear-gradient(135deg,#e4ff6b,#d3f53d_45%,#a8d41f)] p-8 md:rounded-[2.75rem] md:p-16">
        <Pattern kind="rings" className="text-ink/10" />
        <Ring className="pointer-events-none absolute -end-16 -bottom-24 -z-10 w-80 md:w-[28rem]" />
        <Sphere className="pointer-events-none absolute end-[12%] top-[14%] -z-10 hidden w-24 animate-float md:block" />
        <Cube size="3.5rem" className="pointer-events-none absolute end-[34%] bottom-[12%] -z-10 hidden md:block" />
        <h2 className="max-w-[14em] text-balance text-[2.25rem] leading-[1.15] font-extrabold md:text-[4rem] rtl:leading-[1.3]">{t.title}</h2>
        <p className="mt-5 max-w-[26em] text-lg leading-8 md:text-2xl md:leading-10">{t.body}</p>
        <StoreBadges dict={dict} className="mt-10" />
      </Reveal>
    </section>
  );
}
