import { Expenses, Health, Share, Voice } from "@/components/art/Ui";
import { Reveal } from "@/components/Motion";
import { SectionHeading } from "@/components/SectionHeading";
import type { Dictionary } from "@/lib/i18n";

// Feature bento: a piece of the app on top, one line under it.
export function Keep({ dict }: { dict: Dictionary }) {
  const t = dict.keep;
  const art = [<Voice key="v" dict={dict} />, <Health key="h" dict={dict} />, <Expenses key="e" dict={dict} />, <Share key="s" dict={dict} />];
  const spans = ["md:col-span-2", "md:col-span-3", "md:col-span-3", "md:col-span-2"];
  return (
    <section className="px-3 pt-24 md:pt-32">
      <div className="mx-auto max-w-6xl rounded-[2.5rem] border border-line bg-[#fbfbfa] px-4 py-16 md:px-10">
        <Reveal><SectionHeading eyebrow={t.eyebrow} title={t.title} body={t.body} /></Reveal>
        <ul className="mt-12 grid gap-4 md:grid-cols-5">
          {t.items.map((x, i) => (
            <li key={x.title} className={`min-w-0 ${spans[i]}`}>
              <Reveal delay={(i % 2) * 0.08} className="flex h-full flex-col items-center rounded-[2rem] border border-line bg-card px-6 pt-8 pb-8 text-center">
                <div aria-hidden className="flex min-h-56 w-full flex-1 items-center justify-center">{art[i]}</div>
                <h3 className="mt-6 text-2xl font-bold">{x.title}</h3>
                <p className="mt-2 leading-7 text-muted">{x.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center text-muted">{t.more}</p>
      </div>
    </section>
  );
}
