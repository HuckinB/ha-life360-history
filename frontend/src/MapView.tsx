import { useEffect, useRef } from "react";
import L from "leaflet";
import type { DayData, Member, WheelzLiveData } from "./types";
import { colorFor, positionAt } from "./util";

interface Props {
  day: DayData | null;
  members: Member[];
  visible: Set<string>;
  t: number;
  now: number;
  focus: { lat: number; lon: number } | null;
  dark: boolean;
  wheelzLive?: WheelzLiveData["live"];
  followId?: string | null;
  onLocate?: (entityId: string) => void;
}

// How close the scrubber has to be to the actual current time before we treat someone
// who's driving as "being viewed live" and hide their scrub trail/pin behind the live marker.
const LIVE_SCRUB_WINDOW_S = 120;

export default function MapView({ day, members, visible, t, now, focus, dark, wheelzLive, followId, onLocate }: Props) {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const trails = useRef<L.LayerGroup | null>(null);
  const liveRoutes = useRef<L.LayerGroup | null>(null);
  const pins = useRef<Map<string, L.Marker>>(new Map());
  const livePins = useRef<Map<string, L.Marker>>(new Map());
  const liveRaf = useRef<Map<string, number>>(new Map());
  const fitted = useRef<DayData | null>(null);

  // Glide a live marker to its new position over the poll interval instead of
  // teleporting there, so it reads as movement rather than a jump every few seconds.
  const glideTo = (pin: L.Marker, lat: number, lon: number, id: string, ms = 3600) => {
    const prevFrame = liveRaf.current.get(id);
    if (prevFrame) cancelAnimationFrame(prevFrame);
    const from = pin.getLatLng();
    const start = performance.now();
    const step = (now: number) => {
      const k = Math.min(1, (now - start) / ms);
      pin.setLatLng([from.lat + (lat - from.lat) * k, from.lng + (lon - from.lng) * k]);
      if (k < 1) liveRaf.current.set(id, requestAnimationFrame(step));
      else liveRaf.current.delete(id);
    };
    liveRaf.current.set(id, requestAnimationFrame(step));
  };

  useEffect(() => {
    if (!el.current || map.current) return;
    const m = L.map(el.current, { zoomControl: false, attributionControl: true }).setView([52.04, -1.32], 10);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19, referrerPolicy: "strict-origin-when-cross-origin", className: dark ? "l3-tiles-dark" : "", attribution: "&copy; OpenStreetMap contributors",
    }).addTo(m);
    L.control.zoom({ position: "bottomright" }).addTo(m);
    trails.current = L.layerGroup().addTo(m);
    liveRoutes.current = L.layerGroup().addTo(m);
    map.current = m;
    const ro = new ResizeObserver(() => m.invalidateSize());
    ro.observe(el.current);
    return () => {
      ro.disconnect(); m.remove(); map.current = null; pins.current.clear();
      for (const raf of liveRaf.current.values()) cancelAnimationFrame(raf);
      liveRaf.current.clear();
    };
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
      // Only hide the scrub trail/pin while actually looking at "now" - scrub back
      // in time and it reappears, even for someone currently driving.
      if (wheelzLive && wheelzLive[mem.entity_id] && Math.abs(t - now) < LIVE_SCRUB_WINDOW_S) return;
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
  }, [day, members, visible, t, now, wheelzLive]);

  // Moving pins.
  useEffect(() => {
    const m = map.current;
    if (!m) return;
    const live = new Set<string>();
    members.forEach((mem, i) => {
      // Only hide the scrub trail/pin while actually looking at "now" - scrub back
      // in time and it reappears, even for someone currently driving.
      if (wheelzLive && wheelzLive[mem.entity_id] && Math.abs(t - now) < LIVE_SCRUB_WINDOW_S) return;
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
        pin.on("click", () => onLocate?.(mem.entity_id));
        pins.current.set(mem.entity_id, pin);
      } else pin.setLatLng([pos.lat, pos.lon]);
    });
    for (const [id, pin] of pins.current) if (!live.has(id)) { pin.remove(); pins.current.delete(id); }
  }, [day, members, visible, t, now, wheelzLive, onLocate]);

  // Live Wheelz driving positions - a distinct marker, more accurate in real time than the
  // Life360-derived pin above since Wheelz reports every few seconds while driving.
  useEffect(() => {
    const m = map.current, routeLayer = liveRoutes.current;
    if (!m || !routeLayer) return;
    const seen = new Set<string>();
    routeLayer.clearLayers();
    for (const [entityId, pos] of Object.entries(wheelzLive ?? {})) {
      if (!visible.has(entityId)) continue;
      seen.add(entityId);
      const i = members.findIndex((mm) => mm.entity_id === entityId);
      const name = members[i]?.name ?? "Driving now";
      const colour = colorFor(i);
      const following = followId === entityId;

      if (pos.route && pos.route.length > 1) {
        L.polyline(pos.route.map(([lat, lon]) => [lat, lon] as L.LatLngTuple), {
          color: colour, weight: 4, opacity: 0.55, lineCap: "round", lineJoin: "round", dashArray: "1 8",
        }).addTo(routeLayer);
      }

      const speedLabel = pos.speed_mph != null ? `${Math.round(pos.speed_mph)} mph` : "";
      let pin = livePins.current.get(entityId);
      if (!pin) {
        const icon = L.divIcon({
          className: "", iconSize: [30, 30], iconAnchor: [15, 15],
          html: `<div class="l3-pin" style="--c:${colour};border-color:#fff;box-shadow:0 0 0 3px color-mix(in srgb, var(--c) 55%, transparent)">`
            + `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" style="${pos.heading != null ? `transform:rotate(${pos.heading}deg)` : ""}">`
            + `<path d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11h1a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-1v1a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H7v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-1H3a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1zm2.1 0h9.8l-1-3H8.1z"/></svg></div>`,
        });
        pin = L.marker([pos.lat, pos.lon], { icon, title: `${name} - driving now (Wheelz)`, zIndexOffset: 500 }).addTo(m);
        pin.on("click", () => onLocate?.(entityId));
        pin.bindTooltip("", { permanent: true, direction: "top", offset: [0, -16], className: "l3-live-label" });
        livePins.current.set(entityId, pin);
      } else {
        glideTo(pin, pos.lat, pos.lon, entityId);
      }
      pin.setTooltipContent(`${name}${speedLabel ? ` · ${speedLabel}` : ""}${following ? " · tracking" : ""}`);
      // Pan over the same span as the glide above (minus a hair) so the view drifts
      // along with the marker instead of snapping ahead of it and waiting.
      if (following) m.panTo([pos.lat, pos.lon], { animate: true, duration: 3.4, easeLinearity: 1 });
    }
    for (const [id, pin] of livePins.current) if (!seen.has(id)) {
      pin.remove(); livePins.current.delete(id);
      const raf = liveRaf.current.get(id);
      if (raf) { cancelAnimationFrame(raf); liveRaf.current.delete(id); }
    }
  }, [wheelzLive, members, visible, followId, onLocate]);

  useEffect(() => { if (focus && map.current) map.current.setView([focus.lat, focus.lon], 15); }, [focus]);

  return <div ref={el} className="l3-map" />;
}
