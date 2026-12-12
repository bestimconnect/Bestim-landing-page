import { ArrowUpLeft, ArrowUpRight, Check } from "lucide-react";
import { Art } from "@/components/art/Art";
import { Reveal } from "@/components/Motion";
import type { Dictionary, Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

// A short band for workshops and fleet owners: the one place the page mentions Bestim Connect.
export function Fleets({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const c = dict.connect;
  const Arrow = lang === "ar" ? ArrowUpLeft : ArrowUpRight;
  return (
    <section id="business" className="scroll-mt-28 px-4 pt-20 md:pt-32">
      <Reveal className="mx-auto grid max-w-6xl gap-10 rounded-[2rem] bg-panel p-8 text-onpanel md:grid-cols-[1.2fr_1fr] md:gap-16 md:rounded-[2.75rem] md:p-16">
        <div>
          <p className="text-sm font-bold text-lime">{c.eyebrow}</p>
          <h2 className="mt-3 text-balance text-[2rem] leading-[1.2] font-extrabold md:text-[3rem] rtl:leading-[1.35]">{c.title}</h2>
          <p className="mt-4 max-w-[28em] text-lg leading-8 opacity-80">{c.body}</p>
          <a
            href={site.connectUrl}
            target="_blank"
            rel="noopener"
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-lime px-6 font-semibold text-ink transition-transform hover:-translate-y-0.5"
          >
            {c.cta}
            <Arrow className="size-5" aria-hidden />
          </a>
        </div>
        <ul className="space-y-5 self-center text-lg md:text-xl">
          {c.points.map((p) => (
            <li key={p} className="flex items-start gap-3 border-b border-white/15 pb-5 last:border-0">
              <Check className="mt-1.5 size-5 shrink-0 text-lime" strokeWidth={3} aria-hidden />
              {p}
            </li>
          ))}
        </ul>
        <Art name="fleets" className="aspect-[16/5] w-full border-paper/30 text-paper md:col-span-2" />
      </Reveal>
    </section>
  );
}
