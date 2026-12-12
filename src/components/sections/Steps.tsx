import { Reveal } from "@/components/Motion";
import { SectionHeading } from "@/components/SectionHeading";
import { SectionLink } from "@/components/SectionLink";
import type { Dictionary, Locale } from "@/lib/i18n";

// Three steps as a plain numbered row, hairlines only.
export function Steps({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.how;
  return (
    <section id="how" className="scroll-mt-28 px-4 pt-24 md:pt-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading eyebrow={t.eyebrow} title={t.title} />
        </Reveal>
        <ol className="mt-10 grid gap-10 md:mt-14 md:grid-cols-3 md:gap-12">
          {t.steps.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.08}>
                <p dir="ltr" className="text-start text-6xl leading-none font-light">{i + 1}</p>
                <h3 className="mt-5 text-3xl font-extrabold">{s.title}</h3>
                <p className="mt-3 text-xl leading-9 text-muted">{s.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <div className="mt-10">
          <SectionLink href={`/${lang}/app`}>{t.more}</SectionLink>
        </div>
      </div>
    </section>
  );
}
