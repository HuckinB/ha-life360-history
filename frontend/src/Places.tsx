import { useCallback, useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faLocationDot, faXmark } from "@fortawesome/free-solid-svg-icons";
import type { FreqPlace, Hass, Member } from "./types";
import { fmtDur } from "./util";

interface Props { hass: Hass; groupId: string; members: Member[] }

export default function Places({ hass, groupId, members }: Props) {
  const [places, setPlaces] = useState<FreqPlace[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [days, setDays] = useState(90);
  const [draft, setDraft] = useState<Record<number, string>>({});

  const load = useCallback(() => {
    setPlaces(null);
    hass.callWS<{ places: FreqPlace[] }>({ type: "life360_history/places", days, group_id: groupId })
      .then((r) => setPlaces(r.places)).catch((e) => setError(e?.message ?? String(e)));
  }, [hass, days, groupId]);
  useEffect(load, [load]);

  const save = async (p: FreqPlace, i: number) => {
    const name = (draft[i] ?? "").trim();
    if (!name) return;
    await hass.callWS({ type: "life360_history/save_place", name, lat: p.lat, lon: p.lon });
    setDraft((d) => ({ ...d, [i]: "" }));
    load();
  };
  const remove = async (p: FreqPlace) => {
    await hass.callWS({ type: "life360_history/delete_place", lat: p.lat, lon: p.lon });
    load();
  };
  const first = (id: string) => members.find((m) => m.entity_id === id)?.name.split(" ")[0] ?? id;
  const top = Math.max(1, ...(places ?? []).map((p) => p.total_s));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: 900, margin: "0 auto" }}>
      <div style={{ display: "flex", gap: 6 }}>
        {[30, 90, 365].map((d) => <button key={d} className="l3-btn" data-active={d === days} onClick={() => setDays(d)}>{d === 365 ? "12 months" : `${d} days`}</button>)}
      </div>
      <div className="l3-muted" style={{ fontSize: 13 }}>Places where people spent time, grouped by location. Give one a name and it is used everywhere (map, day view, stats).</div>
      {error && <div className="l3-card" style={{ padding: 16, color: "#f87171" }}>{error}</div>}
      {!places && !error && <div className="l3-muted">Finding places…</div>}
      {places?.length === 0 && <div className="l3-card l3-muted" style={{ padding: 16 }}>No place has been visited more than once yet. Come back once there is more history.</div>}
      {places?.map((p, i) => (
        <div key={`${p.lat},${p.lon}`} className="l3-card" style={{ padding: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <FontAwesomeIcon icon={faLocationDot} style={{ color: p.named ? "var(--accent)" : "var(--muted)" }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.label}</div>
              <div className="l3-muted" style={{ fontSize: 12 }}>{fmtDur(p.total_s)} · {p.visits} visits · {p.members.slice(0, 4).map(first).join(", ")}{p.members.length > 4 ? ` +${p.members.length - 4}` : ""}</div>
            </div>
            {p.named && <button className="l3-btn l3-icon" title="Remove name" onClick={() => remove(p)}><FontAwesomeIcon icon={faXmark} /></button>}
          </div>
          <div style={{ height: 4, borderRadius: 4, background: "var(--line)", margin: "10px 0" }}><div style={{ height: 4, borderRadius: 4, width: `${(p.total_s / top) * 100}%`, background: "var(--accent)" }} /></div>
          <div style={{ display: "flex", gap: 8 }}>
            <input className="l3-input" style={{ flex: 1 }} placeholder={p.named ? "Rename…" : "Name this place…"} value={draft[i] ?? ""}
              onChange={(e) => setDraft((d) => ({ ...d, [i]: e.target.value }))} onKeyDown={(e) => e.key === "Enter" && save(p, i)} />
            <button className="l3-btn l3-icon" disabled={!(draft[i] ?? "").trim()} onClick={() => save(p, i)}><FontAwesomeIcon icon={faCheck} /></button>
          </div>
        </div>
      ))}
    </div>
  );
}
