import { useEffect, useRef } from "react";
import L from "leaflet";
import type { DayData, Member, WheelzLiveData } from "./types";
import { colorFor, positionAt } from "./util";

interface Props {
  day: DayData | null;
  members: Member[];
  visible: Set<string>;
  t: number;
  focus: { lat: number; lon: number } | null;
  dark: boolean;
  wheelzLive?: WheelzLiveData["live"];
}

export default function MapView({ day, members, visible, t, focus, dark, wheelzLive }: Props) {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const trails = useRef<L.LayerGroup | null>(null);
  const pins = useRef<Map<string, L.Marker>>(new Map());
  const livePins = useRef<Map<string, L.Marker>>(new Map());
  const fitted = useRef<DayData | null>(null);

  useEffect(() => {
    if (!el.current || map.current) return;
    const m = L.map(el.current, { zoomControl: false, attributionControl: true }).setView([52.04, -1.32], 10);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19, referrerPolicy: "strict-origin-when-cross-origin", className: dark ? "l3-tiles-dark" : "", attribution: "&copy; OpenStreetMap contributors",
    }).addTo(m);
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
      if (wheelzLive && wheelzLive[mem.entity_id]) return; // live Wheelz marker replaces trail + pin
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
  }, [day, members, visible, t, wheelzLive]);

  // Moving pins.
  useEffect(() => {
    const m = map.current;
    if (!m) return;
    const live = new Set<string>();
    members.forEach((mem, i) => {
      if (wheelzLive && wheelzLive[mem.entity_id]) return; // live Wheelz marker replaces trail + pin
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
  }, [day, members, visible, t, wheelzLive]);

  // Live Wheelz driving positions - a distinct marker, more accurate in real time than the
  // Life360-derived pin above since Wheelz reports every few seconds while driving.
  useEffect(() => {
    const m = map.current;
    if (!m) return;
    const seen = new Set<string>();
    for (const [entityId, pos] of Object.entries(wheelzLive ?? {})) {
      if (!visible.has(entityId)) continue;
      seen.add(entityId);
      const i = members.findIndex((mm) => mm.entity_id === entityId);
      let pin = livePins.current.get(entityId);
      if (!pin) {
        const icon = L.divIcon({
          className: "", iconSize: [30, 30], iconAnchor: [15, 15],
          html: `<div class="l3-pin" style="--c:${colorFor(i)};border-color:#fff;box-shadow:0 0 0 3px color-mix(in srgb, var(--c) 55%, transparent)"><svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11h1a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-1v1a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H7v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-1H3a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1zm2.1 0h9.8l-1-3H8.1z"/></svg></div>`,
        });
        pin = L.marker([pos.lat, pos.lon], { icon, title: "Driving now (Wheelz)", zIndexOffset: 500 }).addTo(m);
        livePins.current.set(entityId, pin);
      } else pin.setLatLng([pos.lat, pos.lon]);
    }
    for (const [id, pin] of livePins.current) if (!seen.has(id)) { pin.remove(); livePins.current.delete(id); }
  }, [wheelzLive, members, visible]);

  useEffect(() => { if (focus && map.current) map.current.setView([focus.lat, focus.lon], 15); }, [focus]);

  return <div ref={el} className="l3-map" />;
}
