import { getDash } from "@/dashboard/i18n";
import { requireAdmin } from "@/dashboard/session";
import { Card, EmptyState, InfoBanner, PageTitle } from "@/dashboard/ui";

type Area = { lat: number; lng: number; records: number; people: number };

// Where records are saved: areas of about 10 km with at least 3 records (the database hides anything smaller). Never a person, never a street.
export default async function PlacesPage() {
  const { supabase } = await requireAdmin();
  const { t } = await getDash();
  const { data } = await supabase.rpc("admin_location_areas");
  const areas = (data ?? []) as Area[];
  return (
    <>
      <PageTitle sub={t.places.sub}>{t.places.title}</PageTitle>
      <InfoBanner>{t.places.info}</InfoBanner>
      {areas.length === 0 ? <EmptyState>{t.places.none}</EmptyState> : (
        <Card>
          <ul className="grid gap-1 text-sm">
            {areas.map((a) => (
              <li key={`${a.lat},${a.lng}`} className="flex flex-wrap justify-between gap-3 border-t border-d-line py-2.5 first:border-0">
                <a href={`https://www.google.com/maps?q=${a.lat},${a.lng}`} target="_blank" rel="noreferrer" dir="ltr" className="font-semibold text-d-teal">{a.lat}, {a.lng}</a>
                <span>{a.records} {t.places.records} · {a.people} {t.places.people}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </>
  );
}
