import { canEdit, link, one } from "@/dashboard/catalog";
import { saveJobInterval } from "@/dashboard/catalog-actions";
import { getDash } from "@/dashboard/i18n";
import { requireAdmin } from "@/dashboard/session";
import { btnLime, EmptyState, input, PageTitle } from "@/dashboard/ui";

const PATH = "/dashboard/reminders";
type Job = { id: string; name_ar: string; name_en: string; default_interval_km: number | null; default_interval_months: number | null };

export default async function RemindersPage({ searchParams }: PageProps<"/dashboard/reminders">) {
  const { supabase, role } = await requireAdmin();
  const { t, lang } = await getDash();
  const sp = await searchParams;
  const edit = canEdit(role);
  const q = one(sp.q).trim().slice(0, 60).replace(/[,()%*]/g, " ");

  // No search: the jobs that remind today. A search looks through every job, so a reminder can be switched on.
  let query = supabase.from("job_types").select("id,name_ar,name_en,default_interval_km,default_interval_months").order("sort").limit(100);
  query = q ? query.or(`name_en.ilike.%${q}%,name_ar.ilike.%${q}%`) : query.eq("tracked", true);
  const jobs = ((await query).data ?? []) as Job[];
  const here = link(PATH, { q });
  const mode = (j: Job) =>
    j.default_interval_km && j.default_interval_months ? "both" : j.default_interval_km ? "km" : j.default_interval_months ? "time" : "off";

  return (
    <>
      <PageTitle sub={t.reminders.sub}>{t.reminders.title}</PageTitle>
      {one(sp.err) && <p role="alert" className="mb-3 text-sm font-semibold text-red-600">{t.reminders.err}</p>}
      <form className="mb-4 flex max-w-md gap-2">
        <input name="q" defaultValue={q} placeholder={t.reminders.search} className={input} />
        <button className={btnLime}>{t.reminders.find}</button>
      </form>
      {jobs.length === 0 ? (
        <EmptyState>{t.reminders.empty}</EmptyState>
      ) : (
        <ul className="space-y-2.5">
          {jobs.map((j) => (
            <li key={j.id} className="rounded-[18px] bg-d-card p-3.5 shadow-card">
              {/* key: the fields take the saved values again after a save */}
              <form action={saveJobInterval} key={`${j.default_interval_km}-${j.default_interval_months}`} className="flex flex-wrap items-end gap-3">
                <input type="hidden" name="id" value={j.id} />
                <input type="hidden" name="here" value={here} />
                <p className="min-w-48 flex-1 self-center text-sm font-bold">{lang === "ar" ? j.name_ar : j.name_en}</p>
                <label className="text-xs font-semibold">
                  {t.reminders.mode}
                  <select name="mode" defaultValue={mode(j)} disabled={!edit} className={input}>
                    {(["both", "km", "time", "off"] as const).map((m) => <option key={m} value={m}>{t.reminders.modes[m]}</option>)}
                  </select>
                </label>
                <label className="w-32 text-xs font-semibold">
                  {t.parts.intervalKm}
                  <input name="km" type="number" min={1} step={1} dir="ltr" defaultValue={j.default_interval_km ?? ""} disabled={!edit} className={input} />
                </label>
                <label className="w-32 text-xs font-semibold">
                  {t.parts.intervalMonths}
                  <input name="months" type="number" min={1} step={1} dir="ltr" defaultValue={j.default_interval_months ?? ""} disabled={!edit} className={input} />
                </label>
                {edit && <button className={btnLime}>{t.catalog.save}</button>}
              </form>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
