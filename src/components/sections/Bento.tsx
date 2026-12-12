import { Reveal } from "@/components/Motion";
import { Phone } from "@/components/Phone";
import { SectionHeading } from "@/components/SectionHeading";
import type { Dictionary, Locale } from "@/lib/i18n";
import { screen, type ScreenName } from "@/screens";

const tile = "flex h-full flex-col overflow-hidden rounded-[2rem] border p-7 md:min-h-[24rem] md:p-8";

// A phone peeking up from the bottom edge of a tile.
function Peek({ lang, name, alt }: { lang: Locale; name: ScreenName; alt: string }) {
  return (
    <div className="-mb-7 mt-auto h-56 overflow-hidden pt-6 md:-mb-8">
      <Phone src={screen(lang, name)} alt={alt} className="mx-auto w-48" />
    </div>
  );
}

// "Trust": why the history can be relied on. Five tiles on a six-column grid.
export function Bento({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.bento;
  const text = (k: "deleted" | "share" | "passport" | "offline", light = false) => (
    <>
      <h3 className="text-2xl leading-snug font-extrabold">{t[k].title}</h3>
      <p className={`mt-2 max-w-[20em] leading-7 ${light ? "text-paper opacity-75" : "text-muted"}`}>{t[k].body}</p>
    </>
  );
  return (
    <section className="px-4 pt-20 md:pt-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading eyebrow={t.eyebrow} title={t.title} />
        </Reveal>
        <div className="mt-10 grid gap-4 md:mt-12 md:grid-cols-6">
          <Reveal className="md:col-span-4">
            <div className={`${tile} border-lime bg-lime`}>
              <h3 className="text-2xl leading-snug font-extrabold">{t.fix.title}</h3>
              <p className="mt-2 max-w-[26em] leading-7">{t.fix.body}</p>
              <div className="mt-8 grid gap-2 md:mt-auto">
                <div className="flex items-center justify-between rounded-2xl bg-ink/[0.07] px-5 py-3">
                  <span className="opacity-70">{t.fix.before}</span>
                  <span dir="ltr" className="text-xl font-medium line-through opacity-70">{t.fix.beforeValue}</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl bg-panel px-5 py-3 font-bold text-lime">
                  <span>{t.fix.after}</span>
                  <span dir="ltr" className="text-xl">{t.fix.afterValue}</span>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="md:col-span-2">
            <div className={`${tile} border-line bg-card`}>
              {text("deleted")}
              <Peek lang={lang} name="deleted" alt={t.deleted.alt} />
            </div>
          </Reveal>
          <Reveal className="md:col-span-2">
            <div className={`${tile} border-panel bg-panel text-paper`}>
              {text("share", true)}
              <Peek lang={lang} name="share" alt={t.share.alt} />
            </div>
          </Reveal>
          <Reveal delay={0.08} className="md:col-span-2">
            <div className={`${tile} border-line bg-card`}>
              {text("passport")}
              <Peek lang={lang} name="passport" alt={t.passport.alt} />
            </div>
          </Reveal>
          <Reveal delay={0.16} className="md:col-span-2">
            <div className={`${tile} border-line bg-card`}>
              {text("offline")}
              <ul className="mt-8 flex flex-wrap gap-2 md:mt-auto">
                {t.offline.chips.map((c) => (
                  <li key={c} className="rounded-full border border-ink/30 px-4 py-1 text-sm">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
