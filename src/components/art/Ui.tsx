import { Mic } from "lucide-react";
import type { ReactNode } from "react";
import type { Dictionary } from "@/lib/i18n";

// Small pieces of the app's interface, drawn in HTML: the floating cards and the feature tiles.

// A white rounded square holding an icon or a short mark.
export function Tile({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div aria-hidden className={`grid size-20 place-items-center rounded-3xl bg-card shadow-float ${className}`}>{children}</div>;
}

const card = "rounded-3xl bg-card p-4 text-start shadow-float";
const bar = (w: string, c: string) => (
  <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-paper">
    <span className={`block h-full rounded-full ${c}`} style={{ width: w }} />
  </span>
);

export function Note({ dict }: { dict: Dictionary }) {
  return (
    <div className="relative w-52 -rotate-3 bg-[#fff08a] p-5 pt-7 text-start text-lg leading-8 font-medium shadow-float">
      <span aria-hidden className="absolute start-1/2 -top-2 size-4 rounded-full bg-late shadow-md" />
      {dict.ui.note}
    </div>
  );
}

export function Reminders({ dict }: { dict: Dictionary }) {
  const t = dict.ui;
  return (
    <div className={`${card} w-64`}>
      <p className="font-bold">{t.reminders}</p>
      {[[t.oil, t.left, "80%", "bg-soon"], [t.tyres, t.month, "35%", "bg-ok"]].map(([a, b, w, c]) => (
        <div key={a} className="mt-3 rounded-2xl border border-line p-3">
          <p className="flex justify-between gap-2 text-sm">
            <span className="font-semibold">{a}</span>
            <span className="text-muted">{b}</span>
          </p>
          {bar(w, c)}
        </div>
      ))}
    </div>
  );
}

export function Expenses({ dict }: { dict: Dictionary }) {
  return (
    <div className={`${card} w-60 max-w-full`}>
      <p className="text-sm text-muted">{dict.ui.expenses}</p>
      <p dir="ltr" className="text-start text-3xl font-semibold rtl:text-end">{dict.ui.total}</p>
      <div className="mt-3 flex h-20 items-end gap-2">
        {[35, 60, 45, 100, 55, 75].map((h) => (
          <span key={h} className={`flex-1 rounded-md ${h === 100 ? "bg-lime" : "bg-paper"}`} style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  );
}

export function Health({ dict }: { dict: Dictionary }) {
  const t = dict.ui;
  return (
    <div className={`${card} flex w-72 max-w-full justify-between gap-2`}>
      {[[t.oil, 40, "var(--color-soon)"], [t.brakes, 85, "var(--color-ok)"], [t.battery, 65, "var(--color-ok)"]].map(([name, n, c]) => (
        <div key={name} className="flex flex-col items-center gap-2">
          <span className="grid size-16 place-items-center rounded-full" style={{ background: `conic-gradient(${c} ${n}%, var(--color-paper) 0)` }}>
            <span dir="ltr" className="grid size-12 place-items-center rounded-full bg-card text-sm font-semibold">{n}%</span>
          </span>
          <span className="text-xs text-muted">{name}</span>
        </div>
      ))}
    </div>
  );
}

export function Voice({ dict }: { dict: Dictionary }) {
  return (
    <div className={`${card} flex w-64 max-w-full flex-col items-center gap-3 text-center`}>
      <p className="rounded-full bg-paper px-4 py-1.5 text-sm font-semibold">{dict.ui.said}</p>
      <div aria-hidden className="flex h-10 items-center gap-1">
        {[30, 55, 90, 45, 100, 70, 35, 80, 50, 25].map((h, i) => (
          <span key={i} className="w-1.5 rounded-full bg-ink" style={{ height: `${h}%` }} />
        ))}
      </div>
      <span aria-hidden className="grid size-12 place-items-center rounded-full bg-lime"><Mic className="size-5" /></span>
      <p className="text-xs text-muted">{dict.ui.voice}</p>
    </div>
  );
}

export function Share({ dict }: { dict: Dictionary }) {
  return (
    <div className={`${card} flex w-64 max-w-full items-center gap-4`}>
      <div aria-hidden className="grid size-20 shrink-0 grid-cols-4 gap-1">
        {[1, 1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 1, 1, 0, 1, 1].map((c, i) => <i key={i} className={`rounded-sm ${c ? "bg-ink" : "bg-paper"}`} />)}
      </div>
      <div>
        <p className="font-bold">{dict.ui.share}</p>
        <p className="text-sm leading-6 text-muted">{dict.ui.shareSub}</p>
      </div>
    </div>
  );
}
