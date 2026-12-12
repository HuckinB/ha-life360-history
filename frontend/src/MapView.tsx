import { useEffect, useRef } from "react";
import L from "leaflet";
import type { DayData, Member } from "./types";
import { colorFor, positionAt } from "./util";

interface Props {
  day: DayData | null;
  members: Member[];
  visible: Set<string>;
  t: number;
  focus: { lat: number; lon: number } | null;
  dark: boolean;
}

export default function MapView({ day, members, visible, t, focus, dark }: Props) {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const trails = useRef<L.LayerGroup | null>(null);
  const pins = useRef<Map<string, L.Marker>>(new Map());
  const fitted = useRef<DayData | null>(null);

  useEffect(() => {
    if (!el.current || map.current) return;
    const m = L.map(el.current, { zoomControl: false, attributionControl: true }).setView([52.04, -1.32], 10);
    L.tileLayer("https://{s}.basemaps.cartocdn.com/{style}/{z}/{x}/{y}{r}.png", {
      maxZoom: 19, subdomains: "abcd", style: dark ? "dark_all" : "light_all",
      attribution: "&copy; OpenStreetMap &copy; CARTO",
    } as L.TileLayerOptions).addTo(m);
    L.control.zoom({ position: "bottomright" }).addTo(m);
    trails.current = L.layerGroup().addTo(m);
    map.current = m;
    const ro = new ResizeObserver(() => m.invalidateSize());
    ro.observe(el.current);
    return () => { ro.disconnect(); m.remove(); map.current = null; pins.current.clear(); };
  }, [dark]);

  // Trails up to the scrubbed time.
  useEffect(() => {
    const m = map.current, layer = trails.current;
    if (!m || !layer) return;
    layer.clearLayers();
    const bounds: L.LatLngTuple[] = [];
    members.forEach((mem, i) => {
      const d = day?.members[mem.entity_id];
      if (!d || !visible.has(mem.entity_id)) return;
      const colour = colorFor(i);
      const seen = d.fixes.filter((f) => f[0] <= t);
      if (seen.length > 1) {
        const pts = seen.map((f) => [f[1], f[2]] as L.LatLngTuple);
        L.polyline(pts, { color: colour, weight: 5, opacity: 0.9, lineCap: "round", lineJoin: "round" }).addTo(layer);
      }
      d.fixes.forEach((f) => bounds.push([f[1], f[2]]));
      d.segments.forEach((s) => {
        if (s.type === "stay" && s.start <= t) {
          L.circleMarker([s.lat, s.lon], { radius: 5, color: colour, fillColor: colour, fillOpacity: 0.5, weight: 1 })
            .bindTooltip(s.label).addTo(layer);
        }
      });
    });
    if (day && fitted.current !== day && bounds.length) {
      m.fitBounds(L.latLngBounds(bounds).pad(0.15), { maxZoom: 15 });
      fitted.current = day;
    }
  }, [day, members, visible, t]);

  // Moving pins.
  useEffect(() => {
    const m = map.current;
    if (!m) return;
    const live = new Set<string>();
    members.forEach((mem, i) => {
      const d = day?.members[mem.entity_id];
      const pos = d && visible.has(mem.entity_id) ? positionAt(d.fixes, t) : null;
      if (!pos) return;
      live.add(mem.entity_id);
      let pin = pins.current.get(mem.entity_id);
      if (!pin) {
        const icon = L.divIcon({
          className: "", iconSize: [34, 34], iconAnchor: [17, 17],
          html: `<div class="l3-pin" style="--c:${colorFor(i)};${mem.picture ? `background-image:url('${mem.picture}')` : ""}">${mem.picture ? "" : mem.name.slice(0, 1)}</div>`,
        });
        pin = L.marker([pos.lat, pos.lon], { icon, title: mem.name }).addTo(m);
        pins.current.set(mem.entity_id, pin);
      } else pin.setLatLng([pos.lat, pos.lon]);
    });
    for (const [id, pin] of pins.current) if (!live.has(id)) { pin.remove(); pins.current.delete(id); }
  }, [day, members, visible, t]);

  useEffect(() => { if (focus && map.current) map.current.setView([focus.lat, focus.lon], 15); }, [focus]);

  return <div ref={el} className="l3-map" />;
}
