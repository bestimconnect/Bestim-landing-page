import { Building2, Car, Wrench } from "lucide-react";
import { Reveal } from "@/components/Motion";
import { SectionHeading } from "@/components/SectionHeading";
import { SectionLink } from "@/components/SectionLink";
import type { Dictionary } from "@/lib/i18n";
import { site } from "@/lib/site";

// The company: who we are, three numbers, who we serve. The only place the site points to Bestim Connect.
const icons = [Car, Wrench, Building2];

export function Company({ dict }: { dict: Dictionary }) {
  const t = dict.company;
  return (
    <section id="about" className="scroll-mt-28 px-4 pt-24 md:pt-32">
      <div className="mx-auto max-w-5xl">
        <Reveal><SectionHeading eyebrow={t.eyebrow} title={dict.serve.title} body={t.body[0]} /></Reveal>
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {dict.serve.items.map((x, i) => {
            const Icon = icons[i];
            return (
              <li key={x.title} className="rounded-[2rem] border border-line bg-card p-7 text-center">
                <span aria-hidden className="mx-auto grid size-16 -rotate-3 place-items-center rounded-2xl bg-card shadow-float"><Icon className="size-7" /></span>
                <h3 className="mt-6 text-2xl font-bold">{x.title}</h3>
                <p className="mt-2 leading-7 text-muted">{x.body}</p>
              </li>
            );
          })}
        </ul>
        <dl className="mt-4 grid rounded-[2rem] border border-line bg-card md:grid-cols-3">
          {t.facts.map((f) => (
            <div key={f.label} className="flex flex-col-reverse items-center px-4 py-8 text-center">
              <dt className="mt-2 text-muted">{f.label}</dt>
              <dd dir="ltr" className="text-6xl font-semibold">{f.n}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 text-center"><SectionLink href={site.connectUrl} external>{dict.connect.cta}</SectionLink></p>
      </div>
    </section>
  );
}
