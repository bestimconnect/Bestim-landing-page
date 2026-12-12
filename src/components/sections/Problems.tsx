import { Art } from "@/components/art/Art";
import { Reveal } from "@/components/Motion";
import { Eyebrow } from "@/components/SectionHeading";
import type { Dictionary } from "@/lib/i18n";

// Bento grid: six problems, each tile with the problem, the fix and an illustration (art/p1..p6).
// Column spans give the grid its uneven rhythm; on phones every tile is full width.
const spans = ["md:col-span-4", "md:col-span-2", "md:col-span-2", "md:col-span-4", "md:col-span-3", "md:col-span-3"];

export function Problems({ dict }: { dict: Dictionary }) {
  const t = dict.story;
  return (
    <section id="problems" className="scroll-mt-28 px-4 pt-20 md:pt-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 className="mt-3 max-w-[16em] text-balance text-[2rem] leading-[1.2] font-extrabold md:text-[3.25rem] rtl:leading-[1.35]">{t.title}</h2>
        </Reveal>
        <ul className="mt-10 grid gap-4 md:mt-14 md:grid-cols-6">
          {t.items.map((item, i) => (
            <li key={item.problem} className={spans[i]}>
              <Reveal delay={(i % 2) * 0.08} className="flex h-full flex-col gap-6 rounded-[2rem] bg-card p-6 md:p-8">
                <Art name={`p${i + 1}`} className="aspect-[4/3] w-full" />
                <div>
                  <h3 className="text-balance text-2xl leading-snug font-extrabold md:text-[1.75rem] rtl:leading-[1.5]">{item.problem}</h3>
                  <p className="mt-4 text-sm font-bold text-ok">{t.solution}</p>
                  <p className="mt-1 text-lg leading-8 text-muted">{item.solution}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
