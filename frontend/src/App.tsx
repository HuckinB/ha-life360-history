import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBackwardStep, faChevronLeft, faChevronRight, faCar, faMapLocationDot, faChartColumn, faPause, faPlay, faPersonWalking, faUsers, faBars, faTimeline, faLocationDot, faLocationCrosshairs, faArrowsRotate, faLink, faXmark, faThumbtack } from "@fortawesome/free-solid-svg-icons";
import MapView from "./MapView";
import Stats from "./Stats";
import Day from "./Day";
import Places from "./Places";
import Links from "./Links";
import type { DayData, Hass, Overview, Trip, WheelzLiveData } from "./types";
import { addDays, colorFor, fmtDateTime, fmtDur, fmtMiles, fmtTime, isoDate, positionAt } from "./util";

const SPEEDS = [60, 300, 900, 1800]; // timeline seconds per real second

export default function App({ hass }: { hass: Hass }) {
  const [ov, setOv] = useState<Overview | null>(null);
  const [tab, setTab] = useState<"map" | "day" | "stats" | "places" | "links">("map");
  const [wheelzLinks, setWheelzLinks] = useState<Record<string, string>>({});
  const [wheelzLive, setWheelzLive] = useState<WheelzLiveData["live"]>({});
  const [groupId, setGroupId] = useState("all");
  const [date, setDate] = useState(isoDate(new Date()));
  const [day, setDay] = useState<DayData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [hidden, setHidden] = useState<Set<string>>(new Set());
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(SPEEDS[1]);
  const [refreshing, setRefreshing] = useState(false);
  const [peopleOpen, setPeopleOpen] = useState(() => window.innerHeight > 720);
  const [tripsOpen, setTripsOpen] = useState(() => window.innerHeight > 720);
  const [focus, setFocus] = useState<{ lat: number; lon: number } | null>(null);
  const [followId, setFollowId] = useState<string | null>(null);
  const dark = hass.themes?.darkMode ?? true;

  useEffect(() => {
    hass.callWS<Overview>({ type: "life360_history/overview" }).then((o) => {
      setOv(o);
      setWheelzLinks(o.wheelz_links);
      const preferred = o.preferred_group && o.groups.some((g) => g.id === o.preferred_group) ? o.preferred_group : null;
      const fam = o.groups.find((g) => g.name.toLowerCase() === "family");
      setGroupId(preferred ?? fam?.id ?? o.default_group);
    }).catch((e) => setError(e?.message ?? String(e)));
  }, [hass]);

  const setDefaultGroup = useCallback((id: string) => {
    hass.callWS({ type: "life360_history/set_default_group", group_id: id }).catch(() => {});
    setOv((o) => o && { ...o, preferred_group: id });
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

  // Jump the map to someone's current location; if they're driving right now, keep
  // smoothly tracking them (clicking again, or the same person's live marker, stops it).
  const locate = useCallback((entityId: string) => {
    setTab("map");
    const live = wheelzLive[entityId];
    if (live) {
      setFocus({ lat: live.lat, lon: live.lon });
      setFollowId((f) => (f === entityId ? null : entityId));
      return;
    }
    setFollowId(null);
    const d = day?.members[entityId];
    const pos = d ? positionAt(d.fixes, t) : null;
    if (pos) setFocus({ lat: pos.lat, lon: pos.lon });
  }, [wheelzLive, day, t]);

  // Live Wheelz driving positions, polled while watching the map on today's date.
  useEffect(() => {
    if (!ov?.wheelz_available || tab !== "map" || date !== isoDate(new Date())) return;
    let live = true;
    const poll = () => hass.callWS<WheelzLiveData>({ type: "life360_history/wheelz_live" })
      .then((r) => live && setWheelzLive(r.live)).catch(() => {});
    poll();
    const id = setInterval(poll, 4000); // matches the backend's watchLiveDrive cadence
    return () => { live = false; clearInterval(id); };
  }, [hass, ov, tab, date]);

  // Stop tracking automatically once the person we're following isn't driving any more.
  useEffect(() => {
    if (followId && !wheelzLive[followId]) setFollowId(null);
  }, [wheelzLive, followId]);

  if (error) return <div className="l3-root" style={{ padding: 24, color: "#f87171" }}>Could not load: {error}</div>;
  if (!ov) return <div className="l3-root l3-muted" style={{ padding: 24 }}>Loading…</div>;
  const tz = ov.time_zone;
  const trips = groupMembers.flatMap((m) =>
    (day?.members[m.entity_id]?.segments ?? []).filter((s): s is Trip => s.type === "trip" && visible.has(m.entity_id)).map((s) => ({ m, s })),
  ).sort((a, b) => b.s.start - a.s.start); // newest first
  const today = isoDate(new Date());
  const span = day ? day.end - day.start : 1;
  const dayLabel = new Date(date + "T12:00:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  const initials = (n: string) => n.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();

  return (
    <div className="l3-root">
      {tab === "map" && <MapView day={day} members={members} visible={visible} t={t} now={ov.now} focus={focus} dark={dark} wheelzLive={wheelzLive} followId={followId} onLocate={locate} />}

      <div className="l3-glass" style={{ position: "absolute", top: 16, left: 16, right: 16, zIndex: 1000, display: "flex", alignItems: "center", gap: 10, padding: "8px 10px 8px 16px", flexWrap: "wrap" }}>
        {tab === "map" && <button className="l3-btn l3-icon" data-active={peopleOpen || tripsOpen}
          onClick={() => { const next = !(peopleOpen || tripsOpen); setPeopleOpen(next); setTripsOpen(next); }}
          title="Show/hide the people and trips panels"><FontAwesomeIcon icon={faBars} /></button>}
        <div style={{ fontWeight: 700, letterSpacing: "-.01em" }}>Life360 History</div>
        <label style={{ position: "relative", display: "inline-flex", alignItems: "center", marginLeft: 8 }}>
          <FontAwesomeIcon icon={faUsers} className="l3-muted" style={{ position: "absolute", left: 12, pointerEvents: "none", fontSize: 12 }} />
          <select className="l3-select" style={{ paddingLeft: 32 }} value={groupId} onChange={(e) => { setGroupId(e.target.value); setHidden(new Set()); }}>
            {ov.groups.map((g) => <option key={g.id} value={g.id}>{g.name} · {g.entity_ids.length}</option>)}
          </select>
        </label>
        <button className="l3-btn l3-icon" data-active={ov.preferred_group === groupId}
          title={ov.preferred_group === groupId ? "Default group - shown whenever you open this" : "Make this the default group shown on open"}
          onClick={() => setDefaultGroup(groupId)}>
          <FontAwesomeIcon icon={faThumbtack} />
        </button>
        <div style={{ display: "flex", gap: 6, marginLeft: 4 }}>
          <button className="l3-btn" data-active={tab === "map"} onClick={() => setTab("map")}><FontAwesomeIcon icon={faMapLocationDot} />Map</button>
          <button className="l3-btn" data-active={tab === "day"} onClick={() => setTab("day")}><FontAwesomeIcon icon={faTimeline} />Day</button>
          <button className="l3-btn" data-active={tab === "stats"} onClick={() => setTab("stats")}><FontAwesomeIcon icon={faChartColumn} />Stats</button>
          <button className="l3-btn" data-active={tab === "places"} onClick={() => setTab("places")}><FontAwesomeIcon icon={faLocationDot} />Places</button>
          {ov.wheelz_available && <button className="l3-btn" data-active={tab === "links"} onClick={() => setTab("links")}><FontAwesomeIcon icon={faLink} />Wheelz</button>}
        </div>
        {tab === "map" && followId && (
          <button className="l3-btn" style={{ background: "color-mix(in srgb, var(--accent) 22%, transparent)" }} onClick={() => setFollowId(null)}>
            <FontAwesomeIcon icon={faLocationCrosshairs} />
            Tracking {members.find((m) => m.entity_id === followId)?.name.split(" ")[0] ?? "them"}
            <FontAwesomeIcon icon={faXmark} style={{ marginLeft: 4 }} />
          </button>
        )}
        <button className="l3-btn" style={{ marginLeft: "auto" }} title="Ask Life360 for fresh locations (shown for about a minute)" disabled={refreshing}
          onClick={async () => { setRefreshing(true); try { await hass.callWS({ type: "life360_history/refresh", entity_ids: [...visible].slice(0, 25) }); } finally { setTimeout(() => setRefreshing(false), 15000); } }}>
          <FontAwesomeIcon icon={faArrowsRotate} spin={refreshing} />{refreshing ? "Asked" : "Refresh now"}</button>
        <div className="l3-muted" style={{ fontSize: 12 }}>{ov.fix_count.toLocaleString()} reports{ov.bounds ? ` since ${fmtDateTime(ov.bounds[0], tz)}` : ""}</div>
      </div>

      {tab === "stats" ? (
        <div className="l3-page l3-scroll"><Stats hass={hass} groupId={groupId} members={members} groupEntities={group?.entity_ids ?? []} /></div>
      ) : tab === "day" ? (
        <div className="l3-page l3-scroll"><Day day={day} members={members} groupMembers={groupMembers} date={date} setDate={setDate} tz={tz} /></div>
      ) : tab === "places" ? (
        <div className="l3-page l3-scroll"><Places hass={hass} groupId={groupId} members={members} /></div>
      ) : tab === "links" ? (
        <div className="l3-page l3-scroll"><Links hass={hass} members={members} links={wheelzLinks} onLinksChanged={setWheelzLinks} /></div>
      ) : (
        <>
          {peopleOpen ? <div className="l3-glass l3-scroll" style={{ position: "absolute", top: 78, left: 16, bottom: 112, width: 316, zIndex: 900, display: "flex", flexDirection: "column", overflow: "auto", padding: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, padding: 2 }}>
              <button className="l3-btn l3-icon" onClick={() => setDate(addDays(date, -1))}><FontAwesomeIcon icon={faChevronLeft} /></button>
              <label style={{ flex: 1, textAlign: "center", position: "relative", cursor: "pointer" }}>
                <div style={{ fontWeight: 650, fontSize: 14 }}>{date === today ? "Today" : dayLabel.split(" ")[0]}</div>
                <div className="l3-muted" style={{ fontSize: 11 }}>{dayLabel.split(" ").slice(1).join(" ")}</div>
                <input type="date" value={date} max={today} onChange={(e) => e.target.value && setDate(e.target.value)}
                  style={{ position: "absolute", inset: 0, opacity: 0, cursor: "pointer", width: "100%" }} />
              </label>
              <button className="l3-btn l3-icon" disabled={date >= today} onClick={() => setDate(addDays(date, 1))}><FontAwesomeIcon icon={faChevronRight} /></button>
            </div>

            <div className="l3-section" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span>People</span>
              <button className="l3-btn l3-icon" style={{ width: 24, height: 24 }} title="Minimise" onClick={() => setPeopleOpen(false)}>
                <FontAwesomeIcon icon={faChevronLeft} style={{ fontSize: 10 }} />
              </button>
            </div>
            {groupMembers.map((m) => {
              const i = members.indexOf(m);
              const n = day?.members[m.entity_id]?.fixes.length ?? 0;
              const off = !visible.has(m.entity_id);
              const driving = !!wheelzLive[m.entity_id];
              return (
                <div key={m.entity_id} className="l3-row" style={{ paddingRight: 6 }}>
                  <button style={{ all: "unset", display: "flex", alignItems: "center", gap: ".65rem", flex: 1, minWidth: 0, cursor: "pointer" }}
                    onClick={() => toggle(m.entity_id)}>
                    <span className="l3-avatar" data-off={off} style={{ ["--c" as string]: colorFor(i), backgroundColor: colorFor(i), backgroundImage: m.picture ? `url(${m.picture})` : undefined }}>{m.picture ? "" : initials(m.name)}</span>
                    <span style={{ flex: 1, minWidth: 0, opacity: off ? 0.45 : 1 }}>
                      <span style={{ display: "block", fontSize: 14, fontWeight: 550, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{m.name}</span>
                      {driving && <span style={{ fontSize: 11, color: "var(--accent)" }}><FontAwesomeIcon icon={faCar} style={{ marginRight: 3, fontSize: 9 }} />Driving now</span>}
                    </span>
                  </button>
                  <span className="l3-pill">{n ? `${n}` : "none"}</span>
                  <button className="l3-btn l3-icon" title={driving ? "Jump to them and track live" : "Jump to their location"}
                    data-active={followId === m.entity_id}
                    style={{ width: 30, height: 30, marginLeft: 4 }}
                    onClick={(e) => { e.stopPropagation(); locate(m.entity_id); }}>
                    <FontAwesomeIcon icon={faLocationCrosshairs} />
                  </button>
                </div>
              );
            })}
          </div> : (
            <button className="l3-glass l3-btn" style={{ position: "absolute", top: 78, left: 16, zIndex: 900 }} onClick={() => setPeopleOpen(true)} title="Show people">
              <FontAwesomeIcon icon={faChevronRight} /><FontAwesomeIcon icon={faUsers} />
            </button>
          )}

          {tripsOpen ? <div className="l3-glass l3-scroll" style={{ position: "absolute", top: 78, right: 16, bottom: 112, width: 316, zIndex: 900, display: "flex", flexDirection: "column", overflow: "auto", padding: 10 }}>
            <div className="l3-section" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span>Trips · newest first</span>
              <button className="l3-btn l3-icon" style={{ width: 24, height: 24 }} title="Minimise" onClick={() => setTripsOpen(false)}>
                <FontAwesomeIcon icon={faChevronRight} style={{ fontSize: 10 }} />
              </button>
            </div>
            {trips.length === 0 && <div className="l3-muted" style={{ padding: "4px 12px 12px", fontSize: 13 }}>Nothing on the move this day.</div>}
            {trips.map(({ m, s }) => (
              <button key={m.entity_id + s.start} className="l3-row" style={{ alignItems: "flex-start" }}
                onClick={() => { setT(s.start); const p = s.points[0]; if (p) setFocus({ lat: p[1], lon: p[2] }); }}>
                <span className="l3-avatar" style={{ ["--c" as string]: colorFor(members.indexOf(m)), backgroundColor: "color-mix(in srgb, var(--c) 30%, transparent)", width: "2rem", height: "2rem", boxShadow: "none" }}>
                  <FontAwesomeIcon icon={s.driving ? faCar : faPersonWalking} />
                </span>
                <span style={{ flex: 1, minWidth: 0 }}>
                  <span style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5, fontWeight: 550 }}><span>{m.name.split(" ")[0]}</span><span className="l3-muted" style={{ fontWeight: 400 }}>{fmtTime(s.start, tz)}</span></span>
                  <span className="l3-muted" style={{ display: "block", fontSize: 12 }}>{s.from ?? "?"} → {s.to ?? "on the move"}</span>
                  <span className="l3-muted" style={{ display: "block", fontSize: 11.5 }}>{fmtMiles(s.distance_m)} · {fmtDur(s.end - s.start)}{s.sparse ? " · estimated" : ""}</span>
                  {s.wheelz && (
                    <span style={{ display: "block", fontSize: 11, color: "var(--accent)" }}>
                      <FontAwesomeIcon icon={faCar} style={{ marginRight: 4, fontSize: 9 }} />
                      {s.wheelz.max_mph != null ? `${Math.round(s.wheelz.max_mph)} mph peak` : ""}
                      {s.wheelz.stop_count != null ? ` · ${s.wheelz.stop_count} stops` : ""}
                      {s.wheelz.vehicle ? ` · ${s.wheelz.vehicle}` : ""}
                    </span>
                  )}
                </span>
              </button>
            ))}
          </div> : (
            <button className="l3-glass l3-btn" style={{ position: "absolute", top: 78, right: 16, zIndex: 900 }} onClick={() => setTripsOpen(true)} title="Show trips">
              <FontAwesomeIcon icon={faCar} /><FontAwesomeIcon icon={faChevronLeft} />
            </button>
          )}

          <div className="l3-glass" style={{ position: "absolute", left: 16, right: 16, bottom: 16, zIndex: 900, display: "flex", alignItems: "center", gap: 12, padding: "10px 16px 10px 12px" }}>
            <button className="l3-btn l3-play" onClick={() => setPlaying((p) => !p)}><FontAwesomeIcon icon={playing ? faPause : faPlay} /></button>
            <button className="l3-btn l3-icon" onClick={() => day && setT(day.start)} title="Back to midnight"><FontAwesomeIcon icon={faBackwardStep} /></button>
            <div className="l3-track">
              <div style={{ position: "absolute", left: 0, right: 0, top: "50%", height: 6, transform: "translateY(-50%)", borderRadius: 6, background: "var(--line)" }} />
              {day && trips.map(({ m, s }) => (
                <div key={m.entity_id + s.start} className="seg" style={{ left: `${((s.start - day.start) / span) * 100}%`, width: `${Math.max(0.6, ((s.end - s.start) / span) * 100)}%`, background: colorFor(members.indexOf(m)) }} />
              ))}
              {day && <div className="seg" style={{ left: 0, width: `${Math.min(100, ((t - day.start) / span) * 100)}%`, background: "color-mix(in srgb, var(--accent) 35%, transparent)", height: 6 }} />}
              <input type="range" className="l3-range" min={day?.start ?? 0} max={(day?.end ?? 1) - 1} step={30} value={t} onChange={(e) => { setPlaying(false); setT(Number(e.target.value)); }} />
            </div>
            <div style={{ width: 52, textAlign: "right", fontWeight: 650, fontVariantNumeric: "tabular-nums", fontSize: 15 }}>{fmtTime(t, tz)}</div>
            <select className="l3-select" value={speed} onChange={(e) => setSpeed(Number(e.target.value))} title="Playback speed">
              {SPEEDS.map((v) => <option key={v} value={v}>{v / 60}×min</option>)}
            </select>
          </div>
        </>
      )}
    </div>
  );
}
