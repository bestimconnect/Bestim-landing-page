import { Reveal } from "@/components/Motion";
import type { Dictionary } from "@/lib/i18n";

// A plain strip of four promises, hairlines only.
export function Trust({ dict }: { dict: Dictionary }) {
  const t = dict.trust;
  return (
    <section className="px-4 pt-20 md:pt-32">
      <Reveal className="mx-auto max-w-6xl border-t border-line pt-8">
        <h2 className="text-[2rem] leading-[1.2] font-extrabold md:text-[2.5rem] rtl:leading-[1.35]">{t.title}</h2>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-4 md:gap-10">
          {t.items.map((x) => (
            <li key={x} className="text-lg leading-8">{x}</li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
