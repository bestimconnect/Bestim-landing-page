import { getStoreLinks } from "@/lib/stores";

// The stores' official badges. A store without a saved link shows its badge but isn't clickable.
export async function StoreBadges({ className = "" }: { className?: string }) {
  const links = await getStoreLinks();
  const stores = [
    { name: "App Store", file: "app-store", width: 120, height: 40, url: links.ios },
    { name: "Google Play", file: "google-play", width: 180, height: 53, url: links.android },
    { name: "AppGallery", file: "app-gallery", width: 564, height: 168, url: links.gallery },
  ];
  return (
    <ul className={`flex flex-wrap items-center gap-3 ${className}`} dir="ltr">
      {stores.map((s) => {
        // eslint-disable-next-line @next/next/no-img-element -- a local SVG needs no image optimisation
        const badge = <img src={`/badges/${s.file}.svg`} alt={s.name} width={s.width} height={s.height} className="h-12 w-auto" />;
        return (
          <li key={s.name}>
            {s.url ? (
              <a href={s.url} target="_blank" rel="noopener" className="block transition-transform hover:-translate-y-0.5">{badge}</a>
            ) : (
              badge
            )}
          </li>
        );
      })}
    </ul>
  );
}
