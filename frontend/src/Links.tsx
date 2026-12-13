import { useCallback, useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCar } from "@fortawesome/free-solid-svg-icons";
import type { Hass, Member, WheelzFriendsData } from "./types";

interface Props { hass: Hass; members: Member[]; links: Record<string, string>; onLinksChanged: (links: Record<string, string>) => void }

export default function Links({ hass, members, links, onLinksChanged }: Props) {
  const [friends, setFriends] = useState<WheelzFriendsData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    hass.callWS<WheelzFriendsData>({ type: "life360_history/wheelz_friends" })
      .then(setFriends).catch((e) => setError(e?.message ?? String(e)));
  }, [hass]);
  useEffect(load, [load]);

  const setLink = async (entity_id: string, wheelz_username: string | null) => {
    const r = await hass.callWS<{ links: Record<string, string> }>({ type: "life360_history/save_link", entity_id, wheelz_username });
    onLinksChanged(r.links);
  };

  if (error) return <div className="l3-card" style={{ padding: 16, color: "#f87171" }}>{error}</div>;
  if (!friends) return <div className="l3-muted">Loading…</div>;

  if (!friends.available) {
    return (
      <div className="l3-card l3-muted" style={{ padding: 16, maxWidth: 560, margin: "0 auto" }}>
        Wheelz History isn't set up on this Home Assistant yet, so there's nothing to link.
        Once it's installed and configured, come back here to match each person to their Wheelz
        account - once linked, their trips show real speed, G-force and stop data pulled from Wheelz
        instead of an estimate.
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: 640, margin: "0 auto" }}>
      <div className="l3-muted" style={{ fontSize: 13 }}>
        Match each person to their Wheelz account. Once linked, their driving trips pick up real
        speed, G-force, stop and idle data from Wheelz instead of the Life360-only estimate.
      </div>
      {members.map((m) => (
        <div key={m.entity_id} className="l3-card" style={{ padding: 14, display: "flex", alignItems: "center", gap: 12 }}>
          <FontAwesomeIcon icon={faCar} style={{ color: links[m.entity_id] ? "var(--accent)" : "var(--muted)" }} />
          <div style={{ flex: 1, minWidth: 0, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{m.name}</div>
          <select
            className="l3-select"
            value={links[m.entity_id] ?? ""}
            onChange={(e) => setLink(m.entity_id, e.target.value || null)}
          >
            <option value="">Not linked</option>
            {friends.friends.map((f) => (
              <option key={f.username} value={f.username}>{f.display_name}{f.is_driving ? " · driving now" : ""}</option>
            ))}
          </select>
        </div>
      ))}
    </div>
  );
}
