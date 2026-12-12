import { Reveal } from "@/components/Motion";
import { Eyebrow } from "@/components/SectionHeading";
import { SectionLink } from "@/components/SectionLink";
import type { Dictionary, Locale } from "@/lib/i18n";

// Problems as numbered hairline rows: problem on one side, the fix on the other. Home shows the first four.
export function ProblemList({ lang, dict, count = 4 }: { lang: Locale; dict: Dictionary; count?: number }) {
  const t = dict.story;
  return (
    <section id="problems" className="scroll-mt-28 px-4 pt-24 md:pt-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 className="mt-3 max-w-[16em] text-balance text-[2rem] leading-[1.2] font-extrabold md:text-[3rem] rtl:leading-[1.35]">{t.title}</h2>
        </Reveal>
        <ol className="mt-10 border-t border-ink md:mt-14">
          {t.items.slice(0, count).map((x, i) => (
            <li key={x.problem} className="grid gap-3 border-b border-line py-7 md:grid-cols-[5rem_1fr_1.1fr] md:items-baseline md:gap-6 md:py-8">
              <span dir="ltr" className="text-start text-xl font-light text-muted">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-balance text-2xl leading-snug font-extrabold md:text-[2rem] rtl:leading-[1.5]">{x.problem}</h3>
              <p className="text-lg leading-8 text-muted md:text-xl">{x.solution}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8">
          <SectionLink href={`/${lang}/solutions`}>{t.all}</SectionLink>
        </div>
      </div>
    </section>
  );
}
