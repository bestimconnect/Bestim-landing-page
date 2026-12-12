import { Reveal } from "@/components/Motion";
import { Eyebrow } from "@/components/SectionHeading";
import type { Dictionary } from "@/lib/i18n";

export function Values({ dict }: { dict: Dictionary }) {
  const t = dict.values;
  return (
    <section className="px-4 pt-24 md:pt-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 className="mt-3 text-balance text-[2rem] leading-[1.2] font-extrabold md:text-[3rem] rtl:leading-[1.35]">{t.title}</h2>
        </Reveal>
        <ul className="mt-10 grid gap-10 border-t border-ink pt-8 md:mt-14 md:grid-cols-3 md:gap-12">
          {t.items.map((x) => (
            <li key={x.title}>
              <h3 className="text-3xl font-extrabold">{x.title}</h3>
              <p className="mt-3 max-w-[18em] text-xl leading-9 text-muted">{x.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
