"use client";

import { useInView, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Phone } from "@/components/Phone";
import { SectionHeading } from "@/components/SectionHeading";
import type { Dictionary, Locale } from "@/lib/i18n";
import { screen } from "@/screens";

// Same order as dict.features.tabs.
const shots = ["voice", "add", "health", "expenses"] as const;
const STEP_MS = 6000; // keep in step with --animate-progress in globals.css

// Four feature cards beside one phone. They play by themselves while the section is on
// screen (not with reduced motion), and a tap on a card jumps to it.
export function FeatureTabs({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.features;
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const inView = useInView(ref, { amount: 0.4 });
  const reduced = useReducedMotion();
  const playing = inView && !reduced;

  // Restarts whenever the card changes, so a tap gets a full turn before moving on.
  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % shots.length), STEP_MS);
    return () => clearTimeout(id);
  }, [playing, active]);

  return (
    <section id="features" ref={ref} className="px-4 pt-20 md:pt-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} />
        <div className="mt-10 grid gap-6 md:mt-12 md:grid-cols-2 md:gap-8">
          <div className="flex flex-col justify-center gap-3">
            {t.tabs.map((tab, i) => {
              const on = active === i;
              return (
                <button
                  key={tab.title}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={on}
                  className={`relative cursor-pointer overflow-hidden rounded-3xl border px-6 py-5 text-start transition-colors duration-300 md:px-7 ${
                    on ? "border-ink bg-card" : "border-line hover:bg-card/60"
                  }`}
                >
                  <span className="block text-xl font-extrabold md:text-[1.4rem]">{tab.title}</span>
                  <span
                    className={`grid transition-[grid-template-rows,opacity] duration-500 motion-reduce:transition-none ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                  >
                    <span className="overflow-hidden">
                      <span className="block pt-2 leading-7 text-muted">{tab.body}</span>
                    </span>
                  </span>
                  {on && playing && (
                    <span className="absolute inset-x-0 bottom-0 h-[3px] origin-left animate-progress bg-lime rtl:origin-right" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Phones: the screen sits above the cards. */}
          <div className="relative -order-1 h-[30rem] overflow-hidden rounded-[2rem] bg-card md:order-none md:h-[38rem] md:rounded-[2.5rem]">
            <div className="absolute inset-x-0 top-8 mx-auto w-60 md:top-11 md:w-72">
            <Phone>
              {shots.map((name, i) => (
                <Image
                  key={name}
                  src={screen(lang, name)}
                  alt={active === i ? t.tabs[i].alt : ""}
                  fill
                  sizes="300px"
                  className={`object-cover transition-[opacity,translate] duration-700 motion-reduce:transition-none ${active === i ? "" : "translate-y-6 opacity-0"}`}
                />
              ))}
            </Phone>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
