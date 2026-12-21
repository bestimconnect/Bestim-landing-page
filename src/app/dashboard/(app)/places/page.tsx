import { link, one } from "@/dashboard/catalog";
import { getDash } from "@/dashboard/i18n";
import { PlacesMap, type Point } from "@/dashboard/PlacesMap";
import { requireAdmin } from "@/dashboard/session";
import { Card, EmptyState, InfoBanner, PageTitle, TabNav } from "@/dashboard/ui";

const PATH = "/dashboard/places";
type Area = { lat: number; lng: number; records: number; people: number };

// Where records are saved: a map of single points (about 100 m) and the busiest 10 km areas. Never a person. Owner and admin only.
export default async function PlacesPage({ searchParams }: PageProps<"/dashboard/places">) {
  const { supabase, role } = await requireAdmin();
  const { t, lang } = await getDash();
  const p = t.places;
  if (role !== "owner" && role !== "admin") return <EmptyState>{p.forbidden}</EmptyState>;
  const sp = await searchParams;
  const days = [30, 90].includes(Number(one(sp.days))) ? Number(one(sp.days)) : 365;
  const kind = ["visit", "expense"].includes(one(sp.kind)) ? one(sp.kind) : null;
  const [points, areasRes] = await Promise.all([
    supabase.rpc("admin_location_points", { p_days: days, p_kind: kind }),
    supabase.rpc("admin_location_areas"),
  ]);
  const areas = (areasRes.data ?? []) as Area[];
  const href = (d: number, k: string | null) => link(PATH, { days: d === 365 ? undefined : String(d), kind: k ?? undefined });
  return (
    <>
      <PageTitle sub={p.sub}>{p.title}</PageTitle>
      <InfoBanner>{p.info}</InfoBanner>
      <TabNav label={p.period} items={([30, 90, 365] as const).map((d) => ({ href: href(d, kind), label: p.periods[d], active: days === d }))} />
      <TabNav label={p.type} items={([null, "visit", "expense"] as const).map((k) => ({ href: href(days, k), label: p.types[k ?? "all"], active: kind === k }))} />
      <PlacesMap points={(points.data ?? []) as Point[]} lang={lang} days={days} kind={kind} l={p.map} />
      <h2 className="mb-3 mt-8 text-lg font-bold">{p.areas}</h2>
      {areas.length === 0 ? <EmptyState>{p.none}</EmptyState> : (
        <Card>
          <ul className="grid gap-1 text-sm">
            {areas.map((a) => (
              <li key={`${a.lat},${a.lng}`} className="flex flex-wrap justify-between gap-3 border-t border-d-line py-2.5 first:border-0">
                <a href={`https://www.google.com/maps?q=${a.lat},${a.lng}`} target="_blank" rel="noreferrer" dir="ltr" className="font-semibold text-d-teal">{a.lat}, {a.lng}</a>
                <span>{a.records} {p.records} · {a.people} {p.people}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </>
  );
}
