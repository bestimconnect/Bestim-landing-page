"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { CARD_DEFAULTS, CARD_PICTURES, type Card, cleanCard, getCard } from "@/lib/card";
import { canEdit, IMAGE_TYPES, MAX_IMAGE } from "./catalog";
import { requireAdmin } from "./session";

const PAGE = "/dashboard/card";

// Save the business card: upload any new pictures, write the card, then remove the replaced files.
export async function saveCard(f: FormData) {
  const { supabase, role } = await requireAdmin();
  if (!canEdit(role)) redirect(`${PAGE}?err=forbidden`);
  const old = await getCard();
  const raw: Record<string, string> = {};
  for (const key of Object.keys(CARD_DEFAULTS) as (keyof Card)[]) raw[key] = String(f.get(key) ?? "");
  const uploaded: string[] = [];
  const replaced: string[] = [];
  for (const key of CARD_PICTURES) {
    const file = f.get(`file_${key}`);
    raw[key] = old[key];
    if (file instanceof File && file.size > 0) {
      const ext = IMAGE_TYPES[file.type];
      if (!ext || file.size > MAX_IMAGE) redirect(`${PAGE}?err=picture`);
      const path = `card/${key}-${Date.now()}.${ext}`;
      const { error } = await supabase.storage.from("catalog").upload(path, file, { contentType: file.type });
      if (error) redirect(`${PAGE}?err=save`);
      uploaded.push(path);
      raw[key] = path;
    } else if (f.get(`rm_${key}`) === "on") raw[key] = "";
    if (old[key] && raw[key] !== old[key]) replaced.push(old[key]);
  }
  const { error } = await supabase.rpc("set_business_card", { card: cleanCard(raw) });
  if (error) {
    if (uploaded.length) await supabase.storage.from("catalog").remove(uploaded);
    redirect(`${PAGE}?err=save`);
  }
  if (replaced.length) await supabase.storage.from("catalog").remove(replaced); // best effort
  revalidatePath("/card");
  redirect(`${PAGE}?saved=1`);
}
