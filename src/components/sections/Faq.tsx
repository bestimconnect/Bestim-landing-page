import { Plus } from "lucide-react";
import { Reveal } from "@/components/Motion";
import { SectionHeading } from "@/components/SectionHeading";
import type { Dictionary } from "@/lib/i18n";
import { site } from "@/lib/site";

// Native <details>: opens and closes without any JavaScript.
export function Faq({ dict, items }: { dict: Dictionary; items?: { q: string; a: string }[] }) {
  const t = dict.faq;
  return (
    <section id="faq" className="px-4 pt-20 md:pt-32">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        <Reveal>
          <SectionHeading eyebrow={t.eyebrow} title={t.title} />
          <p className="mt-5 leading-7 text-muted">
            {t.more}{" "}
            <a href={`mailto:${site.email}`} dir="ltr" className="inline-block font-semibold text-ink underline underline-offset-4">
              {site.email}
            </a>
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          {(items ?? t.items).map((item) => (
            <details key={item.q} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-bold [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus
                  aria-hidden
                  className="size-5 shrink-0 text-muted transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                />
              </summary>
              <p className="pb-6 leading-8 text-muted">{item.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
