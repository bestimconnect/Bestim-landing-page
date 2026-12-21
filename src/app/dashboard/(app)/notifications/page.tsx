import { DeliveryCheck } from "@/dashboard/DeliveryCheck";
import { createClient } from "@supabase/supabase-js";
import { site } from "@/lib/site";
import { ComposeForm, type Prefill } from "@/dashboard/ComposeForm";
import { fmtDate, fmtNum, getDash } from "@/dashboard/i18n";
import { requireAdmin } from "@/dashboard/session";
import { btnSmall, Chip, EmptyState, Flash, PageTitle, Table, td, th } from "@/dashboard/ui";
import { one, UUID } from "@/dashboard/catalog";
import { ConfirmForm } from "@/dashboard/ConfirmForm";
import { scheduleAction } from "@/dashboard/push-actions";

type Row = { id: string; title_ar: string; title_en: string | null; audience: string; push_sent: number; push_failed: number; recipients: number; created_at: string };
type Schedule = NonNullable<Prefill["schedule"]> & {
  title_ar: string; title_en: string | null; body_ar: string; body_en: string | null; action: Prefill["action"]; action_value: string | null;
  audience: "all" | "selected"; user_ids: string[]; sent_count: number; status: "active" | "paused" | "finished"; next_run_at: string | null;
};

export default async function NotificationsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { supabase, role } = await requireAdmin();
  const { t, lang } = await getDash();
  const n = t.notifications;
  const sp = await searchParams;
  const canSend = role === "owner" || role === "admin";
  const [{ data: history }, { data: users }] = await Promise.all([
    supabase.rpc("admin_announcements", { p_limit: 50 }),
    supabase.rpc("admin_user_list", { p_search: "", p_limit: 1, p_offset: 0 }),
  ]);
  const rows = (history ?? []) as Row[];
  const total = ((users ?? []) as { total: number }[])[0]?.total ?? 0;
  // "Resend": ?from=<id> fills the form with an old message (texts, tap action, recipients) so it can be sent again.
  const KEYS: Record<string, string> = { "/": "home", "/services": "services", "/expenses": "money", "/garage": "garage", "/notifications": "notifications", "/upgrade": "upgrade" };
  const fromId = one(sp.from);
  const editId = one(sp.edit);
  // Row rules let owner and admin read; others get an empty list.
  const schedules = ((await supabase.from("scheduled_notifications").select("*").order("created_at", { ascending: false }).limit(100)).data ?? []) as Schedule[];
  const scheduled = new Set(
    (((await supabase.from("announcements").select("id").in("id", rows.map((r) => r.id)).not("schedule_id", "is", null)).data ?? []) as { id: string }[]).map((a) => a.id),
  );
  let from: Prefill | undefined;
  if (canSend && fromId && /^[0-9a-f-]{36}$/i.test(fromId) && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    const svc = createClient(site.supabaseUrl, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data: a } = await svc.from("announcements").select("*").eq("id", fromId).single();
    if (a) {
      let picked: Prefill["picked"] = [];
      if (a.audience === "selected") {
        const { data: us } = await svc.from("announcement_users").select("user_id").eq("announcement_id", fromId).limit(500);
        const { data: ps } = await svc.from("profiles").select("id, full_name").in("id", (us ?? []).map((u) => u.user_id as string));
        picked = (ps ?? []).map((p) => ({ id: p.id as string, name: (p.full_name as string) ?? "", email: "" }));
      }
      from = {
        title_ar: a.title_ar, body_ar: a.body_ar, title_en: a.title_en ?? "", body_en: a.body_en ?? "",
        action: a.action, screen: KEYS[a.action_value ?? ""] ?? "", link: a.action === "link" ? (a.action_value ?? "") : "",
        audience: a.audience, picked,
      };
    }
  }
  const editing = canSend && UUID.test(editId) ? schedules.find((s) => s.id === editId) : undefined;
  if (editing && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    const svc = createClient(site.supabaseUrl, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data: ps } = await svc.from("profiles").select("id, full_name").in("id", editing.user_ids);
    from = {
      title_ar: editing.title_ar, body_ar: editing.body_ar, title_en: editing.title_en ?? "", body_en: editing.body_en ?? "",
      action: editing.action, screen: KEYS[editing.action_value ?? ""] ?? "", link: editing.action === "link" ? (editing.action_value ?? "") : "",
      audience: editing.audience, picked: (ps ?? []).map((p) => ({ id: p.id as string, name: (p.full_name as string) ?? "", email: "" })), schedule: editing,
    };
  }
  const s = n.schedule;
  const rule = (x: Schedule) => {
    const extra = x.repeat === "every_n" ? ` (${x.every_n})` : x.repeat === "monthly" ? ` (${x.month_day})` : x.repeat === "weekly" ? ` (${x.week_days.map((d) => s.days[d]).join("، ")})` : "";
    return `${s.repeats[x.repeat as keyof typeof s.repeats]}${extra} · ${x.at_time.slice(0, 5)}`;
  };
  const err = one(sp.err);
  const errs = n.err as Record<string, string>;

  return (
    <>
      <PageTitle sub={n.sub}>{n.title}</PageTitle>
      {one(sp.saved) && <Flash>{n.sentSummary.replace("{sent}", one(sp.sent) || "0").replace("{failed}", one(sp.failed) || "0")}</Flash>}
      {err && <Flash tone="err">{errs[err] ?? errs.save}</Flash>}
      {one(sp.scheduled) && <Flash>{s.saved}</Flash>}
      {canSend && <ComposeForm key={editId || fromId || "new"} l={n.form} w={s} total={total} from={from} />}
      {canSend && schedules.length > 0 && (
        <>
          <h2 className="mb-3 mt-10 text-lg font-bold">{s.list}</h2>
          <Table>
            <thead>
              <tr>
                <th className={th}>{n.col.title}</th>
                <th className={th}>{n.col.audience}</th>
                <th className={th}>{s.repeat}</th>
                <th className={th}>{s.next}</th>
                <th className={th}>{s.count}</th>
                <th className={th}>{s.status}</th>
                <th className={th} />
              </tr>
            </thead>
            <tbody>
              {schedules.map((x) => (
                <tr key={x.id}>
                  <td className={td}>{lang === "en" && x.title_en ? x.title_en : x.title_ar}</td>
                  <td className={td}>{x.audience === "all" ? n.form.all : `${n.form.selected} (${fmtNum(x.user_ids.length)})`}</td>
                  <td className={td}>{rule(x)}</td>
                  <td className={td}>{x.status === "active" && x.next_run_at ? fmtDate(lang, x.next_run_at, true) : "—"}</td>
                  <td className={td}>{fmtNum(x.sent_count)}</td>
                  <td className={td}><Chip tone={x.status === "active" ? "sky" : "amber"}>{s.statuses[x.status]}</Chip></td>
                  <td className={td}>
                    <div className="flex flex-wrap gap-2">
                      <a href={`/dashboard/notifications?edit=${x.id}#compose`} className={btnSmall}>{s.edit}</a>
                      {(["pause", "resume", "now", "delete"] as const)
                        .filter((op) => (op !== "pause" || x.status === "active") && (op !== "resume" || x.status === "paused"))
                        .map((op) => (
                          <ConfirmForm key={op} action={scheduleAction} ask={s.ask[op]}>
                            <input type="hidden" name="id" value={x.id} />
                            <input type="hidden" name="op" value={op} />
                            <button className={btnSmall}>{s.ops[op]}</button>
                          </ConfirmForm>
                        ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </>
      )}
      <h2 className="mb-3 mt-10 text-lg font-bold">{n.history}</h2>
      {rows.length === 0 ? (
        <EmptyState>{n.empty}</EmptyState>
      ) : (
        <Table>
          <thead>
            <tr>
              <th className={th}>{n.col.date}</th>
              <th className={th}>{n.col.title}</th>
              <th className={th}>{n.col.audience}</th>
              <th className={th}>{n.col.recipients}</th>
              <th className={th}>{n.col.pushed}</th>
              <th className={th} />
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td className={td}>{fmtDate(lang, r.created_at, true)}{scheduled.has(r.id) && <span className="ms-2 text-xs text-d-muted">({s.scheduledMark})</span>}</td>
                <td className={td}>{lang === "en" && r.title_en ? r.title_en : r.title_ar}</td>
                <td className={td}><Chip tone={r.audience === "all" ? "amber" : "sky"}>{r.audience === "all" ? n.form.all : n.form.selected}</Chip></td>
                <td className={td}>{fmtNum(r.recipients)}</td>
                <td className={td}>{fmtNum(r.push_sent)}{r.push_failed ? ` / ${fmtNum(r.push_failed)} ✗` : ""}</td>
                <td className={td}>
                  <div className="flex flex-wrap items-center gap-2">
                    {canSend && <a href={`/dashboard/notifications?from=${r.id}#compose`} className={btnSmall}>{n.resend}</a>}
                    {r.push_sent > 0 && <DeliveryCheck id={r.id} l={n.form} />}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </>
  );
}
