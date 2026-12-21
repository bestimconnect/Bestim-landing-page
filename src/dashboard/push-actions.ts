"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { UUID } from "./catalog";
import { requireAdmin } from "./session";
import { deliver, expoHeaders, SCREENS, serviceClient, type Message } from "./push";

// Admin push (Notifications page). The message is saved first (so it also shows in the app's Notifications bell), then sent
// through Expo's push service in batches of 100. Needs the server-only SUPABASE_SERVICE_ROLE_KEY (tokens are private); the
// optional EXPO_ACCESS_TOKEN is only for Expo's "enhanced security" setting. Owner and admin only. Every send is audit-logged.
const HERE = "/dashboard/notifications";
const RECEIPTS = "https://exp.host/--/api/v2/push/getReceipts";
const MAX_SELECTED = 500;
const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const go = (qs: string): never => redirect(`${HERE}?${qs}`);

/** Name search for the "selected users" picker. */
export async function searchUsers(q: string) {
  const { supabase, role } = await requireAdmin();
  if (role !== "owner" && role !== "admin") return [];
  const { data } = await supabase.rpc("admin_user_list", { p_search: q.trim().slice(0, 80), p_limit: 8, p_offset: 0 });
  return ((data ?? []) as { id: string; email: string | null; full_name: string }[]).map((u) => ({ id: u.id, email: u.email ?? "", name: u.full_name }));
}

export async function sendPush(f: FormData) {
  const { supabase, role } = await requireAdmin();
  if (role !== "owner" && role !== "admin") go("err=forbidden");
  const service = serviceClient();
  if (!service) go("err=noKey");

  const title_ar = str(f, "title_ar");
  const body_ar = str(f, "body_ar");
  const title_en = str(f, "title_en");
  const body_en = str(f, "body_en");
  const audience = str(f, "audience") === "all" ? "all" : "selected"; // only an explicit "all" reaches everyone (BUG-004)
  const ids = [...new Set(f.getAll("user").map(String).filter((x) => UUID.test(x)))];
  if (!title_ar || !body_ar || title_ar.length > 100 || body_ar.length > 500 || title_en.length > 100 || body_en.length > 500) go("err=invalid");
  if (audience === "selected" && (ids.length === 0 || ids.length > MAX_SELECTED)) go("err=noRecipients");
  if (audience === "all" && str(f, "confirm") !== "1") go("err=confirm"); // everyone: the admin ticked the box that shows the count

  const act = str(f, "action");
  const action = act === "screen" || act === "link" ? act : "none";
  let action_value: string | null = null;
  if (action === "screen") {
    const key = str(f, "screen");
    if (!(key in SCREENS)) go("err=invalid");
    action_value = SCREENS[key]; // the path itself is stored, so the app needs no copy of this list
  } else if (action === "link") {
    action_value = str(f, "link");
    if (!/^https:\/\/[^\s]+$/.test(action_value) || action_value.length > 300) go("err=badLink");
  }

  const me = (await supabase.auth.getClaims()).data?.claims?.sub as string | undefined;
  const message: Message = { title_ar, body_ar, title_en: title_en || null, body_en: body_en || null, action, action_value, audience, user_ids: audience === "selected" ? ids : [] };
  if (str(f, "when") === "schedule") return saveSchedule(f, message, me ?? null);

  const r = await deliver(service!, message, me ?? null);
  // Every saved message has an audit row, even when no phone gets a push (#113). Push counts live on the announcement.
  if (r.announcementId) await supabase.rpc("admin_log", { p_action: "send_push", p_target: r.announcementId, p_detail: { audience, users: audience === "selected" ? ids.length : null } });
  revalidatePath(HERE);
  if (r.error) go(`err=${r.error}`);
  go(`saved=1&sent=${r.sent}&failed=${r.failed}`);
}

// The same checked message, saved as a schedule. Dates and times are Cairo's; the database works out the next send.
async function saveSchedule(f: FormData, message: Message, me: string | null) {
  const { supabase } = await requireAdmin(); // sendPush already checked the role
  const service = serviceClient()!;
  const id = str(f, "schedule_id");
  const repeat = str(f, "repeat");
  const at_time = str(f, "at_time");
  const start_date = str(f, "start_date");
  const end_date = repeat === "once" ? "" : str(f, "end_date");
  const max = repeat === "once" ? "" : str(f, "max_count");
  const every_n = repeat === "every_n" ? Number(str(f, "every_n")) : null;
  const month_day = repeat === "monthly" ? Number(str(f, "month_day")) : null;
  const week_days = repeat === "weekly" ? [...new Set(f.getAll("week_day").map(Number).filter((d) => d >= 0 && d <= 6))] : [];
  const DATE = /^\d{4}-\d{2}-\d{2}$/;
  const int = (n: number | null, hi: number) => n === null || (Number.isInteger(n) && n >= 1 && n <= hi);
  if (!["once", "daily", "every_n", "weekly", "monthly"].includes(repeat) || !/^\d{2}:\d{2}$/.test(at_time) || !DATE.test(start_date) ||
      (end_date && !DATE.test(end_date)) || !int(every_n, 365) || !int(month_day, 31) || !int(max ? Number(max) : null, 100_000) ||
      (repeat === "weekly" && week_days.length === 0)) go("err=schedule");

  const row = { ...message, repeat, every_n, week_days, month_day, at_time, start_date, end_date: end_date || null, max_count: max ? Number(max) : null };
  // Editing keeps a paused schedule paused; a finished one with a new time runs again.
  let status = "active";
  if (UUID.test(id)) {
    const { data } = await service.from("scheduled_notifications").select("status").eq("id", id).maybeSingle();
    if (data?.status === "paused") status = "paused";
  }
  const q = UUID.test(id)
    ? service.from("scheduled_notifications").update({ ...row, status }).eq("id", id)
    : service.from("scheduled_notifications").insert({ ...row, created_by: me });
  const { data, error } = await q.select("id, status, next_run_at").single();
  if (error || !data) go("err=save");
  // Nothing left to send (a time already past): say so instead of saving something that will never go out.
  if (data!.status === "finished") {
    if (!UUID.test(id)) await service.from("scheduled_notifications").delete().eq("id", data!.id);
    go("err=past");
  }
  await supabase.rpc("admin_log", { p_action: UUID.test(id) ? "schedule_edit" : "schedule_create", p_target: data!.id, p_detail: { audience: message.audience, repeat } });
  revalidatePath(HERE);
  go("scheduled=1");
}

/** Pause, resume, delete, or one extra send of a schedule. */
export async function scheduleAction(f: FormData) {
  const { supabase, role } = await requireAdmin();
  if (role !== "owner" && role !== "admin") go("err=forbidden");
  const service = serviceClient();
  if (!service) go("err=noKey");
  const id = str(f, "id");
  const op = str(f, "op");
  if (!UUID.test(id) || !["pause", "resume", "delete", "now"].includes(op)) go("err=invalid");
  const table = () => service!.from("scheduled_notifications");
  let qs = "scheduled=1";
  if (op === "delete") {
    if ((await table().delete().eq("id", id)).error) go("err=save");
  } else if (op === "now") {
    const { data: s } = await table().select("*").eq("id", id).maybeSingle();
    if (!s) go("err=invalid");
    const me = (await supabase.auth.getClaims()).data?.claims?.sub as string | undefined;
    const r = await deliver(service!, s as Message, me ?? null, id);
    if (r.error) go(`err=${r.error}`);
    await table().update({ sent_count: (s!.sent_count as number) + 1 }).eq("id", id);
    qs = `saved=1&sent=${r.sent}&failed=${r.failed}`;
  } else {
    const { error } = await table().update({ status: op === "pause" ? "paused" : "active" }).eq("id", id).neq("status", "finished");
    if (error) go("err=save");
  }
  await supabase.rpc("admin_log", { p_action: `schedule_${op}`, p_target: id, p_detail: null });
  revalidatePath(HERE);
  go(qs);
}

/** Expo's receipts say whether Apple/Google really took each message (they appear ~15 min after sending). Owner/admin only. */
export async function checkDelivery(announcementId: string): Promise<{ delivered: number; failed: number; waiting: number; error: string | null }> {
  const { role } = await requireAdmin();
  const none: { delivered: number; failed: number; waiting: number; error: string | null } = { delivered: 0, failed: 0, waiting: 0, error: null };
  const service = serviceClient();
  if ((role !== "owner" && role !== "admin") || !service || !UUID.test(announcementId)) return { ...none, error: "forbidden" };
  const { data } = await service.from("announcement_tickets").select("ticket_id").eq("announcement_id", announcementId).limit(1000);
  const ids = (data ?? []).map((r) => r.ticket_id as string);
  const out = { ...none };
  for (let i = 0; i < ids.length; i += 300) {
    try {
      const res = await fetch(RECEIPTS, { method: "POST", headers: expoHeaders(), body: JSON.stringify({ ids: ids.slice(i, i + 300) }) });
      const receipts = ((await res.json()) as { data?: Record<string, { status: string; message?: string; details?: { error?: string } }> }).data ?? {};
      for (const id of ids.slice(i, i + 300)) {
        const r = receipts[id];
        if (!r) out.waiting++;
        else if (r.status === "ok") out.delivered++;
        else {
          out.failed++;
          out.error ??= r.details?.error ?? r.message ?? "error";
        }
      }
    } catch {
      out.waiting += ids.slice(i, i + 300).length;
    }
  }
  return out;
}
