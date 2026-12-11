import { Reveal } from "@/components/Motion";
import { Phone } from "@/components/Phone";
import { StoreBadges } from "@/components/StoreBadges";
import type { Dictionary, Locale } from "@/lib/i18n";
import { screen } from "@/screens";

// The closing call to action on a lime panel: where every "Get the app" button lands.
export function DownloadBand({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.cta;
  return (
    <section id="download" className="scroll-mt-28 px-4 pt-20 md:pt-32">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[2rem] bg-lime md:min-h-[28rem] md:grid-cols-[1.1fr_0.9fr] md:rounded-[2.75rem]">
        <Reveal className="self-center px-6 pt-10 md:px-14 md:py-16">
          <h2 className="text-balance text-[2rem] leading-[1.2] font-extrabold md:text-[3.25rem] rtl:leading-[1.35]">{t.title}</h2>
          <p className="mt-4 text-lg leading-8 md:text-xl">{t.body}</p>
          <StoreBadges dict={dict} className="mt-10" />
        </Reveal>
        <div className="relative h-80 md:h-auto">
          <div className="absolute inset-x-0 -bottom-24 mx-auto w-52 md:w-64">
            <Phone src={screen(lang, "home")} alt={t.alt} />
          </div>
        </div>
      </div>
    </section>
  );
}
