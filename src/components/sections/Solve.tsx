import { BellRing, NotebookPen, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/Motion";
import { SectionHeading } from "@/components/SectionHeading";
import type { Dictionary } from "@/lib/i18n";

// Three answers on a hairline rail. No screens here: the hero above already shows them.
const icons = [NotebookPen, BellRing, ShieldCheck];

export function Solve({ dict }: { dict: Dictionary }) {
  const t = dict.solve;
  return (
    <section className="px-4 pt-24 md:pt-32">
      <div className="mx-auto max-w-5xl">
        <Reveal><SectionHeading eyebrow={t.eyebrow} title={t.title} /></Reveal>
        <ul className="mt-12 grid border-y border-line md:grid-cols-3">
          {t.items.map((x, i) => {
            const Icon = icons[i];
            return (
              <li key={x} className="relative border-line px-6 py-7 md:border-s md:last:border-e">
                <span aria-hidden className="absolute -start-2 -top-2 hidden size-4 rounded-full bg-card shadow-float md:block" />
                <Icon aria-hidden className="size-6 text-ok" />
                <p className="mt-4 max-w-[18em] leading-7 text-muted">{x}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
