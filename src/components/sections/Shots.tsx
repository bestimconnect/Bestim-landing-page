import Image from "next/image";
import { screen, type ScreenName } from "@/screens";
import type { Dictionary, Locale } from "@/lib/i18n";

// Six small screens on a staggered line, each with a number and a short label. Not a showcase: a timeline.
const names: ScreenName[] = ["voice", "add", "health", "reminders", "expenses", "share"];

export function Shots({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <section className="px-4">
      <ol className="mx-auto flex max-w-6xl justify-between gap-4 overflow-x-auto border-y border-line pt-14 pb-8">
        {names.map((n, i) => (
          <li key={n} className={`flex shrink-0 flex-col items-center gap-3.5 ${i % 2 ? "mt-14" : ""}`}>
            <div className="w-32 overflow-hidden rounded-[1.6rem] border-[5px] border-ink bg-card md:w-40">
              <Image src={screen(lang, n)} alt="" className="block h-auto w-full" sizes="160px" />
            </div>
            <p className="text-base font-bold">
              <span dir="ltr" className="me-2 text-muted">{i + 1}</span>
              {dict.appPage.shots[i]}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
