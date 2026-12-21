"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { canEditPlans } from "./catalog";
import { requireAdmin } from "./session";

const PATH = "/dashboard/payments";
const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const done = (q: string): never => {
  revalidatePath(PATH);
  redirect(`${PATH}?${q}`);
};

async function begin() {
  const { supabase, role } = await requireAdmin();
  if (!canEditPlans(role)) redirect(`${PATH}?err=forbidden`);
  return supabase;
}

// One platform's provider, mode and methods. Live money needs the typed word LIVE; the payment function itself still refuses until the live keys are on the server.
export async function savePaymentSetting(f: FormData) {
  const supabase = await begin();
  const platform = str(f, "platform"), provider = str(f, "provider"), mode = str(f, "mode");
  const methods = f.getAll("methods").map(String).filter((m) => ["card", "wallet", "instapay"].includes(m));
  if (!["ios", "android", "web"].includes(platform) || !["off", "paymob", "manual"].includes(provider) || !["test", "live"].includes(mode)) redirect(`${PATH}?err=save`);
  if (provider === "paymob" && !methods.length) redirect(`${PATH}?err=methods`);
  if (provider === "paymob" && mode === "live" && str(f, "confirm") !== "LIVE") redirect(`${PATH}?err=liveConfirm`);
  const { error } = await supabase.rpc("admin_set_payment_setting", { p_platform: platform, p_provider: provider, p_mode: mode, p_methods: methods.length ? methods : ["card"], p_live_ready: true });
  done(error ? "err=save" : `saved=${platform}`);
}

export async function saveManualNote(f: FormData) {
  const supabase = await begin();
  const { error } = await supabase.rpc("admin_set_manual_note", { p_ar: str(f, "note_ar").slice(0, 1000), p_en: str(f, "note_en").slice(0, 1000) });
  done(error ? "err=save" : "saved=note");
}

// approve / reject a manual transfer, or refund a paid one.
export async function reviewPayment(f: FormData) {
  const supabase = await begin();
  const id = str(f, "id"), action = str(f, "action");
  if (!/^[0-9a-f-]{36}$/.test(id) || !["approve", "reject", "refund"].includes(action)) redirect(`${PATH}?err=save`);
  const { error } = await supabase.rpc("admin_review_payment", { p_payment: id, p_action: action });
  done(error ? "err=state" : `saved=${action}`);
}

export async function saveCoupon(f: FormData) {
  const supabase = await begin();
  const code = str(f, "code").toUpperCase(), percent = Number(str(f, "percent")), max = str(f, "max");
  if (!/^[A-Z0-9]{3,20}$/.test(code) || !Number.isInteger(percent) || percent < 1 || percent > 100) redirect(`${PATH}?err=coupon`);
  const day = (k: string, end: boolean) => (/^\d{4}-\d{2}-\d{2}$/.test(str(f, k)) ? `${str(f, k)}${end ? "T23:59:59" : "T00:00:00"}+02:00` : null);
  const { error } = await supabase.rpc("admin_save_coupon", {
    p_code: code, p_percent: percent, p_plan: str(f, "plan") || null, p_starts: day("from", false), p_ends: day("to", true),
    p_max: max && Number(max) > 0 ? Math.floor(Number(max)) : null, p_active: f.get("active") === "on",
  });
  done(error ? "err=coupon" : "saved=coupon");
}

export async function deleteCoupon(f: FormData) {
  const supabase = await begin();
  const { error } = await supabase.rpc("admin_delete_coupon", { p_code: str(f, "code") });
  done(error ? "err=save" : "saved=coupon");
}
