import { Eyebrow } from "@/components/SectionHeading";

// Title block at the top of every inner page. CSS only, so it shows before JavaScript loads.
export function PageHead({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return (
    <section className="px-4 pt-32 pb-16 md:pt-40 md:pb-20">
      <div className="mx-auto max-w-6xl animate-rise">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-3 max-w-[14em] text-balance text-[2.5rem] leading-[1.2] font-extrabold md:text-[4.5rem] rtl:leading-[1.35]">{title}</h1>
        <p className="mt-6 max-w-[30em] text-lg leading-8 text-muted md:text-2xl md:leading-10">{body}</p>
      </div>
    </section>
  );
}
