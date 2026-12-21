import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { site } from "@/lib/site";

// The sending itself, used by "Send now" (push-actions.ts) and by the schedule timer (api/cron/notifications).
const EXPO = "https://exp.host/--/api/v2/push/send";
export const expoHeaders = () => ({ "Content-Type": "application/json", Accept: "application/json", ...(process.env.EXPO_ACCESS_TOKEN ? { Authorization: `Bearer ${process.env.EXPO_ACCESS_TOKEN}` } : {}) });
// Screens an admin may open from a notification (path inside the app). A fixed list so a typo can never open a broken screen.
export const SCREENS: Record<string, string> = { home: "/", services: "/services", money: "/expenses", garage: "/garage", notifications: "/notifications", upgrade: "/upgrade" };

export const serviceClient = () => {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return key ? createClient(site.supabaseUrl, key, { auth: { persistSession: false, autoRefreshToken: false } }) : null;
};

export type Message = {
  title_ar: string; body_ar: string; title_en: string | null; body_en: string | null;
  action: "none" | "screen" | "link"; action_value: string | null;
  audience: "all" | "selected"; user_ids: string[];
};
type Ticket = { status: "ok" | "error"; id?: string; details?: { error?: string } };
type Msg = { to: string; title: string; body: string; sound: "default"; channelId: "default"; data: { announcementId: string; url: string }; priority: "high" };
export type Sent = { announcementId?: string; sent: number; failed: number; error?: "save" | "tokens" | "noPhones" };

/** Saves the message (the app's Notifications list) and pushes it to the phones. "All users" is worked out now. */
export async function deliver(service: SupabaseClient, m: Message, sentBy: string | null, scheduleId: string | null = null): Promise<Sent> {
  const { title_ar, body_ar, title_en, body_en, audience, action, action_value, user_ids: ids } = m;
  const url = action === "none" || !action_value ? "/notifications" : action_value; // info only: a tap just opens the list
  const none = { sent: 0, failed: 0 };
  const { data: ann, error: e1 } = await service
    .from("announcements")
    .insert({ title_ar, body_ar, title_en, body_en, audience, action, action_value, sent_by: sentBy, ...(scheduleId ? { schedule_id: scheduleId } : {}) })
    .select("id")
    .single();
  if (e1 || !ann) return { ...none, error: "save" };
  const announcementId = ann.id as string;
  if (audience === "selected") {
    const { error: e2 } = await service.from("announcement_users").insert(ids.map((user_id) => ({ announcement_id: announcementId, user_id })));
    if (e2) return { ...none, announcementId, error: "save" };
  }

  // Phones to notify: everyone's (or the chosen users') tokens, minus people who turned notifications off.
  const tokens: { token: string; lang: string }[] = [];
  // Two plain queries instead of a joined one: a join problem used to look exactly like "no phones" (Push 0, no error).
  const rows: { token: string; user_id: string }[] = [];
  for (let from = 0; ; from += 1000) {
    let q = service.from("push_tokens").select("token, user_id").order("id").range(from, from + 999);
    if (audience === "selected") q = q.in("user_id", ids);
    const { data, error } = await q;
    if (error) return { ...none, announcementId, error: "tokens" };
    rows.push(...(data ?? []));
    if ((data ?? []).length < 1000) break;
  }
  const userIds = [...new Set(rows.map((r) => r.user_id))];
  const prefs = new Map<string, { language: string; notifications_enabled: boolean }>();
  for (let i = 0; i < userIds.length; i += 200) {
    const { data, error } = await service.from("profiles").select("id, language, notifications_enabled").in("id", userIds.slice(i, i + 200));
    if (error) return { ...none, announcementId, error: "tokens" };
    for (const p of data ?? []) prefs.set(p.id as string, p as { language: string; notifications_enabled: boolean });
  }
  for (const r of rows) {
    const pr = prefs.get(r.user_id);
    if (pr?.notifications_enabled) tokens.push({ token: r.token, lang: pr.language === "en" ? "en" : "ar" });
  }
  if (tokens.length === 0) return { ...none, announcementId, error: "noPhones" }; // saved in the app's bell, but no phone to push to

  let sent = 0;
  let failed = 0;
  const dead: string[] = [];
  const ticketIds: string[] = [];
  for (let i = 0; i < tokens.length; i += 100) {
    const batch = tokens.slice(i, i + 100);
    const messages: Msg[] = batch.map(({ token, lang }) => ({
      to: token,
      title: lang === "en" && title_en ? title_en : title_ar,
      body: lang === "en" && body_en ? body_en : body_ar,
      sound: "default",
      channelId: "default",
      data: { announcementId, url },
      priority: "high",
    }));
    try {
      const res = await fetch(EXPO, {
        method: "POST",
        headers: expoHeaders(),
        body: JSON.stringify(messages),
      });
      const tickets = ((await res.json()) as { data?: Ticket[] }).data ?? [];
      tickets.forEach((tk, j) => {
        if (tk.status === "ok") {
          sent++;
          if (tk.id) ticketIds.push(tk.id);
        }
        else {
          failed++;
          if (tk.details?.error === "DeviceNotRegistered") dead.push(batch[j].token); // the app was removed: forget the token
        }
      });
      failed += Math.max(batch.length - tickets.length, 0);
    } catch {
      failed += batch.length;
    }
  }
  if (ticketIds.length) await service.from("announcement_tickets").insert(ticketIds.map((ticket_id) => ({ ticket_id, announcement_id: announcementId })));
  if (dead.length) await service.from("push_tokens").delete().in("token", dead);
  await service.from("announcements").update({ push_sent: sent, push_failed: failed }).eq("id", announcementId);
  return { announcementId, sent, failed };
}
