import { Reveal } from "@/components/Motion";
import { Eyebrow } from "@/components/SectionHeading";
import { SectionLink } from "@/components/SectionLink";
import type { Dictionary } from "@/lib/i18n";
import { site } from "@/lib/site";

// Who Bestim is for: three bento tiles. The only place the site points to Bestim Connect.
const rings = (
  <svg aria-hidden viewBox="0 0 460 460" className="absolute -start-36 -bottom-72 size-[28rem]" fill="none" stroke="#3a4a42" strokeWidth="2">
    <circle cx="230" cy="230" r="220" />
    <circle cx="230" cy="230" r="165" />
    <circle cx="230" cy="230" r="110" />
    <circle cx="230" cy="230" r="55" fill="#d3f53d" stroke="none" />
  </svg>
);
const bars = (
  <div aria-hidden className="absolute inset-x-8 bottom-8 flex h-20 items-end gap-2.5">
    {[40, 70, 55, 100, 65].map((h) => (
      <div key={h} className={`flex-1 rounded-md ${h === 100 ? "bg-ink" : "bg-ink/15"}`} style={{ height: `${h}%` }} />
    ))}
  </div>
);

export function Serve({ dict }: { dict: Dictionary }) {
  const t = dict.serve;
  const [owners, workshops, fleets] = t.items;
  const tile = "relative overflow-hidden rounded-[1.75rem] p-8";
  return (
    <section id="serve" className="scroll-mt-28 px-4 pt-24 md:pt-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 className="mt-3 max-w-[16em] text-balance text-[2rem] leading-[1.2] font-extrabold md:text-[3rem] rtl:leading-[1.35]">{t.title}</h2>
        </Reveal>
        <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-6">
          <Reveal className={`${tile} min-h-72 bg-panel text-paper md:col-span-3`}>
            {rings}
            <h3 className="relative text-3xl font-extrabold">{owners.title}</h3>
            <p className="relative mt-3 max-w-[22em] text-lg leading-8 text-paper opacity-75">{owners.body}</p>
          </Reveal>
          <Reveal delay={0.08} className={`${tile} min-h-72 border border-line bg-card md:col-span-3`}>
            <h3 className="text-3xl font-extrabold">{workshops.title}</h3>
            <p className="mt-3 max-w-[22em] text-lg leading-8 text-muted">{workshops.body}</p>
            <ul className="absolute inset-x-8 bottom-8 flex flex-wrap gap-2">
              {workshops.chips?.map((c) => (
                <li key={c} className="rounded-full border border-ink/30 px-4 py-1 text-base">{c}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal className={`${tile} min-h-64 bg-lime text-ink md:col-span-6`}>
            <h3 className="text-3xl font-extrabold">{fleets.title}</h3>
            <p className="mt-3 max-w-[26em] text-lg leading-8">{fleets.body}</p>
            {bars}
          </Reveal>
        </div>
        <div className="mt-8">
          <SectionLink href={site.connectUrl} external>{dict.connect.cta}</SectionLink>
        </div>
      </div>
    </section>
  );
}
