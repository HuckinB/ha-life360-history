import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBackwardStep, faChevronLeft, faChevronRight, faCar, faMapLocationDot, faChartColumn, faPause, faPlay, faPersonWalking } from "@fortawesome/free-solid-svg-icons";
import MapView from "./MapView";
import Stats from "./Stats";
import type { DayData, Hass, Overview, Trip } from "./types";
import { addDays, colorFor, fmtDateTime, fmtDur, fmtMiles, fmtTime, isoDate } from "./util";

const SPEEDS = [60, 300, 900, 1800]; // timeline seconds per real second

export default function App({ hass }: { hass: Hass }) {
  const [ov, setOv] = useState<Overview | null>(null);
  const [tab, setTab] = useState<"map" | "stats">("map");
  const [groupId, setGroupId] = useState("all");
  const [date, setDate] = useState(isoDate(new Date()));
  const [day, setDay] = useState<DayData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [hidden, setHidden] = useState<Set<string>>(new Set());
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(SPEEDS[1]);
  const [focus, setFocus] = useState<{ lat: number; lon: number } | null>(null);
  const dark = hass.themes?.darkMode ?? true;

  useEffect(() => {
    hass.callWS<Overview>({ type: "life360_history/overview" }).then((o) => {
      setOv(o);
      const fam = o.groups.find((g) => g.name.toLowerCase() === "family");
      setGroupId(fam?.id ?? o.default_group);
    }).catch((e) => setError(e?.message ?? String(e)));
  }, [hass]);

  const group = ov?.groups.find((g) => g.id === groupId) ?? null;
  const members = useMemo(() => ov?.members ?? [], [ov]);
  const groupMembers = useMemo(() => members.filter((m) => group?.entity_ids.includes(m.entity_id)), [members, group]);
  const visible = useMemo(() => new Set(groupMembers.map((m) => m.entity_id).filter((e) => !hidden.has(e))), [groupMembers, hidden]);

  useEffect(() => {
    if (!ov || !group) return;
    let live = true;
    setPlaying(false);
    hass.callWS<DayData>({ type: "life360_history/day", date, group_id: groupId }).then((d) => {
      if (!live) return;
      setDay(d);
      const now = ov.now;
      setT(now >= d.start && now < d.end ? now : d.end - 1);
    }).catch((e) => live && setError(e?.message ?? String(e)));
    return () => { live = false; };
  }, [hass, ov, group, groupId, date]);

  // Playback.
  const raf = useRef(0);
  useEffect(() => {
    if (!playing || !day) return;
    let last = performance.now();
    const tick = (n: number) => {
      const dt = (n - last) / 1000; last = n;
      setT((cur) => {
        const next = cur + dt * speed;
        if (next >= day.end - 1) { setPlaying(false); return day.end - 1; }
        return next;
      });
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [playing, speed, day]);

  const toggle = useCallback((id: string) => setHidden((h) => { const n = new Set(h); n.has(id) ? n.delete(id) : n.add(id); return n; }), []);

  if (error) return <div className="p-6 text-red-400">Could not load: {error}</div>;
  if (!ov) return <div className="p-6 l3-muted">Loading…</div>;
  const tz = ov.time_zone;
  const trips = groupMembers.flatMap((m) =>
    (day?.members[m.entity_id]?.segments ?? []).filter((s): s is Trip => s.type === "trip" && visible.has(m.entity_id)).map((s) => ({ m, s })),
  ).sort((a, b) => a.s.start - b.s.start);
  const today = isoDate(new Date());

  return (
    <div className="l3-root flex flex-col gap-3 p-3">
      <div className="flex flex-wrap items-center gap-2">
        <div className="text-lg font-semibold mr-2">Life360 History</div>
        <select className="l3-select" value={groupId} onChange={(e) => { setGroupId(e.target.value); setHidden(new Set()); }}>
          {ov.groups.map((g) => <option key={g.id} value={g.id}>{g.name} ({g.entity_ids.length})</option>)}
        </select>
        <button className="l3-btn" data-active={tab === "map"} onClick={() => setTab("map")}><FontAwesomeIcon icon={faMapLocationDot} />Map</button>
        <button className="l3-btn" data-active={tab === "stats"} onClick={() => setTab("stats")}><FontAwesomeIcon icon={faChartColumn} />Stats</button>
        <div className="ml-auto text-xs l3-muted">{ov.fix_count.toLocaleString()} reports stored{ov.bounds ? `, since ${fmtDateTime(ov.bounds[0], tz)}` : ""}</div>
      </div>

      {tab === "stats" ? (
        <div className="min-h-0 flex-1"><Stats hass={hass} groupId={groupId} members={members} groupEntities={group?.entity_ids ?? []} /></div>
      ) : (
        <div className="grid min-h-0 flex-1 gap-3 lg:grid-cols-[280px_1fr]" style={{ height: "calc(100vh - 110px)" }}>
          <div className="l3-card flex min-h-0 flex-col overflow-hidden">
            <div className="flex items-center gap-1 border-b p-2">
              <button className="l3-btn" onClick={() => setDate(addDays(date, -1))}><FontAwesomeIcon icon={faChevronLeft} /></button>
              <input type="date" className="l3-input flex-1" value={date} max={today} onChange={(e) => e.target.value && setDate(e.target.value)} />
              <button className="l3-btn" disabled={date >= today} onClick={() => setDate(addDays(date, 1))}><FontAwesomeIcon icon={faChevronRight} /></button>
            </div>
            <div className="overflow-auto">
              {groupMembers.map((m) => {
                const i = members.indexOf(m);
                const d = day?.members[m.entity_id];
                const n = d?.fixes.length ?? 0;
                return (
                  <label key={m.entity_id} className="flex cursor-pointer items-center gap-2 border-b px-3 py-2 text-sm hover:bg-white/5">
                    <input type="checkbox" checked={visible.has(m.entity_id)} onChange={() => toggle(m.entity_id)} style={{ accentColor: colorFor(i) }} />
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: colorFor(i) }} />
                    <span className="flex-1 truncate">{m.name}</span>
                    <span className="l3-muted text-xs">{n ? `${n} pts` : "no data"}</span>
                  </label>
                );
              })}
              <div className="p-2 text-xs l3-muted">Trips</div>
              {trips.length === 0 && <div className="px-3 pb-3 text-sm l3-muted">No trips recorded this day.</div>}
              {trips.map(({ m, s }) => (
                <button key={m.entity_id + s.start} className="block w-full border-t px-3 py-2 text-left text-sm hover:bg-white/5"
                  onClick={() => { setT(s.start); const p = s.points[0]; if (p) setFocus({ lat: p[1], lon: p[2] }); }}>
                  <div className="flex items-center gap-2"><FontAwesomeIcon icon={s.driving ? faCar : faPersonWalking} />
                    <span className="truncate font-medium">{m.name}</span><span className="ml-auto l3-muted text-xs">{fmtTime(s.start, tz)}</span></div>
                  <div className="l3-muted text-xs">{s.from ?? "?"} → {s.to ?? "on the move"} · {fmtMiles(s.distance_m)} · {fmtDur(s.end - s.start)}{s.sparse ? " · estimated" : ""}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex min-h-0 flex-col gap-2">
            <div className="min-h-0 flex-1"><MapView day={day} members={members} visible={visible} t={t} focus={focus} dark={dark} /></div>
            <div className="l3-card flex items-center gap-3 p-3">
              <button className="l3-btn" onClick={() => day && setT(day.start)} title="Start of day"><FontAwesomeIcon icon={faBackwardStep} /></button>
              <button className="l3-btn" data-active={playing} onClick={() => setPlaying((p) => !p)}><FontAwesomeIcon icon={playing ? faPause : faPlay} /></button>
              <input type="range" className="l3-range" min={day?.start ?? 0} max={(day?.end ?? 1) - 1} step={30} value={t} onChange={(e) => { setPlaying(false); setT(Number(e.target.value)); }} />
              <div className="w-14 text-right tabular-nums">{fmtTime(t, tz)}</div>
              <select className="l3-select" value={speed} onChange={(e) => setSpeed(Number(e.target.value))} title="Playback speed">
                {SPEEDS.map((s) => <option key={s} value={s}>{s / 60} min/s</option>)}
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
