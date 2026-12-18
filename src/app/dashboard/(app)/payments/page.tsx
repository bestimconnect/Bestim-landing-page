import { canEditPlans, one } from "@/dashboard/catalog";
import { fmtDate, getDash } from "@/dashboard/i18n";
import { deleteCoupon, saveCoupon, saveManualNote, savePaymentSetting, reviewPayment } from "@/dashboard/payment-actions";
import { SubmitButton } from "@/dashboard/Pending";
import { requireAdmin } from "@/dashboard/session";
import { btnLime, btnSmall, Card, Chip, EmptyState, Field, Flash, InfoBanner, input, PageTitle, th, td } from "@/dashboard/ui";

type Setting = { platform: string; provider: string; mode: string; methods: string[] };
type Pay = { id: string; user_id: string | null; plan_id: string; period: string; amount: number; coupon: string | null; provider: string; mode: string; platform: string; status: string; reference: string | null; created_at: string };
type Coupon = { code: string; percent: number; plan_id: string | null; ends_at: string | null; max_uses: number | null; used_count: number; is_active: boolean };

export default async function PaymentsPage({ searchParams }: PageProps<"/dashboard/payments">) {
  const { supabase, role } = await requireAdmin();
  const { t, lang } = await getDash();
  const sp = await searchParams;
  const edit = canEditPlans(role);
  const [{ data: s }, { data: note }, { data: pays }, { data: cps }, { data: plans }] = await Promise.all([
    supabase.from("payment_settings").select("*").order("platform"),
    supabase.from("payment_manual").select("*").maybeSingle(),
    supabase.from("payments").select("*").order("created_at", { ascending: false }).limit(60),
    supabase.from("coupons").select("*").order("created_at", { ascending: false }),
    supabase.from("plans").select("id,name_ar,name_en").order("sort"),
  ]);
  const settings = (s ?? []) as Setting[], payments = (pays ?? []) as Pay[], coupons = (cps ?? []) as Coupon[];
  const T = t.payments, errs = T.err as Record<string, string>, err = one(sp.err);
  const pending = payments.filter((p) => p.status === "pending" && p.provider === "manual");
  const live = settings.some((x) => x.provider === "paymob" && x.mode === "live");
  const act = (id: string, action: string, label: string) => (
    <form action={reviewPayment} className="inline"><input type="hidden" name="id" value={id} /><input type="hidden" name="action" value={action} /><SubmitButton className={btnSmall}>{label}</SubmitButton></form>
  );
  return (
    <>
      <PageTitle sub={T.sub}>{T.title}</PageTitle>
      <InfoBanner>{T.info}</InfoBanner>
      {one(sp.saved) && <Flash>{T.saved}</Flash>}
      {err && <Flash tone="err">{errs[err] ?? errs.save}</Flash>}
      {live && <Flash tone="err">{T.liveOn}</Flash>}

      <section className="grid gap-4 md:grid-cols-3">
        {settings.map((x) => (
          <Card key={x.platform}>
            <form action={savePaymentSetting} className="grid gap-3">
              <input type="hidden" name="platform" value={x.platform} />
              <p className="text-xl font-extrabold">{(T.platform as Record<string, string>)[x.platform]}</p>
              {x.platform !== "web" && <p className="rounded-2xl bg-d-paper p-3 text-xs text-d-muted">{T.storeWarn}</p>}
              <Field label={T.provider}>
                <select name="provider" defaultValue={x.provider} disabled={!edit} className={input}>
                  {["off", "paymob", "manual"].map((v) => <option key={v} value={v}>{(T.providers as Record<string, string>)[v]}</option>)}
                </select>
              </Field>
              <Field label={T.mode}>
                <select name="mode" defaultValue={x.mode} disabled={!edit} className={input}>
                  <option value="test">{T.test}</option><option value="live">{T.liveMode}</option>
                </select>
              </Field>
              <div className="flex flex-wrap gap-3 text-sm">
                {["card", "wallet", "instapay"].map((m) => (
                  <label key={m} className="flex items-center gap-1.5"><input type="checkbox" name="methods" value={m} defaultChecked={x.methods.includes(m)} disabled={!edit} className="size-4 accent-d-teal" />{(T.methods as Record<string, string>)[m]}</label>
                ))}
              </div>
              <Field label={T.confirm}><input name="confirm" dir="ltr" placeholder="LIVE" disabled={!edit} className={input} /></Field>
              {edit && <SubmitButton className={btnLime}>{T.save}</SubmitButton>}
            </form>
          </Card>
        ))}
      </section>

      <Card className="mt-6">
        <form action={saveManualNote} className="grid gap-3">
          <h2 className="text-lg font-bold">{T.manualTitle}</h2>
          <p className="text-sm text-d-muted">{T.manualHint}</p>
          <Field label={T.noteAr}><textarea name="note_ar" rows={3} maxLength={1000} defaultValue={note?.note_ar ?? ""} disabled={!edit} className={input} /></Field>
          <Field label={T.noteEn}><textarea name="note_en" dir="ltr" rows={3} maxLength={1000} defaultValue={note?.note_en ?? ""} disabled={!edit} className={input} /></Field>
          {edit && <SubmitButton className={btnLime}>{T.save}</SubmitButton>}
        </form>
      </Card>

      <h2 className="mb-3 mt-8 text-lg font-bold">{T.pendingTitle}</h2>
      {pending.length === 0 ? <EmptyState>{T.pendingNone}</EmptyState> : (
        <Card>
          <ul className="grid gap-2 text-sm">
            {pending.map((p) => (
              <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 border-t border-d-line py-3 first:border-0">
                <span><b dir="ltr">{p.amount} {T.egp}</b> · {p.plan_id}/{p.period} · <span dir="ltr">{p.reference}</span> · {fmtDate(lang, p.created_at, true)}</span>
                {edit && <span className="flex gap-2">{act(p.id, "approve", T.approve)}{act(p.id, "reject", T.reject)}</span>}
              </li>
            ))}
          </ul>
        </Card>
      )}

      <h2 className="mb-3 mt-8 text-lg font-bold">{T.listTitle}</h2>
      <div className="overflow-x-auto rounded-3xl border border-d-line bg-d-card shadow-card">
        <table className="w-full min-w-190 border-collapse text-sm">
          <thead><tr>{[T.date, T.amount, T.plan, T.how, T.status, ""].map((h, i) => <th key={i} className={th}>{h}</th>)}</tr></thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p.id}>
                <td className={td}>{fmtDate(lang, p.created_at, true)}</td>
                <td className={td} dir="ltr">{p.amount} {T.egp}{p.coupon ? ` · ${p.coupon}` : ""}</td>
                <td className={td}>{p.plan_id} / {p.period === "year" ? T.year : T.month}</td>
                <td className={td}>{(T.providers as Record<string, string>)[p.provider]} · {p.mode} · {p.platform}</td>
                <td className={td}><Chip tone={p.status === "paid" ? "mint" : p.status === "pending" ? "amber" : "blush"}>{(T.statuses as Record<string, string>)[p.status]}</Chip></td>
                <td className={td}>{edit && p.status === "paid" && act(p.id, "refund", T.refund)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {payments.length === 0 && <div className="p-6"><EmptyState>{T.listNone}</EmptyState></div>}
      </div>
      <p className="mt-2 text-xs text-d-muted">{T.refundNote}</p>

      <h2 className="mb-3 mt-8 text-lg font-bold">{T.couponsTitle}</h2>
      <Card>
        {edit && (
          <form action={saveCoupon} className="mb-4 grid gap-2.5 md:grid-cols-4">
            <Field label={T.code}><input name="code" dir="ltr" required maxLength={20} className={input} /></Field>
            <Field label={T.percent}><input name="percent" type="number" min={1} max={100} required dir="ltr" className={input} /></Field>
            <Field label={T.plan}>
              <select name="plan" className={input}><option value="">{T.allPlans}</option>{(plans ?? []).map((p: { id: string; name_ar: string; name_en: string }) => <option key={p.id} value={p.id}>{lang === "ar" ? p.name_ar : p.name_en}</option>)}</select>
            </Field>
            <Field label={T.max}><input name="max" type="number" min={1} dir="ltr" className={input} /></Field>
            <Field label={T.from}><input name="from" type="date" dir="ltr" className={input} /></Field>
            <Field label={T.to}><input name="to" type="date" dir="ltr" className={input} /></Field>
            <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" name="active" defaultChecked className="size-5 accent-d-teal" />{T.active}</label>
            <SubmitButton className={btnLime}>{T.saveCoupon}</SubmitButton>
          </form>
        )}
        <ul className="grid gap-1 text-sm">
          {coupons.map((c) => (
            <li key={c.code} className="flex flex-wrap items-center justify-between gap-3 border-t border-d-line py-2.5">
              <span><b dir="ltr">{c.code}</b> · {c.percent}% · {c.plan_id ?? T.allPlans} · {T.used} {c.used_count}{c.max_uses ? `/${c.max_uses}` : ""} · {c.is_active ? T.active : T.off}{c.ends_at ? ` · ${fmtDate(lang, c.ends_at, true)}` : ""}</span>
              {edit && <form action={deleteCoupon}><input type="hidden" name="code" value={c.code} /><SubmitButton className={btnSmall}>{T.delete}</SubmitButton></form>}
            </li>
          ))}
          {coupons.length === 0 && <li className="text-d-muted">{T.couponsNone}</li>}
        </ul>
      </Card>
    </>
  );
}
