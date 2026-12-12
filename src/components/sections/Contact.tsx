import { Eyebrow } from "@/components/SectionHeading";
import type { Dictionary } from "@/lib/i18n";
import { site } from "@/lib/site";

export function Contact({ dict }: { dict: Dictionary }) {
  const t = dict.contact;
  return (
    <section id="contact" className="scroll-mt-28 px-4 pt-24 md:pt-36">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        <Eyebrow>{t.eyebrow}</Eyebrow>
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <p className="text-muted">{t.address}</p>
            <p className="mt-2 text-2xl leading-relaxed font-bold">{dict.footer.address}</p>
          </div>
          <div>
            <p className="text-muted">{t.email}</p>
            <a href={`mailto:${site.email}`} dir="ltr" className="mt-2 inline-block text-start text-2xl font-bold underline underline-offset-4">{site.email}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
