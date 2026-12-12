import { SectionLink } from "@/components/SectionLink";
import type { Dictionary, Locale } from "@/lib/i18n";

export function RefundNote({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.refund;
  return (
    <section className="px-4 pt-6">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-5 rounded-[1.75rem] border border-line p-8 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-extrabold">{t.title}</h2>
          <p className="mt-2 max-w-[40em] text-lg leading-8 text-muted">{t.body}</p>
        </div>
        <SectionLink href={`/${lang}/refund`}>{t.link}</SectionLink>
      </div>
    </section>
  );
}
