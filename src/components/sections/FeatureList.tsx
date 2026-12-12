import type { Dictionary } from "@/lib/i18n";

// Hairline rows: number, title, one sentence.
export function FeatureList({ dict }: { dict: Dictionary }) {
  return (
    <section className="px-4 pt-24 md:pt-32">
      <ol className="mx-auto max-w-6xl border-t border-ink">
        {dict.appPage.features.map((f, i) => (
          <li key={f.title} className="grid gap-2 border-b border-line py-7 md:grid-cols-[5rem_1fr_1.1fr] md:items-baseline md:gap-6">
            <span dir="ltr" className="text-start text-xl font-light text-muted">{String(i + 1).padStart(2, "0")}</span>
            <h2 className="text-2xl font-extrabold md:text-3xl">{f.title}</h2>
            <p className="text-lg leading-8 text-muted md:text-xl">{f.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
