import { useEffect, useMemo, useState } from "react";
import type { Hass, Member, StatsData } from "./types";
import { addDays, colorFor, fmtDur, fmtMiles, isoDate } from "./util";

interface Props { hass: Hass; groupId: string; members: Member[]; groupEntities: string[] }
const RANGES = [7, 30, 90, 365];

export default function Stats({ hass, groupId, members, groupEntities }: Props) {
  const [days, setDays] = useState(30);
  const [data, setData] = useState<StatsData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pick, setPick] = useState<string | null>(null);
  const today = isoDate(new Date());

  useEffect(() => {
    let live = true;
    setData(null); setError(null);
    hass.callWS<StatsData>({ type: "life360_history/stats", start: addDays(today, -(days - 1)), end: today, group_id: groupId })
      .then((r) => live && setData(r)).catch((e) => live && setError(e?.message ?? String(e)));
    return () => { live = false; };
  }, [hass, groupId, days, today]);

  const rows = useMemo(() => members.filter((m) => groupEntities.includes(m.entity_id)).map((m) => {
    const s = data?.members[m.entity_id];
    const list = Object.values(s?.daily ?? {});
    const sum = (k: "distance_m" | "trips" | "drive_s" | "home_s" | "away_s") => list.reduce((a, d) => a + d[k], 0);
    const known = sum("home_s") + sum("away_s");
    return {
      m, s, distance: sum("distance_m"), trips: sum("trips"), drive: sum("drive_s"),
      homePct: known ? (sum("home_s") / known) * 100 : null,
      top: Math.max(0, ...list.map((d) => d.max_kmh ?? 0)),
    };
  }), [data, members, groupEntities]);

  const series = useMemo(() => {
    const out: { date: string; total: number }[] = [];
    for (let i = days - 1; i >= 0; i--) {
      const date = addDays(today, -i);
      out.push({ date, total: rows.reduce((a, r) => a + (r.s?.daily[date]?.distance_m ?? 0), 0) });
    }
    return out;
  }, [rows, days, today]);
  const max = Math.max(1, ...series.map((x) => x.total));
  const chosen = rows.find((r) => r.m.entity_id === pick) ?? null;

  const tot = rows.reduce((a, r) => ({ d: a.d + r.distance, t: a.t + r.trips, dr: a.dr + r.drive }), { d: 0, t: 0, dr: 0 });
  const initials = (n: string) => n.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ display: "flex", gap: 6 }}>
        {RANGES.map((r) => <button key={r} className="l3-btn" data-active={r === days} onClick={() => setDays(r)}>{r === 365 ? "12 months" : `${r} days`}</button>)}
      </div>
      {error && <div className="l3-card" style={{ padding: 16, color: "#f87171" }}>{error}</div>}
      {!data && !error && <div className="l3-muted" style={{ padding: 16 }}>Crunching the history…</div>}
      {data && <>
        <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))" }}>
          <div className="l3-stat"><span className="l3-muted" style={{ fontSize: 12 }}>Distance</span><b>{fmtMiles(tot.d)}</b></div>
          <div className="l3-stat"><span className="l3-muted" style={{ fontSize: 12 }}>Trips</span><b>{tot.t}</b></div>
          <div className="l3-stat"><span className="l3-muted" style={{ fontSize: 12 }}>Time driving</span><b>{fmtDur(tot.dr)}</b></div>
        </div>
        <div className="l3-card" style={{ padding: 18 }}>
          <div className="l3-muted" style={{ fontSize: 12, marginBottom: 10 }}>Distance per day. Straight lines between reports, so a lower bound.</div>
          <svg viewBox={`0 0 ${series.length * 10} 100`} preserveAspectRatio="none" style={{ width: "100%", height: 140 }}>
            <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--accent)" /><stop offset="1" stopColor="var(--accent)" stopOpacity=".25" /></linearGradient></defs>
            {series.map((x, i) => {
              const h = (x.total / max) * 96;
              return <rect key={x.date} x={i * 10 + 1.5} y={100 - h} width={7} height={h} rx={2} fill="url(#g)"><title>{`${x.date}: ${fmtMiles(x.total)}`}</title></rect>;
            })}
          </svg>
          <div className="l3-muted" style={{ display: "flex", justifyContent: "space-between", fontSize: 11, marginTop: 6 }}><span>{series[0]?.date}</span><span>busiest {fmtMiles(max)}</span><span>{series.at(-1)?.date}</span></div>
        </div>
        <div className="l3-card" style={{ padding: 6, overflowX: "auto" }}>
          <table style={{ width: "100%", fontSize: 14, borderCollapse: "collapse" }}>
            <thead className="l3-muted" style={{ textAlign: "left", fontSize: 11, textTransform: "uppercase", letterSpacing: ".07em" }}><tr>
              {["Member", "Distance", "Trips", "Driving", "At home", "Top speed"].map((h) => <th key={h} style={{ padding: "10px 12px", fontWeight: 600 }}>{h}</th>)}
            </tr></thead>
            <tbody>{rows.map((r) => {
              const c = colorFor(members.indexOf(r.m));
              return (
                <tr key={r.m.entity_id} className="l3-row" style={{ display: "table-row", borderTop: "1px solid var(--line)" }} onClick={() => setPick(r.m.entity_id)}>
                  <td style={{ padding: "10px 12px" }}><span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                    <span className="l3-avatar" style={{ ["--c" as string]: c, backgroundColor: c, backgroundImage: r.m.picture ? `url(${r.m.picture})` : undefined, width: 28, height: 28 }}>{r.m.picture ? "" : initials(r.m.name)}</span>{r.m.name}</span></td>
                  <td>{fmtMiles(r.distance)}</td><td>{r.trips}</td><td>{fmtDur(r.drive)}</td>
                  <td>{r.homePct == null ? "–" : `${Math.round(r.homePct)}%`}</td>
                  <td>{r.top ? `${Math.round(r.top * 0.621371)} mph` : "–"}</td>
                </tr>);
            })}</tbody>
          </table>
        </div>
        {chosen && <div className="l3-card" style={{ padding: 18 }}>
          <div style={{ fontWeight: 650, marginBottom: 8 }}>{chosen.m.name}: where the time went</div>
          {(chosen.s?.places ?? []).slice(0, 12).map((p) => {
            const top = chosen.s?.places[0]?.total_s || 1;
            return (<div key={p.label} style={{ padding: "6px 0" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5 }}><span>{p.label}</span><span className="l3-muted">{fmtDur(p.total_s)} · {p.visits} visit{p.visits === 1 ? "" : "s"}</span></div>
              <div style={{ height: 5, borderRadius: 5, background: "var(--line)", marginTop: 5 }}><div style={{ height: 5, borderRadius: 5, width: `${(p.total_s / top) * 100}%`, background: "var(--accent)" }} /></div>
            </div>);
          })}
        </div>}
        <div className="l3-muted" style={{ fontSize: 12 }}>History only goes back as far as it has been stored, so early weeks may be thin.</div>
      </>}
    </div>
  );
}
