import { Pattern } from "@/components/art/Pattern";
import { Ticks } from "@/components/art/Ticks";
import { Reveal } from "@/components/Motion";
import { Eyebrow } from "@/components/SectionHeading";
import type { Dictionary } from "@/lib/i18n";

// Who we are: a statement, two short paragraphs and three plain numbers.
export function Company({ dict }: { dict: Dictionary }) {
  const t = dict.company;
  return (
    <section id="company" className="relative isolate scroll-mt-28 px-4 pt-20 md:pt-32">
      <Pattern kind="dots" className="text-ink/[0.07] [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" />
      <div className="mx-auto max-w-6xl">
        <Ticks className="mb-12 text-line" />
        <Reveal className="grid gap-10 md:grid-cols-[1fr_1fr] md:gap-20">
          <div>
            <Eyebrow>{t.eyebrow}</Eyebrow>
            <h2 className="mt-3 text-balance text-[2rem] leading-[1.2] font-extrabold md:text-[3.25rem] rtl:leading-[1.35]">{t.title}</h2>
          </div>
          <div className="space-y-5 text-lg leading-8 md:pt-9 md:text-xl md:leading-9">
            {t.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>
        <ul className="mt-14 grid gap-4 md:grid-cols-3">
          {t.pillars.map((x) => (
            <li key={x.title} className="rounded-[2rem] bg-card p-7">
              <h3 className="text-xl font-extrabold">{x.title}</h3>
              <p className="mt-2 leading-7 text-muted">{x.body}</p>
            </li>
          ))}
        </ul>
        <dl className="mt-14 grid grid-cols-3 gap-6 border-t border-line pt-8">
          {t.facts.map((f) => (
            <div key={f.label} className="flex flex-col-reverse">
              <dt className="mt-2 text-sm leading-6 text-muted md:text-base">{f.label}</dt>
              <dd className="text-[2.5rem] leading-none font-light md:text-[4rem]">
                <span dir="ltr" className="inline-block">{f.n}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
