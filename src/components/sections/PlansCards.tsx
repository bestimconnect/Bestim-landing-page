"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/Motion";

export type PlanCard = {
  id: string; name: string; desc: string; popular: boolean;
  sale: { monthly: number | null; yearly: number | null; ends: string; name: string } | null;
  monthly: number | null; yearly: number | null; caption: string; lines: string[];
};
type Labels = { free: string; perMonth: string; perYear: string; popular: string; monthly: string; yearly: string; save: string; off: string; until: string; soon: string; cta: string };

const fmt = (n: number) => n.toLocaleString("en-US");

// Plan cards with a monthly / yearly switch (decisions Q121). The switch only shows when a paid plan has both prices.
export function PlansCards({ cards, href, l }: { cards: PlanCard[]; href: string; l: Labels }) {
  const canSwitch = cards.some((c) => c.monthly && c.yearly != null);
  const [yearly, setYearly] = useState(canSwitch);
  const on = canSwitch && yearly;

  const price = (c: PlanCard) => {
    if (c.monthly === 0) return <span className="text-5xl font-light">{l.free}</span>;
    if (c.monthly == null) return <span className="inline-block rounded-full bg-lime px-4 py-1.5 text-sm font-semibold text-ink">{l.soon}</span>;
    const was = on && c.yearly != null ? c.yearly : c.monthly;
    const s = on && c.yearly != null ? c.sale?.yearly : c.sale?.monthly;
    const sale = s != null && s > 0 && s < was ? s : null; // same rule as the app: floor((price - sale) / price * 100)
    const off = sale ? Math.floor(((was - sale) / was) * 100) : 0;
    const n = sale ?? was;
    const cut = c.yearly != null ? Math.round(100 - (c.yearly / (c.monthly * 12)) * 100) : 0;
    return (
      <>
        <span className="text-5xl font-light" dir="ltr">{fmt(n)}</span>
        <span className="ms-2 text-base opacity-65">{on && c.yearly != null ? l.perYear : l.perMonth}</span>
        {sale && (
          <span className="mt-2 block text-sm">
            <span className="line-through opacity-65" dir="ltr">{fmt(was)}</span>
            {off > 0 && <span className="ms-2 rounded-full bg-lime px-2.5 py-0.5 text-xs font-semibold text-ink">{l.off.replace("{n}", String(off))}</span>}
            <span className="ms-2 opacity-65">{[c.sale?.name, l.until.replace("{date}", c.sale!.ends)].filter(Boolean).join(" · ")}</span>
          </span>
        )}
        {on && cut > 0 && <span className="ms-3 rounded-full bg-lime px-2.5 py-0.5 align-middle text-xs font-semibold text-ink">{l.save.replace("{n}", String(cut))}</span>}
      </>
    );
  };

  return (
    <>
      {canSwitch && (
        <div className="mt-8 flex items-center justify-center gap-4 text-[15px] font-medium">
          <span className={on ? "text-muted" : "text-ink"}>{l.monthly}</span>
          <button
            type="button"
            role="switch"
            aria-checked={on}
            aria-label={`${l.monthly} / ${l.yearly}`}
            onClick={() => setYearly(!yearly)}
            className="relative h-8 w-14 rounded-full bg-ink transition-colors"
          >
            <span
              className="absolute top-1 size-6 rounded-full bg-lime transition-[inset-inline-start] duration-200"
              style={{ insetInlineStart: on ? "calc(100% - 1.75rem)" : "0.25rem" }}
            />
          </button>
          <span className={on ? "text-ink" : "text-muted"}>{l.yearly}</span>
        </div>
      )}
      <div className={`mt-8 grid items-stretch gap-4 ${cards.length === 1 ? "mx-auto max-w-md" : cards.length === 2 ? "mx-auto max-w-3xl md:grid-cols-2" : "md:grid-cols-3"}`}>
        {cards.map((c, i) => {
          const dark = c.popular;
          return (
            <Reveal key={c.id} delay={i * 0.08} className="h-full">
              <article className={`relative flex h-full flex-col gap-6 rounded-[1.75rem] p-8 ${dark ? "bg-lime text-ink shadow-float md:-translate-y-4" : "border border-line bg-card"}`}>
                {dark && <span className="absolute end-6 top-6 rounded-full bg-ink px-3 py-1 text-xs font-semibold text-lime">{l.popular}</span>}
                <h3 className="pe-28 text-2xl font-extrabold">{c.name}</h3>
                <p className={`min-h-12 text-[15px] leading-6 ${dark ? "" : "text-muted"}`}>{c.desc}</p>
                <p>{price(c)}</p>
                <div>
                  <p className="mb-4 font-semibold">{c.caption}</p>
                  <ul className="space-y-3">
                    {c.lines.map((line) => (
                      <li key={line} className="flex items-start gap-3">
                        <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${dark ? "bg-ink text-lime" : "bg-ok text-white"}`}>
                          <Check className="size-3" strokeWidth={3} />
                        </span>
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={href}
                  className={`mt-auto flex h-14 items-center justify-center rounded-full font-semibold transition-colors ${dark ? "bg-ink text-paper" : "border border-ink text-ink hover:bg-ink hover:text-paper"}`}
                >
                  {l.cta}
                </Link>
              </article>
            </Reveal>
          );
        })}
      </div>
    </>
  );
}
