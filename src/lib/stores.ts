import { site } from "./site";

export type StoreLinks = { ios: string; android: string; gallery: string };

// Store links are edited in the dashboard (/dashboard/pages) and kept in app_config, the same row the app reads.
export async function getStoreLinks(): Promise<StoreLinks> {
  try {
    const res = await fetch(`${site.supabaseUrl}/rest/v1/app_config?key=eq.app_update&select=value`, {
      headers: { apikey: site.supabaseKey },
      next: { revalidate: 3600 },
    });
    const [row] = res.ok ? ((await res.json()) as { value: Record<string, string | null> }[]) : [];
    const url = (k: string) => (row?.value[k]?.startsWith("https://") ? row.value[k]! : "");
    return { ios: url("ios_url"), android: url("android_url"), gallery: url("gallery_url") };
  } catch {
    return { ios: "", android: "", gallery: "" };
  }
}
