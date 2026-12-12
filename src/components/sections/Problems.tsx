import { Part } from "@/components/art/Part";
import { Reveal } from "@/components/Motion";
import { Eyebrow } from "@/components/SectionHeading";
import type { Dictionary } from "@/lib/i18n";

// Six problems as a plain two-column numbered list: problem, then the fix, each with its 3D part.
const parts = ["oil", "inspection", "engine", "insurance", "fuel", "wrench"];
export function Problems({ dict }: { dict: Dictionary }) {
  const t = dict.story;
  return (
    <section id="problems" className="scroll-mt-28 px-4 pt-20 md:pt-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 className="mt-3 max-w-[16em] text-balance text-[2rem] leading-[1.2] font-extrabold md:text-[3.25rem] rtl:leading-[1.35]">{t.title}</h2>
        </Reveal>
        <ol className="mt-10 grid border-t border-line md:mt-14 md:grid-cols-2 md:gap-x-16">
          {t.items.map((item, i) => (
            <li key={item.problem} className="border-b border-line py-8">
              <Reveal delay={(i % 2) * 0.08} className="flex gap-5">
                <Part name={parts[i]} className="w-20 shrink-0 self-start md:w-24" />
                <div>
                  <p dir="ltr" className="text-start text-sm font-light text-muted">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="text-balance text-2xl leading-snug font-extrabold rtl:leading-[1.5]">{item.problem}</h3>
                  <p className="mt-3 text-lg leading-8 text-muted">
                    <span className="font-bold text-ok">{t.solution}: </span>
                    {item.solution}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
