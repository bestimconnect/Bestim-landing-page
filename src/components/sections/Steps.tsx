import { Reveal } from "@/components/Motion";
import { SectionHeading } from "@/components/SectionHeading";
import type { Dictionary } from "@/lib/i18n";

export function Steps({ dict }: { dict: Dictionary }) {
  const t = dict.how;
  return (
    <section id="how" className="px-4 pt-20 md:pt-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading eyebrow={t.eyebrow} title={t.title} />
        </Reveal>
        <ol className="mt-10 grid gap-4 md:mt-12 md:grid-cols-3">
          {t.steps.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.08} className="h-full rounded-[2rem] bg-card p-7 md:min-h-72 md:p-8">
                <span aria-hidden className="grid size-9 place-items-center rounded-full bg-ink font-semibold text-paper">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-2xl font-extrabold">{s.title}</h3>
                <p className="mt-2 leading-7 text-muted">{s.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
