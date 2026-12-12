import type { Dictionary } from "@/lib/i18n";

// Four full-width blocks right under the hero: what Bestim does. Calm colours, rings as the only pattern.
const looks = ["bg-lime text-ink", "bg-panel text-paper", "bg-card text-ink", "bg-[#d6ded2] text-ink"];

export function Blocks({ dict }: { dict: Dictionary }) {
  return (
    <section aria-label={dict.what.title} className="grid md:grid-cols-4">
      {dict.what.items.map((x, i) => (
        <div key={x.title} className={`relative flex min-h-72 flex-col justify-between overflow-hidden p-8 md:min-h-[27.5rem] ${looks[i]}`}>
          <svg aria-hidden viewBox="0 0 260 260" className="absolute -end-20 -top-20 size-64" fill="none" stroke="currentColor" strokeOpacity="0.16" strokeWidth="2">
            <circle cx="130" cy="130" r="120" />
            <circle cx="130" cy="130" r="80" />
            <circle cx="130" cy="130" r="40" />
          </svg>
          <p dir="ltr" className="relative text-start text-6xl leading-none font-light">{String(i + 1).padStart(2, "0")}</p>
          <div className="relative">
            <h2 className="text-4xl font-extrabold">{x.title}</h2>
            <p className="mt-3 text-xl leading-8">{x.body}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
