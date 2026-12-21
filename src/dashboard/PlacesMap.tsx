"use client";

import * as maplibregl from "maplibre-gl";
import type { GeoJSONSource, MapGeoJSONFeature } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { useEffect, useRef, useState } from "react";
import { peopleAt } from "./places-actions";

export type Point = { lat: number; lng: number; day: string };
type Labels = { clusters: string; heatmap: string; records: string; people: string; dates: string };

// Free tiles, no key. The plugin is what makes Arabic labels join up correctly.
const STYLE = "https://tiles.openfreemap.org/styles/liberty";
const RTL = "https://unpkg.com/@mapbox/mapbox-gl-rtl-text@0.3.0/dist/mapbox-gl-rtl-text.js";
const EGYPT: [[number, number], [number, number]] = [[24.6, 22], [36.9, 31.8]];
const CLUSTER_LAYERS = ["circles", "count", "points"];

export function PlacesMap({ points, lang, days, kind, l }: { points: Point[]; lang: "ar" | "en"; days: number; kind: string | null; l: Labels }) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);
  const [view, setView] = useState<"clusters" | "heatmap">("clusters");

  useEffect(() => {
    if (maplibregl.getRTLTextPluginStatus() === "unavailable") void maplibregl.setRTLTextPlugin(RTL, true);
    const m = new maplibregl.Map({ container: box.current!, style: STYLE, bounds: EGYPT });
    map.current = m;
    m.addControl(new maplibregl.NavigationControl({ showCompass: false }));
    m.on("load", () => {
      for (const layer of m.getStyle().layers) {
        if (layer.type === "symbol" && JSON.stringify(layer.layout?.["text-field"] ?? "").includes("name"))
          m.setLayoutProperty(layer.id, "text-field", ["coalesce", ["get", `name:${lang}`], ["get", "name"]]);
      }
      const data = {
        type: "FeatureCollection" as const,
        features: points.map((p) => ({ type: "Feature" as const, geometry: { type: "Point" as const, coordinates: [p.lng, p.lat] }, properties: p })),
      };
      m.addSource("records", { type: "geojson", data, cluster: true, clusterMaxZoom: 15, clusterRadius: 50 });
      m.addSource("heat-records", { type: "geojson", data });
      m.addLayer({ id: "heat", type: "heatmap", source: "heat-records", layout: { visibility: "none" } });
      m.addLayer({
        id: "circles", type: "circle", source: "records", filter: ["has", "point_count"],
        paint: {
          "circle-color": ["step", ["get", "point_count"], "#d9f24f", 25, "#a8c81e", 100, "#5f7a0c"],
          "circle-radius": ["step", ["get", "point_count"], 16, 25, 22, 100, 30],
          "circle-stroke-width": 2, "circle-stroke-color": "#111",
        },
      });
      m.addLayer({
        id: "count", type: "symbol", source: "records", filter: ["has", "point_count"],
        layout: { "text-field": ["get", "point_count_abbreviated"], "text-font": ["Noto Sans Bold"], "text-size": 13 },
        paint: { "text-color": ["step", ["get", "point_count"], "#111", 100, "#fff"] },
      });
      m.addLayer({
        id: "points", type: "circle", source: "records", filter: ["!", ["has", "point_count"]],
        paint: { "circle-color": "#d9f24f", "circle-radius": 7, "circle-stroke-width": 2, "circle-stroke-color": "#111" },
      });

      const show = async (at: [number, number], features: Point[]) => {
        const dates = features.map((f) => f.day).sort();
        const people = await peopleAt(features.map((f) => [f.lat, f.lng]), days, kind);
        const el = document.createElement("div");
        el.dir = lang === "ar" ? "rtl" : "ltr";
        el.style.cssText = "font:600 13px/1.7 inherit;color:#111";
        el.innerText = [
          `${l.records}: ${features.length}`,
          `${l.people}: ${people ?? "—"}`,
          `${l.dates}: ${dates[0]}${dates.at(-1) === dates[0] ? "" : ` → ${dates.at(-1)}`}`,
        ].join("\n");
        new maplibregl.Popup().setLngLat(at).setDOMContent(el).addTo(m);
      };
      const at = (f: MapGeoJSONFeature) => (f.geometry as GeoJSON.Point).coordinates as [number, number];
      m.on("click", "circles", async (e) => {
        const f = e.features![0];
        const src = m.getSource("records") as GeoJSONSource;
        const leaves = await src.getClusterLeaves(f.properties.cluster_id, f.properties.point_count, 0);
        void show(at(f), leaves.map((x) => x.properties as Point));
        m.easeTo({ center: at(f), zoom: await src.getClusterExpansionZoom(f.properties.cluster_id) });
      });
      // Several records can share one rounded point: take everything under the click.
      m.on("click", "points", (e) => void show(at(e.features![0]), e.features!.map((f) => f.properties as Point)));
      for (const id of ["circles", "points"]) {
        m.on("mouseenter", id, () => (m.getCanvas().style.cursor = "pointer"));
        m.on("mouseleave", id, () => (m.getCanvas().style.cursor = ""));
      }
    });
    return () => m.remove();
  }, [points, lang, days, kind, l]);

  useEffect(() => {
    const m = map.current;
    if (!m) return;
    const apply = () => {
      if (!m.getLayer("heat")) return;
      m.setLayoutProperty("heat", "visibility", view === "heatmap" ? "visible" : "none");
      for (const id of CLUSTER_LAYERS) m.setLayoutProperty(id, "visibility", view === "clusters" ? "visible" : "none");
    };
    if (m.getLayer("heat")) apply();
    else void m.once("load", apply);
  }, [view, points]);

  return (
    <div className="mb-4">
      <div className="mb-2 flex gap-2">
        {(["clusters", "heatmap"] as const).map((v) => (
          <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} className={`rounded-full border px-4 py-2 text-sm font-semibold ${view === v ? "border-transparent bg-d-ink text-white" : "border-d-line bg-d-card"}`}>
            {l[v]}
          </button>
        ))}
      </div>
      {/* The dashboard is drawn at 80% (globals.css); 125% here cancels it so clicks land where the mouse is. */}
      <div className="overflow-hidden rounded-3xl border border-d-line">
        <div ref={box} style={{ zoom: 1.25, height: "55dvh" }} />
      </div>
    </div>
  );
}
