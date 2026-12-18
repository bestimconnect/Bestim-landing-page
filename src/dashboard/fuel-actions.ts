"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { canEditPlans } from "./catalog";
import { requireAdmin } from "./session";

const PATH = "/dashboard/fuel";

// One petrol grade's price per litre. The database function checks the role again, refuses 0 and negatives, and writes the audit line.
export async function saveFuelPrice(f: FormData) {
  const { supabase, role } = await requireAdmin();
  if (!canEditPlans(role)) redirect(`${PATH}?err=forbidden`);
  const grade = Number(f.get("grade"));
  const raw = String(f.get("price") ?? "").trim().replace(",", ".");
  const price = Number(raw);
  if (![80, 92, 95].includes(grade) || !raw || !Number.isFinite(price) || price <= 0 || price >= 1000) redirect(`${PATH}?err=price`);
  const { error } = await supabase.rpc("admin_set_fuel_price", { p_grade: grade, p_price: price });
  if (error) redirect(`${PATH}?err=save`);
  revalidatePath(PATH);
  redirect(`${PATH}?saved=${grade}`);
}
