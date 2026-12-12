import type { Dictionary } from "@/lib/i18n";

// Three plain numbers the database and the app back up.
export function Numbers({ dict }: { dict: Dictionary }) {
  return (
    <section className="px-4 pt-24 md:pt-36">
      <dl className="mx-auto grid max-w-6xl gap-8 border-y border-line py-10 md:grid-cols-3 md:gap-12 md:py-12">
        {dict.company.facts.map((f) => (
          <div key={f.label} className="flex flex-col-reverse">
            <dt className="mt-3 text-lg text-muted md:text-xl">{f.label}</dt>
            <dd dir="ltr" className="text-start text-[4rem] leading-none font-light md:text-[5.5rem]">{f.n}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
