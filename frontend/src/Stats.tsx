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

  return (
    <div className="flex h-full flex-col gap-3 overflow-auto p-1">
      <div className="flex gap-2">
        {RANGES.map((r) => <button key={r} className="l3-btn" data-active={r === days} onClick={() => setDays(r)}>{r === 365 ? "12 months" : `${r} days`}</button>)}
      </div>
      {error && <div className="l3-card p-3 text-red-400">{error}</div>}
      {!data && !error && <div className="l3-muted p-3">Crunching the history…</div>}
      {data && <>
        <div className="l3-card p-3">
          <div className="mb-2 text-sm l3-muted">Distance per day, whole group (straight line between reports, so a lower bound)</div>
          <svg viewBox={`0 0 ${series.length * 10} 100`} preserveAspectRatio="none" className="h-32 w-full">
            {series.map((x, i) => {
              const h = (x.total / max) * 96;
              return <rect key={x.date} x={i * 10 + 1} y={100 - h} width={8} height={h} fill="var(--accent)" opacity={0.85}><title>{`${x.date}: ${fmtMiles(x.total)}`}</title></rect>;
            })}
          </svg>
          <div className="mt-1 flex justify-between text-xs l3-muted"><span>{series[0]?.date}</span><span>busiest {fmtMiles(max)}</span><span>{series.at(-1)?.date}</span></div>
        </div>
        <div className="l3-card overflow-x-auto p-1">
          <table className="w-full text-sm">
            <thead className="l3-muted text-left"><tr>
              <th className="p-2">Member</th><th>Distance</th><th>Trips</th><th>Driving</th><th>At home</th><th>Top speed</th>
            </tr></thead>
            <tbody>{rows.map((r, i) => (
              <tr key={r.m.entity_id} className="cursor-pointer border-t hover:bg-white/5" onClick={() => setPick(r.m.entity_id)}>
                <td className="p-2"><span className="mr-2 inline-block h-2 w-2 rounded-full" style={{ background: colorFor(members.indexOf(r.m) >= 0 ? members.indexOf(r.m) : i) }} />{r.m.name}</td>
                <td>{fmtMiles(r.distance)}</td><td>{r.trips}</td><td>{fmtDur(r.drive)}</td>
                <td>{r.homePct == null ? "–" : `${Math.round(r.homePct)}%`}</td>
                <td>{r.top ? `${Math.round(r.top * 0.621371)} mph` : "–"}</td>
              </tr>))}</tbody>
          </table>
        </div>
        {chosen && <div className="l3-card p-3">
          <div className="mb-2 font-medium">{chosen.m.name}: where the time went</div>
          <table className="w-full text-sm"><tbody>
            {(chosen.s?.places ?? []).slice(0, 12).map((p) => (
              <tr key={p.label} className="border-t"><td className="py-1">{p.label}</td><td>{fmtDur(p.total_s)}</td><td className="l3-muted">{p.visits} visit{p.visits === 1 ? "" : "s"}</td></tr>))}
          </tbody></table>
        </div>}
        <div className="text-xs l3-muted">History only goes back as far as it has been stored, so early weeks may be thin.</div>
      </>}
    </div>
  );
}
