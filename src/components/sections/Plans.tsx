import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Motion";
import { SectionHeading } from "@/components/SectionHeading";
import type { Dictionary, Locale } from "@/lib/i18n";
import { getPlans, planLines } from "@/lib/plans";
import { site } from "@/lib/site";
import { PlansCards, type PlanCard } from "./PlansCards";

// Plan cards (decisions Q121). Names, prices, the badge and every line come from the plans table, so the dashboard controls them.
// A paid plan without a price says "Coming soon" (the store-badge wording); price 0 = free.
export async function Plans({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const plans = await getPlans();
  const t = dict.plans;
  const c = dict.connect;
  const Arrow = lang === "ar" ? ArrowUpLeft : ArrowUpRight;
  const ar = lang === "ar";
  const name = (i: number) => (ar ? plans[i].name_ar : plans[i].name_en);
  const cards: PlanCard[] = plans.map((p, i) => {
    const lines = planLines(t, p, plans[i - 1]);
    return {
      id: p.id, name: name(i), desc: ar ? p.desc_ar : p.desc_en, popular: p.is_popular,
      monthly: p.price_monthly, yearly: p.price_yearly,
      caption: i > 0 ? t[lines.length ? "everything" : "same"].replace("{plan}", name(i - 1)) : t.includes,
      lines,
    };
  });
  const l = { free: t.free, perMonth: t.perMonth, perYear: t.perYear, popular: t.popular, monthly: t.monthly, yearly: t.yearly, save: t.save, soon: dict.store.soon, cta: dict.nav.download };

  return (
    <section id="plans" className="px-4 pt-20 md:pt-32">
      <div className="mx-auto max-w-6xl">
        {/* No plans (table empty or unreachable): only the Bestim Connect card shows. */}
        {plans.length > 0 && (
          <>
            <Reveal>
              <SectionHeading eyebrow={t.eyebrow} title={t.title} body={t.body} />
            </Reveal>
            <PlansCards cards={cards} href={`/${lang}#download`} l={l} />
          </>
        )}
        {/* The B2B card: sends workshops and fleet owners to bestim-connect.com. */}
        <Reveal>
          <div
            id="business"
            className="mt-4 flex scroll-mt-28 flex-wrap items-center justify-between gap-6 rounded-[2rem] bg-card p-7 md:p-10"
          >
            <div className="max-w-[36em]">
              <p className="text-sm font-bold">{c.eyebrow}</p>
              <h3 className="mt-1 text-2xl leading-snug font-extrabold">{c.title}</h3>
              <p className="mt-2 leading-7 text-muted">{c.body}</p>
            </div>
            <a
              href={site.connectUrl}
              target="_blank"
              rel="noopener"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-ink px-6 font-semibold transition-colors hover:bg-ink hover:text-paper"
            >
              {c.cta}
              <Arrow className="size-5" aria-hidden />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
