import { Reveal } from "@/components/Motion";
import { ProblemArt } from "@/components/art/ProblemArt";
import { Eyebrow } from "@/components/SectionHeading";
import type { Dictionary } from "@/lib/i18n";

// The core of the page: each problem a car owner has and the fix, with a line drawing.
// Rows alternate sides (md:flex-row-reverse on even rows), separated by hairlines, not cards.
export function Problems({ dict }: { dict: Dictionary }) {
  const t = dict.story;
  return (
    <section id="problems" className="scroll-mt-28 px-4 pt-20 md:pt-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 className="mt-3 max-w-[16em] text-balance text-[2rem] leading-[1.2] font-extrabold md:text-[3.25rem] rtl:leading-[1.35]">{t.title}</h2>
        </Reveal>
        <ol className="mt-12 md:mt-16">
          {t.items.map((item, i) => (
            <li key={item.problem} className="border-t border-line py-10 md:py-16">
              <Reveal className={`flex flex-col items-center gap-10 md:gap-20 ${i % 2 ? "md:flex-row-reverse" : "md:flex-row"}`}>
                <div className="w-full md:flex-1">
                  <p dir="ltr" className="text-start text-lg font-light text-muted">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 text-balance text-[1.75rem] leading-[1.25] font-extrabold md:text-[2.5rem] rtl:leading-[1.4]">{item.problem}</h3>
                  <p className="mt-6 text-sm font-bold text-ok">{t.solution}</p>
                  <p className="mt-1 max-w-[30em] text-lg leading-8 md:text-xl md:leading-9">{item.solution}</p>
                </div>
                <ProblemArt n={i} className="w-56 shrink-0 text-ink md:w-80" />
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
