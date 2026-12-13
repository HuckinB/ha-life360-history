import { useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight, faHandshake, faRightFromBracket, faRightToBracket } from "@fortawesome/free-solid-svg-icons";
import type { DayData, Member } from "./types";
import { addDays, colorFor, fmtDur, fmtTime, isoDate } from "./util";

interface Props { day: DayData | null; members: Member[]; groupMembers: Member[]; date: string; setDate: (d: string) => void; tz: string }

const PLACE_COLORS = ["#22c55e", "#f59e0b", "#a855f7", "#14b8a6", "#ec4899", "#84cc16", "#06b6d4", "#f97316", "#eab308", "#10b981", "#8b5cf6"];
const placeColor = (label: string) => {
  if (label === "Home") return "#60a5fa";
  let h = 0;
  for (const c of label) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return PLACE_COLORS[h % PLACE_COLORS.length];
};
const initials = (n: string) => n.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();

export default function Day({ day, members, groupMembers, date, setDate, tz }: Props) {
  const [hover, setHover] = useState<string | null>(null);
  const today = isoDate(new Date());
  const nameOf = (id: string) => members.find((m) => m.entity_id === id)?.name ?? id;
  const span = day ? day.end - day.start : 1;
  const hours = Array.from({ length: 9 }, (_, i) => i * 3);

  const feed = useMemo(() => {
    if (!day) return [];
    const ev: { ts: number; id: string; text: string; out: boolean }[] = [];
    for (const m of groupMembers) {
      for (const s of day.members[m.entity_id]?.segments ?? []) {
        if (s.type !== "trip") continue;
        if (s.start >= day.start && s.from) ev.push({ ts: s.start, id: m.entity_id, text: `left ${s.from}`, out: true });
        if (!s.ongoing && s.end < day.end && s.to) ev.push({ ts: s.end, id: m.entity_id, text: `arrived at ${s.to}`, out: false });
      }
    }
    return ev.sort((a, b) => a.ts - b.ts);
  }, [day, groupMembers]);

  const meetups = (day?.meetups ?? []).filter((m) => m.members.some((id) => groupMembers.some((g) => g.entity_id === id)));
  const legend = useMemo(() => {
    const labels = new Set<string>();
    for (const m of groupMembers) for (const s of day?.members[m.entity_id]?.segments ?? []) if (s.type === "stay") labels.add(s.label);
    return [...labels].sort();
  }, [day, groupMembers]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <button className="l3-btn l3-icon" onClick={() => setDate(addDays(date, -1))}><FontAwesomeIcon icon={faChevronLeft} /></button>
        <input type="date" className="l3-input" value={date} max={today} onChange={(e) => e.target.value && setDate(e.target.value)} />
        <button className="l3-btn l3-icon" disabled={date >= today} onClick={() => setDate(addDays(date, 1))}><FontAwesomeIcon icon={faChevronRight} /></button>
      </div>

      <div className="l3-card" style={{ padding: 18 }}>
        <div style={{ fontWeight: 650, marginBottom: 12 }}>Everyone's day</div>
        {!day && <div className="l3-muted">Loading…</div>}
        {day && <>
          <div style={{ display: "grid", gridTemplateColumns: "150px 1fr", rowGap: 8, alignItems: "center" }}>
            {groupMembers.map((m) => {
              const segs = day.members[m.entity_id]?.segments ?? [];
              return [
                <div key={m.entity_id + "n"} style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
                  <span className="l3-avatar" style={{ ["--c" as string]: colorFor(members.indexOf(m)), backgroundColor: colorFor(members.indexOf(m)), backgroundImage: m.picture ? `url(${m.picture})` : undefined, width: 26, height: 26 }}>{m.picture ? "" : initials(m.name)}</span>
                  <span style={{ fontSize: 13, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{m.name.split(" ")[0]}</span>
                </div>,
                <div key={m.entity_id + "b"} style={{ position: "relative", height: 24, borderRadius: 8, background: "var(--line)", overflow: "hidden" }}>
                  {segs.map((s) => {
                    const l = Math.max(0, (s.start - day.start) / span) * 100;
                    const w = (Math.min(s.end, day.end) - Math.max(s.start, day.start)) / span * 100;
                    const label = s.type === "stay" ? s.label : `${s.from ?? "?"} → ${s.to ?? "…"}`;
                    const wz = s.type === "trip" && s.wheelz;
                    const tip = `${m.name}: ${label} (${fmtTime(s.start, tz)}–${fmtTime(s.end, tz)}, ${fmtDur(s.end - s.start)})`
                      + (wz ? ` · ${wz.max_mph != null ? Math.round(wz.max_mph) + " mph peak" : ""}${wz.stop_count != null ? `, ${wz.stop_count} stops` : ""}${wz.vehicle ? `, ${wz.vehicle}` : ""} (Wheelz)` : "");
                    return <div key={s.start} onMouseEnter={() => setHover(tip)} onMouseLeave={() => setHover(null)}
                      style={{ position: "absolute", left: `${l}%`, width: `${Math.max(w, 0.4)}%`, top: 0, bottom: 0,
                        background: s.type === "stay" ? placeColor(s.label) : "repeating-linear-gradient(135deg, var(--accent) 0 5px, color-mix(in srgb, var(--accent) 45%, transparent) 5px 10px)",
                        opacity: s.type === "stay" ? 0.85 : 1 }} />;
                  })}
                </div>,
              ];
            })}
            <div />
            <div style={{ position: "relative", height: 16 }}>
              {hours.map((h) => <span key={h} className="l3-muted" style={{ position: "absolute", left: `${(h / 24) * 100}%`, transform: "translateX(-50%)", fontSize: 11 }}>{String(h).padStart(2, "0")}:00</span>)}
            </div>
          </div>
          <div className="l3-muted" style={{ fontSize: 12, minHeight: 18, marginTop: 6 }}>{hover ?? "Hover a block for details"}</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 6 }}>
            {legend.map((l) => <span key={l} style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12 }}><span style={{ width: 10, height: 10, borderRadius: 3, background: placeColor(l) }} />{l}</span>)}
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12 }}><span style={{ width: 10, height: 10, borderRadius: 3, background: "repeating-linear-gradient(135deg, var(--accent) 0 3px, transparent 3px 6px)", border: "1px solid var(--accent)" }} />Travelling</span>
          </div>
        </>}
      </div>

      <div style={{ display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))" }}>
        <div className="l3-card" style={{ padding: 18 }}>
          <div style={{ fontWeight: 650, marginBottom: 8 }}><FontAwesomeIcon icon={faHandshake} style={{ marginRight: 8, color: "var(--accent)" }} />Together</div>
          {meetups.length === 0 && <div className="l3-muted" style={{ fontSize: 13 }}>Nobody crossed paths for 15 minutes or more.</div>}
          {meetups.map((m) => (
            <div key={m.start + m.label} style={{ padding: "8px 0", borderTop: "1px solid var(--line)" }}>
              <div style={{ fontSize: 14, fontWeight: 550 }}>{m.members.map((id) => nameOf(id).split(" ")[0]).join(", ")}</div>
              <div className="l3-muted" style={{ fontSize: 12.5 }}>{m.label} · {fmtTime(m.start, tz)}–{fmtTime(m.end, tz)} · {fmtDur(m.end - m.start)}</div>
            </div>
          ))}
        </div>
        <div className="l3-card" style={{ padding: 18 }}>
          <div style={{ fontWeight: 650, marginBottom: 8 }}>Activity</div>
          {feed.length === 0 && <div className="l3-muted" style={{ fontSize: 13 }}>No arrivals or departures.</div>}
          {feed.map((e, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 0", borderTop: "1px solid var(--line)", fontSize: 13.5 }}>
              <span className="l3-muted" style={{ width: 44, fontVariantNumeric: "tabular-nums" }}>{fmtTime(e.ts, tz)}</span>
              <FontAwesomeIcon icon={e.out ? faRightFromBracket : faRightToBracket} className="l3-muted" />
              <span><b style={{ fontWeight: 600 }}>{nameOf(e.id).split(" ")[0]}</b> {e.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
