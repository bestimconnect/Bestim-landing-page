import { Tile } from "@/components/art/Ui";
import { Eyebrow } from "@/components/SectionHeading";

// Dotted panel at the top of every inner page. CSS only, so it shows before JavaScript loads.
export function PageHead({ eyebrow, title, body, children }: { eyebrow?: string; title: string; body: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section className="px-3 pb-12">
      <div className="dots relative overflow-hidden rounded-b-[2.5rem] border border-t-0 border-line px-4 pt-32 pb-16 text-center md:pt-40 md:pb-24">
        <Tile className="absolute start-10 top-12 hidden -rotate-12 md:grid"><span className="size-8 rounded-lg bg-lime" /></Tile>
        <Tile className="absolute end-12 bottom-10 hidden rotate-12 md:grid"><span className="size-8 rounded-full bg-ink" /></Tile>
        <div className="animate-rise">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className="mx-auto mt-6 max-w-[14em] text-balance text-[2.5rem] leading-[1.2] font-bold md:text-[4.25rem] rtl:leading-[1.4]">{title}</h1>
          <p className="mx-auto mt-5 max-w-[32em] text-lg leading-8 text-muted">{body}</p>
          {children}
        </div>
      </div>
    </section>
  );
}
