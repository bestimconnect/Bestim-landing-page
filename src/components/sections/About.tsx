import { Reveal } from "@/components/Motion";
import { Eyebrow } from "@/components/SectionHeading";
import type { Dictionary } from "@/lib/i18n";

// Who we are, as one large statement.
export function About({ dict }: { dict: Dictionary }) {
  const t = dict.company;
  return (
    <section id="about" className="scroll-mt-28 px-4 pt-24 md:pt-36">
      <Reveal className="mx-auto grid max-w-6xl gap-6 md:grid-cols-[0.5fr_1.5fr] md:gap-16">
        <Eyebrow>{t.eyebrow}</Eyebrow>
        <div>
          <p className="text-balance text-[1.75rem] leading-[1.6] font-bold md:text-[2.5rem]">{t.body[0]}</p>
          <p className="mt-6 max-w-[34em] text-lg leading-9 text-muted md:text-[1.4rem]">{t.body[1]}</p>
        </div>
      </Reveal>
    </section>
  );
}
