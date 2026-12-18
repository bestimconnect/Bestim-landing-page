"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { canEdit } from "./catalog";
import { requireAdmin } from "./session";

const LIST = "/dashboard/pages";
const SAFE = /^\/dashboard\/pages(\?[\w=&%.+-]*)?$/;
const SLUG = /^[a-z][a-z-]{1,29}$/;
const str = (f: FormData, k: string) => String(f.get(k) ?? "").replace(/\r\n/g, "\n").trim();
function fail(here: string, code: string): never {
  redirect(`${here}${here.includes("?") ? "&" : "?"}err=${code}`);
}

// Edit one legal / business page (the five slugs are fixed: rows are seeded by site_pages.sql, never added here).
export async function savePage(f: FormData) {
  const { supabase, role } = await requireAdmin();
  const here = SAFE.test(String(f.get("here") ?? "")) ? String(f.get("here")) : LIST;
  const slug = str(f, "id");
  if (!canEdit(role)) fail(here, "forbidden");
  if (!SLUG.test(slug)) fail(here, "save");
  const row = { title_ar: str(f, "title_ar"), title_en: str(f, "title_en"), body_ar: str(f, "body_ar"), body_en: str(f, "body_en"), is_published: f.get("is_published") === "on" };
  if (!row.title_ar || !row.title_en || row.title_ar.length > 80 || row.title_en.length > 80 || row.body_ar.length > 60000 || row.body_en.length > 60000) fail(here, "pageText");
  const { data, error } = await supabase.from("site_pages").update(row).eq("slug", slug).select("slug");
  if (error) fail(here, "save");
  if (!data?.length) fail(here, "forbidden"); // row security refused it
  revalidatePath(`/ar/${slug}`);
  revalidatePath(`/en/${slug}`);
  revalidatePath("/dashboard", "layout");
  redirect(LIST);
}

// A link as people paste it: spaces and invisible direction marks removed, https:// added or upgraded.
const storeLink = (f: FormData, k: string) => {
  const v = str(f, k).replace(/[\s\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g, "");
  const url = v && `https://${v.replace(/^https?:\/\//i, "")}`;
  // R3-023: only a real store address is kept ("link Bestim" pasted together would be a broken address that opens a 404 page).
  return url && !/^https:\/\/(apps\.apple\.com|itunes\.apple\.com|play\.google\.com|appgallery\.huawei\.com|appgallery\.cloud\.huawei\.com)\/[^\s]+$/i.test(url) ? null : url;
};

// Store links: the database function checks the role and the https:// rule, and logs the change.
export async function saveStoreLinks(f: FormData) {
  const { supabase, role } = await requireAdmin();
  if (!canEdit(role)) fail(LIST, "forbidden");
  const links = { ios: storeLink(f, "ios"), android: storeLink(f, "android"), gallery: storeLink(f, "gallery") };
  if (Object.values(links).some((v) => v === null)) redirect(`${LIST}?stores=error&why=bad_link`);
  const { error } = await supabase.rpc("set_store_links", links as { ios: string; android: string; gallery: string });
  if (error) {
    console.error("set_store_links", error.code, error.message);
    redirect(`${LIST}?stores=error&why=${encodeURIComponent(error.code ?? "")}`);
  }
  revalidatePath("/", "layout");
  redirect(`${LIST}?stores=saved`);
}

// "Please update" message in the app. Owner and admin only (the database checks again).
export async function saveAppUpdate(f: FormData) {
  const { supabase } = await requireAdmin();
  const version = str(f, "min_version");
  const { error } = str(f, "confirm") || version === "0.0.0"
    ? await supabase.rpc("set_app_update", { min_version: version, required_after: str(f, "required_after") || null })
    : { error: true };
  redirect(`${LIST}?update=${error ? "error" : "saved"}`);
}
