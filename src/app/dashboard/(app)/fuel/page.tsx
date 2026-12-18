import { canEditPlans, one } from "@/dashboard/catalog";
import { saveFuelPrice } from "@/dashboard/fuel-actions";
import { fmtDate, getDash } from "@/dashboard/i18n";
import { SubmitButton } from "@/dashboard/Pending";
import { requireAdmin } from "@/dashboard/session";
import { btnLime, Card, Field, Flash, InfoBanner, input, PageTitle } from "@/dashboard/ui";

type Row = { grade: number; price: number; starts_at: string };

export default async function FuelPage({ searchParams }: PageProps<"/dashboard/fuel">) {
  const { supabase, role } = await requireAdmin();
  const { t, lang } = await getDash();
  const sp = await searchParams;
  const edit = canEditPlans(role);
  const [{ data: now }, { data: history }] = await Promise.all([
    supabase.from("fuel_prices_now").select("grade,price,starts_at"),
    supabase.from("fuel_prices").select("grade,price,starts_at").order("starts_at", { ascending: false }).limit(12),
  ]);
  const current = new Map(((now ?? []) as Row[]).map((r) => [Number(r.grade), r]));
  const errs = t.fuel.err as Record<string, string>;
  const err = one(sp.err);
  return (
    <>
      <PageTitle sub={t.fuel.sub}>{t.fuel.title}</PageTitle>
      <InfoBanner>{t.fuel.info}</InfoBanner>
      {one(sp.saved) && <Flash>{t.fuel.saved}</Flash>}
      {err && <Flash tone="err">{errs[err] ?? errs.save}</Flash>}
      <div className="grid gap-4 md:grid-cols-3">
        {[80, 92, 95].map((g) => (
          <Card key={g}>
            <form action={saveFuelPrice} className="grid gap-3">
              <input type="hidden" name="grade" value={g} />
              <p className="text-2xl font-extrabold">{t.fuel.grade} {g}</p>
              <p className="text-sm text-d-muted">{current.get(g) ? `${current.get(g)!.price} ${t.fuel.unit} · ${fmtDate(lang, current.get(g)!.starts_at, true)}` : t.fuel.never}</p>
              <Field label={t.fuel.price}>
                <input name="price" type="number" inputMode="decimal" min="0.01" max="999.99" step="0.01" dir="ltr" required disabled={!edit} defaultValue={current.get(g)?.price ?? ""} className={input} />
              </Field>
              {edit && <SubmitButton className={btnLime}>{t.fuel.save}</SubmitButton>}
            </form>
          </Card>
        ))}
      </div>
      {history && history.length > 0 && (
        <Card className="mt-6">
          <h2 className="mb-3 text-lg font-bold">{t.fuel.history}</h2>
          <ul className="grid gap-1 text-sm">
            {(history as Row[]).map((r, i) => (
              <li key={i} className="flex justify-between gap-4 border-t border-d-line py-2 first:border-0"><span>{t.fuel.grade} {r.grade}</span><span dir="ltr">{r.price} {t.fuel.unit}</span><span className="text-d-muted">{fmtDate(lang, r.starts_at, true)}</span></li>
            ))}
          </ul>
        </Card>
      )}
    </>
  );
}
