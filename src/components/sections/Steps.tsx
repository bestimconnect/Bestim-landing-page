import { Reveal } from "@/components/Motion";
import { SectionHeading } from "@/components/SectionHeading";
import type { Dictionary } from "@/lib/i18n";

// Three steps as a plain numbered row, hairlines only.
export function Steps({ dict }: { dict: Dictionary }) {
  const t = dict.how;
  return (
    <section id="how" className="scroll-mt-28 px-4 pt-20 md:pt-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading eyebrow={t.eyebrow} title={t.title} />
        </Reveal>
        <ol className="mt-10 grid gap-8 border-t border-line pt-8 md:mt-14 md:grid-cols-3 md:gap-12">
          {t.steps.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.08}>
                <p dir="ltr" className="text-start text-[2.5rem] leading-none font-light text-muted">{i + 1}</p>
                <h3 className="mt-4 text-2xl font-extrabold">{s.title}</h3>
                <p className="mt-2 text-lg leading-8 text-muted">{s.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
