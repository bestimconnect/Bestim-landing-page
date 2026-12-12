import { Reveal } from "@/components/Motion";
import type { Dictionary } from "@/lib/i18n";

// The six problems as a bento: problem on top, the fix below, one small drawn detail per tile.

export function SolutionsBento({ dict }: { dict: Dictionary }) {
  const t = dict.story;
  const tile = "relative overflow-hidden rounded-[1.75rem] p-8";
  const spans = ["md:col-span-4 bg-panel text-paper", "md:col-span-2 border border-line bg-card", "md:col-span-2 border border-line bg-card", "md:col-span-2 border border-line bg-card", "md:col-span-2 border border-line bg-card", "md:col-span-6 border border-line bg-card"];
  const heights = ["min-h-80", "min-h-80", "min-h-96", "min-h-96", "min-h-96", "min-h-56"];
  const art = [
    <svg key="0" aria-hidden viewBox="0 0 460 460" className="absolute -end-32 -bottom-64 size-[26rem]" fill="none" stroke="#3a4a42" strokeWidth="2"><circle cx="230" cy="230" r="220" /><circle cx="230" cy="230" r="165" /><circle cx="230" cy="230" r="110" /><circle cx="230" cy="230" r="55" fill="#d3f53d" stroke="none" /></svg>,
    <ul key="1" className="absolute inset-x-8 bottom-8 flex flex-wrap gap-2">{dict.solutionsPage.chips.map((c) => <li key={c} className="rounded-full border border-ink/30 px-4 py-1 text-base">{c}</li>)}</ul>,
    <div key="2" aria-hidden className="absolute inset-x-8 bottom-8 grid gap-2 text-sm"><div className="flex justify-between rounded-xl bg-paper px-3.5 py-2"><span /><span dir="ltr" className="line-through">124,000</span></div><div className="flex justify-between rounded-xl border border-ink px-3.5 py-2 font-bold"><span /><span dir="ltr">125,000</span></div></div>,
    <div key="3" aria-hidden className="absolute end-8 bottom-8 grid size-24 grid-cols-4 gap-1.5">{[1,1,0,1,1,0,1,0,0,1,1,1,1,0,1,1].map((c, i) => <i key={i} className={`rounded ${c ? "bg-ink" : "bg-ink/10"}`} />)}</div>,
    <div key="4" aria-hidden className="absolute inset-x-8 bottom-8 flex h-20 items-end gap-2.5">{[40, 70, 55, 100, 65].map((h) => <div key={h} className={`flex-1 rounded-md ${h === 100 ? "bg-lime" : "bg-ink/10"}`} style={{ height: `${h}%` }} />)}</div>,
    null,
  ];
  return (
    <section className="px-4">
      <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-6">
        {t.items.map((x, i) => {
          const dark = i === 0;
          return (
            <Reveal key={x.problem} delay={(i % 3) * 0.06} className={`${tile} ${spans[i]} ${heights[i]}`}>
              {art[i]}
              <p className={`relative text-[15px] font-bold ${dark ? "opacity-70" : "text-muted"}`}>{dict.solutionsPage.problem}</p>
              <h2 className="relative mt-1.5 max-w-[16em] text-2xl leading-snug font-extrabold md:text-3xl rtl:leading-[1.5]">{x.problem}</h2>
              <p className={`relative mt-6 text-[15px] font-bold ${dark ? "opacity-70" : "text-muted"}`}>{t.solution}</p>
              <p className={`relative mt-1 max-w-[26em] text-lg leading-8 ${dark ? "opacity-80" : "text-muted"}`}>{x.solution}</p>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
