import { BellRing, NotebookPen, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/Motion";
import { SectionHeading } from "@/components/SectionHeading";
import type { Dictionary, Locale } from "@/lib/i18n";
import { screen, type ScreenName } from "@/screens";

// Three answers on a hairline rail, then the app inside a lime frame.
const icons = [NotebookPen, BellRing, ShieldCheck];
const shots: ScreenName[] = ["expenses", "home", "health"];

export function Solve({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.solve;
  return (
    <section className="px-4 pt-24 md:pt-32">
      <div className="mx-auto max-w-5xl">
        <Reveal><SectionHeading eyebrow={t.eyebrow} title={t.title} /></Reveal>
        <ul className="mt-12 grid border-t border-line md:grid-cols-3">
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
        <Reveal className="mt-4 flex h-[24rem] justify-center gap-4 overflow-hidden rounded-t-[2.5rem] px-6 pt-12 [background:linear-gradient(to_bottom,#d3f53d,#e9fa9f_60%,transparent)] md:h-[32rem] md:gap-8">
          {shots.map((n, i) => (
            <div key={n} className={`h-fit w-64 shrink-0 overflow-hidden rounded-[2.25rem] border-[6px] border-ink bg-card shadow-float ${i === 1 ? "" : "mt-12 hidden sm:block"}`}>
              <Image src={screen(lang, n)} alt="" sizes="260px" className="block h-auto w-full" />
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
