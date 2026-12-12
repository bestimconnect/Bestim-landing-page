"use client";

import { ChevronRight, Globe, Link2, Mail, MessageCircle, Phone, QrCode, Share2, Smartphone, UserPlus, X } from "lucide-react";
import { useState } from "react";
import { type Card, pictureUrl } from "@/lib/card";
import type { Dictionary, Locale } from "@/lib/i18n";

type Props = {
  lang: Locale;
  card: Card;
  text: { name: string; title: string; about: string; app: string };
  extra: { label: string; url: string }[];
  t: Dictionary["card"];
};
type Row = { href: string; icon: React.ReactNode; label: string; sub?: string };

const circle = "flex shrink-0 items-center justify-center rounded-full bg-card shadow-float";
const face = "absolute inset-0 rounded-3xl backface-hidden shadow-[0_18px_36px_-14px_rgba(0,0,0,0.35)]";
const host = (url: string) => url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");
// Pictures uploaded in the dashboard come straight from storage.
const pic = (path: string, fallback: string) => (path ? pictureUrl(path) : fallback);

const Waves = ({ className }: { className: string }) => (
  <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className={`card-waves ${className}`}>
    <path d="M6 8.3a6 6 0 0 1 0 7.4" />
    <path d="M9.5 6a10 10 0 0 1 0 12" />
    <path d="M13 4a14 14 0 0 1 0 16" />
  </svg>
);

export function CardView({ lang, card, text, extra, t }: Props) {
  const [tab, setTab] = useState<"contact" | "about" | "links">("contact");
  const [back, setBack] = useState(false);
  const [qr, setQr] = useState(false);
  const ic = "size-[18px]";

  const contact: Row[] = [
    card.phone && { href: `tel:${card.phone.replace(/ /g, "")}`, icon: <Phone className={ic} />, label: t.call, sub: card.phone },
    card.whatsapp && { href: `https://wa.me/${card.whatsapp}`, icon: <MessageCircle className={ic} />, label: t.whatsapp, sub: t.message },
    card.email && { href: `mailto:${card.email}`, icon: <Mail className={ic} />, label: t.email, sub: card.email },
    card.website && { href: card.website, icon: <Globe className={ic} />, label: t.website, sub: host(card.website) },
  ].filter((r) => !!r);
  const links: Row[] = [
    card.linkedin && { href: card.linkedin, icon: <Link2 className={ic} />, label: "LinkedIn" },
    card.instagram && { href: card.instagram, icon: <Link2 className={ic} />, label: "Instagram" },
    ...extra.map((l) => ({ href: l.url, icon: <Link2 className={ic} />, label: l.label, sub: host(l.url) })),
    card.website && { href: card.website, icon: <Smartphone className={ic} />, label: t.theApp, sub: host(card.website) },
  ].filter((r) => !!r);

  const share = () => {
    const data = { title: text.name, url: location.href };
    if (navigator.share) navigator.share(data).catch(() => {});
    else navigator.clipboard?.writeText(location.href);
  };

  const list = (rows: Row[]) => (
    <ul className="divide-y divide-line rounded-3xl bg-card py-1 shadow-float">
      {rows.map((r) => (
        <li key={r.label + r.href}>
          <a href={r.href} className="flex min-h-11 items-center gap-3 px-4 py-2.5">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#ebebe8]">{r.icon}</span>
            <span className="flex-1 text-[15px]">{r.label}</span>
            {r.sub && <span dir="ltr" className="min-w-0 truncate text-[13px] text-muted">{r.sub}</span>}
            <ChevronRight aria-hidden className="size-4 shrink-0 text-muted rtl:rotate-180" />
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <main lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className="mx-auto flex min-h-dvh max-w-[430px] flex-col gap-4 px-5 pt-[max(20px,env(safe-area-inset-top))] pb-[calc(24px+env(safe-area-inset-bottom))] text-start">
      <div className="flex items-center gap-2.5">
        <span className="flex-1 text-[17px] font-medium">{t.pageTitle}</span>
        <a href={lang === "ar" ? "/card" : "/card?lang=ar"} className={`${circle} h-[42px] px-4 text-sm font-medium`}>{t.otherLanguage}</a>
        <button type="button" onClick={share} aria-label={t.share} className={`${circle} size-[42px]`}><Share2 className="size-5" /></button>
      </div>

      <div className="card-arrive relative h-[218px] shrink-0 perspective-[1000px]">
        <div className={`relative h-full transform-3d transition-transform duration-700 motion-reduce:transition-none ${back ? "rotate-y-180" : ""}`}>
          <div className={`${face} flex flex-col bg-panel px-[22px] py-5`}>
            <div className="flex items-center justify-between">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={pic(card.logo, "/brand/logo-word-inverse.png")} alt="Bestim" className="h-[18px] w-auto" />
              <Waves className="size-6 text-lime" />
            </div>
            <h1 className="mt-auto mb-1 text-[22px] font-medium text-[#f5f7f5]">{text.name}</h1>
            <p className="text-[13.5px] text-lime">{text.title}</p>
          </div>
          <div aria-hidden className={`${face} flex rotate-y-180 flex-col items-center justify-center gap-2.5 bg-lime`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={pic(card.logo_back, "/brand/logo-word.png")} alt="" className="h-[26px] w-auto" />
            {card.website && <span dir="ltr" className="text-[13px]">{host(card.website)}</span>}
            <span className="flex items-center gap-2 text-[12.5px]"><Waves className="size-[18px]" />{t.tap}</span>
          </div>
        </div>
        <button type="button" onClick={() => setBack(!back)} aria-label={t.flip} aria-pressed={back} className="absolute inset-0 z-10 rounded-3xl" />
      </div>

      <div role="tablist" className="flex rounded-full bg-[#dfdfdb] p-1">
        {(["contact", "about", "links"] as const).map((key) => (
          <button key={key} type="button" role="tab" aria-selected={tab === key} onClick={() => setTab(key)} className={`h-[38px] flex-1 rounded-full text-[13.5px] ${tab === key ? "bg-card font-medium shadow-sm" : "text-muted"}`}>
            {t[key]}
          </button>
        ))}
      </div>

      <div role="tabpanel">
        {tab === "contact" && list(contact)}
        {tab === "links" && list(links)}
        {tab === "about" && (
          <div className="flex flex-col gap-3">
            {text.about && <p className="rounded-3xl bg-card p-[18px] text-sm leading-6 whitespace-pre-line shadow-float">{text.about}</p>}
            <div className="overflow-hidden rounded-3xl bg-card shadow-float">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={pic(card.photo, "/brand/card-car.png")} alt="" className="h-[118px] w-full bg-[#ebebe8] object-contain" />
              <div className="flex items-center gap-3 px-4 py-3">
                <span className="flex-1 text-[15px]">Bestim<small className="block text-[12.5px] text-muted">{text.app}</small></span>
                <a href={`/${lang}`} className="flex h-10 items-center rounded-full bg-panel px-4 text-[13px] font-medium text-lime">{t.getApp}</a>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-auto flex gap-3">
        <a href="/card.vcf" className="flex h-[58px] flex-1 items-center justify-center gap-2.5 rounded-full bg-panel text-[15px] font-medium text-lime">
          <UserPlus className="size-5" />
          {t.save}
        </a>
        <button type="button" onClick={() => setQr(true)} aria-label={t.qr} className={`${circle} size-[58px]`}><QrCode className="size-[22px]" /></button>
      </div>

      {qr && (
        <div role="dialog" aria-label={t.qr} className="fixed inset-0 z-20 flex items-center justify-center bg-ink/70 p-8" onClick={() => setQr(false)}>
          <div className="w-full max-w-xs rounded-3xl bg-card p-5 text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/card-qr.svg" alt="bestim-eg.com/card" className="w-full" />
            <button type="button" className="mt-3 inline-flex items-center gap-2 text-sm font-medium"><X className="size-4" />{t.close}</button>
          </div>
        </div>
      )}
    </main>
  );
}
