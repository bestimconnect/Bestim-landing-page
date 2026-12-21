"use server";

import { requireAdmin } from "./session";

/** How many people are behind the clicked points. The database checks the role. */
export async function peopleAt(points: [number, number][], days: number, kind: string | null) {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.rpc("admin_location_people", { p_points: points, p_days: days, p_kind: kind });
  return (data ?? null) as number | null;
}
