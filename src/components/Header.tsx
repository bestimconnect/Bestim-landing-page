"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { LangSwitch } from "./LangSwitch";

// At the top of a page: a notch hanging from the screen edge, like a MacBook's.
// Once scrolled it detaches into a floating pill, like a Dynamic Island.
export function Header({ lang, nav }: { lang: Locale; nav: Dictionary["nav"] }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // The menu (phones only) remembers the page it was opened on, so it closes by itself after navigating.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const island = scrolled || open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [["", nav.homeLink], ["/solutions", nav.solutions], ["/app", nav.app], ["/pricing", nav.plans]].map(([path, label]) => ({
    href: `/${lang}${path}`,
    label,
    active: pathname === `/${lang}${path}`,
  }));

  // The two inward curves that join the notch to the screen edge.
  const shoulder = (side: string) => (
    <span
      aria-hidden
      className={`absolute top-0 size-5 transition-opacity duration-300 ${side} ${island ? "opacity-0" : ""}`}
      style={{ background: "radial-gradient(circle at 0 100%, transparent 1.25rem, var(--color-ink) 1.27rem)" }}
    />
  );

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center">
      <nav
        className={`pointer-events-auto relative bg-ink text-paper transition-[margin,width,border-radius,box-shadow] duration-500 ease-[cubic-bezier(0.32,1.25,0.5,1)] motion-reduce:transition-none ${
          island
            ? "mt-3 w-[min(42rem,calc(100%-1.5rem))] rounded-[1.75rem] shadow-float"
            : "mt-0 w-[min(50rem,calc(100%-2.5rem))] rounded-t-none rounded-b-[1.75rem]"
        }`}
      >
        {shoulder("-start-5 rtl:-scale-x-100")}
        {shoulder("-end-5 ltr:-scale-x-100")}
        <div className={`flex items-center justify-between gap-3 ps-5 pe-2 transition-[height] duration-500 ${island ? "h-14" : "h-16"}`}>
          <Link href={`/${lang}`} aria-label={nav.home} className="shrink-0">
            <Image src="/brand/logo-word-inverse.png" alt="Bestim" width={900} height={198} priority className="h-5 w-auto md:h-6" />
          </Link>
          <ul className="hidden items-center gap-1 text-[15px] md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={l.active ? "page" : undefined}
                  className={`whitespace-nowrap rounded-full px-3 py-2 transition-colors hover:bg-panel ${l.active ? "bg-panel text-lime" : ""}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-1 whitespace-nowrap">
            <LangSwitch className="hidden rounded-full px-3 py-2 text-sm font-medium transition-colors hover:bg-panel md:block" />
            <Link href={`${pathname}#download`} className="rounded-full bg-lime px-4 py-2 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5">
              {nav.download}
            </Link>
            <button
              type="button"
              aria-label={nav.menu}
              aria-expanded={open}
              onClick={() => setOpenOn(open ? null : pathname)}
              className="grid size-10 place-items-center rounded-full md:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
        {open && (
          <ul className="space-y-1 px-3 pb-3 md:hidden">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpenOn(null)} className={`block rounded-2xl px-4 py-3 ${l.active ? "bg-panel text-lime" : ""}`}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <LangSwitch className="block rounded-2xl px-4 py-3 font-medium" />
            </li>
          </ul>
        )}
      </nav>
    </header>
  );
}
