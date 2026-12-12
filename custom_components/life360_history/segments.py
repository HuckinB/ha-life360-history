"""Turn a member's position reports into stays and trips, and roll them up into daily stats.

Pure Python, no Home Assistant imports. Life360 reports roughly every 30 minutes while
someone is stationary and more often while moving, and `speed` is in km/h. Tracks are
therefore coarse: distances are straight lines between reports and are flagged `sparse`
when the reports are far apart in time.
"""

from __future__ import annotations

import json
import math
import re
from collections import Counter
from datetime import date, datetime, time, timedelta, tzinfo
from typing import Any

EARTH_M = 6_371_000.0
MOVE_KMH = 7.0          # above this a report counts as moving (Life360 jitters up to ~1 km/h at rest)
DRIVE_KMH = 25.0        # above this a trip counts as driving
STAY_RADIUS_M = 100.0
MIN_STAY_S = 300
MAX_ARRIVAL_LOOKBACK_S = 24 * 3600
SPARSE_GAP_S = 600      # trips whose reports are further apart than this are straight-line estimates
ONGOING_WINDOW_S = 2 * 3600

_CIRCLE_SUFFIX = re.compile(r"\s*\([^)]*\)$")


def haversine_m(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    p1, p2 = math.radians(lat1), math.radians(lat2)
    dp, dl = p2 - p1, math.radians(lon2 - lon1)
    a = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return 2 * EARTH_M * math.asin(math.sqrt(a))


def place_label(fix: dict[str, Any]) -> str:
    """Best human label for where a report is: HA zone, then Life360 place, then address."""
    zone = (fix.get("zone") or "").strip()
    if zone == "home":
        return "Home"
    if zone and zone not in ("not_home", "unknown", "unavailable"):
        return zone
    raw = fix.get("place")
    if raw:
        try:
            places = json.loads(raw) if isinstance(raw, str) else raw
        except ValueError:
            places = None
        if isinstance(places, str):
            places = [places]
        if places:
            return _CIRCLE_SUFFIX.sub("", str(places[0])).strip() or "Elsewhere"
    return fix.get("address") or "Elsewhere"


def _is_moving(fix: dict[str, Any]) -> bool:
    return bool(fix.get("driving")) or (fix.get("speed") or 0.0) > MOVE_KMH


class _Cluster:
    __slots__ = ("fixes", "_lat", "_lon")

    def __init__(self, fix: dict[str, Any]) -> None:
        self.fixes = [fix]
        self._lat, self._lon = fix["lat"], fix["lon"]

    def add(self, fix: dict[str, Any]) -> None:
        self.fixes.append(fix)
        self._lat += fix["lat"]
        self._lon += fix["lon"]

    @property
    def centroid(self) -> tuple[float, float]:
        n = len(self.fixes)
        return self._lat / n, self._lon / n

    def label(self) -> str:
        return Counter(place_label(f) for f in self.fixes).most_common(1)[0][0]


def _cluster(fixes: list[dict[str, Any]], radius_m: float) -> list[tuple[bool, _Cluster]]:
    """Group consecutive reports. Returns (moving, cluster) pairs; moving reports stand alone."""
    out: list[tuple[bool, _Cluster]] = []
    cur: _Cluster | None = None
    for fix in fixes:
        if _is_moving(fix):
            cur = None
            out.append((True, _Cluster(fix)))
            continue
        if cur is not None:
            lat, lon = cur.centroid
            if haversine_m(lat, lon, fix["lat"], fix["lon"]) <= max(radius_m, fix.get("accuracy") or 0.0):
                cur.add(fix)
                continue
        cur = _Cluster(fix)
        out.append((False, cur))
    return out


def build_segments(
    fixes: list[dict[str, Any]],
    now: float | None = None,
    stay_radius_m: float = STAY_RADIUS_M,
    min_stay_s: float = MIN_STAY_S,
) -> list[dict[str, Any]]:
    """Return chronological stay and trip segments for ONE member's fixes."""
    seen: set[float] = set()
    ordered = []
    for f in sorted(fixes, key=lambda f: f["ts"]):
        if f["ts"] not in seen:
            seen.add(f["ts"])
            ordered.append(f)
    if not ordered:
        return []

    clusters = _cluster(ordered, stay_radius_m)

    # Candidate stays and the loose reports between them.
    items: list[dict[str, Any]] = []  # {"stay": dict} or {"loose": [fixes]}
    prev_ts: float | None = None
    for idx, (moving, cl) in enumerate(clusters):
        first, last = cl.fixes[0], cl.fixes[-1]
        stay = None
        if not moving:
            start = first["ts"]
            since = first.get("at_loc_since")
            if since is not None:
                floor = prev_ts if prev_ts is not None else first["ts"] - MAX_ARRIVAL_LOOKBACK_S
                if floor <= since <= first["ts"]:
                    start = since
            end = last["ts"]
            ongoing = False
            if idx == len(clusters) - 1 and now is not None and 0 <= now - end <= ONGOING_WINDOW_S:
                end, ongoing = max(end, now), True
            if end - start >= min_stay_s:
                lat, lon = cl.centroid
                stay = {
                    "type": "stay", "start": start, "end": end, "lat": lat, "lon": lon,
                    "label": cl.label(), "fix_count": len(cl.fixes), "ongoing": ongoing,
                    "_first": first, "_last": last,
                }
        if stay is not None:
            items.append({"stay": stay})
        else:
            if not items or "stay" in items[-1]:
                items.append({"loose": []})
            items[-1]["loose"].extend(cl.fixes)
        prev_ts = last["ts"]

    items = _merge_same_place(items, stay_radius_m)

    segments: list[dict[str, Any]] = []
    for i, item in enumerate(items):
        if "stay" in item:
            s = dict(item["stay"])
            s.pop("_first"), s.pop("_last")
            segments.append(s)
            continue
        before = items[i - 1]["stay"] if i > 0 else None
        after = items[i + 1]["stay"] if i + 1 < len(items) else None
        trip = _make_trip(before, item["loose"], after, now)
        if trip:
            segments.append(trip)
    # Stays that follow each other directly (no loose reports) still imply a trip.
    return _insert_direct_trips(segments)


def _merge_same_place(items: list[dict[str, Any]], radius_m: float) -> list[dict[str, Any]]:
    """Fold GPS jitter back into a stay: same label, near each other, loose reports close by."""
    merged: list[dict[str, Any]] = []
    i = 0
    while i < len(items):
        item = items[i]
        if (
            "stay" in item
            and merged
            and "loose" in merged[-1]
            and len(merged) >= 2
            and "stay" in merged[-2]
        ):
            a, loose, b = merged[-2]["stay"], merged[-1]["loose"], item["stay"]
            near = all(
                haversine_m(a["lat"], a["lon"], f["lat"], f["lon"]) <= 3 * radius_m and not _is_moving(f)
                for f in loose
            )
            if (
                a["label"] == b["label"]
                and haversine_m(a["lat"], a["lon"], b["lat"], b["lon"]) <= 2 * radius_m
                and near
            ):
                total = a["fix_count"] + b["fix_count"]
                a["lat"] = (a["lat"] * a["fix_count"] + b["lat"] * b["fix_count"]) / total
                a["lon"] = (a["lon"] * a["fix_count"] + b["lon"] * b["fix_count"]) / total
                a["fix_count"] = total + len(loose)
                a["end"], a["ongoing"], a["_last"] = b["end"], b["ongoing"], b["_last"]
                merged.pop()
                i += 1
                continue
        merged.append(item)
        i += 1
    return merged


def _make_trip(
    before: dict[str, Any] | None,
    loose: list[dict[str, Any]],
    after: dict[str, Any] | None,
    now: float | None,
) -> dict[str, Any] | None:
    pts: list[dict[str, Any]] = []
    if before is not None:
        pts.append(before["_last"])
    pts.extend(loose)
    if after is not None:
        pts.append(after["_first"])
    if len(pts) < 2:
        return None
    start = before["end"] if before is not None else pts[0]["ts"]
    end = after["start"] if after is not None else pts[-1]["ts"]
    ongoing = after is None and now is not None and 0 <= now - pts[-1]["ts"] <= ONGOING_WINDOW_S
    if ongoing:
        end = max(end, now)
    if end <= start:
        return None
    return _trip_dict(start, end, pts, before["label"] if before else None, after["label"] if after else None, ongoing)


def _trip_dict(
    start: float, end: float, pts: list[dict[str, Any]], origin: str | None, dest: str | None, ongoing: bool
) -> dict[str, Any]:
    distance = sum(
        haversine_m(a["lat"], a["lon"], b["lat"], b["lon"]) for a, b in zip(pts, pts[1:])
    )
    speeds = [p["speed"] for p in pts if p.get("speed") is not None]
    max_kmh = max(speeds) if speeds else None
    gaps = [b["ts"] - a["ts"] for a, b in zip(pts, pts[1:])]
    sparse = bool(gaps) and max(gaps) > SPARSE_GAP_S
    duration = max(end - start, 1.0)
    avg_kmh = distance / duration * 3.6
    driving = any(p.get("driving") for p in pts) or (max_kmh or 0.0) >= DRIVE_KMH or avg_kmh >= 20.0
    return {
        "type": "trip", "start": start, "end": end, "from": origin, "to": dest,
        "distance_m": round(distance, 1), "max_kmh": max_kmh, "avg_kmh": round(avg_kmh, 1),
        "driving": driving, "sparse": sparse, "ongoing": ongoing,
        "points": [[p["ts"], p["lat"], p["lon"], p.get("speed")] for p in pts],
    }


def _insert_direct_trips(segments: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Two stays with no reports between them: the trip is a straight line between the two."""
    out: list[dict[str, Any]] = []
    for seg, nxt in zip(segments, segments[1:] + [None]):
        out.append(seg)
        if (
            seg["type"] == "stay"
            and nxt is not None
            and nxt["type"] == "stay"
            and nxt["start"] >= seg["end"]
        ):
            pts = [
                {"ts": seg["end"], "lat": seg["lat"], "lon": seg["lon"], "speed": None},
                {"ts": nxt["start"], "lat": nxt["lat"], "lon": nxt["lon"], "speed": None},
            ]
            if nxt["start"] > seg["end"]:
                trip = _trip_dict(seg["end"], nxt["start"], pts, seg["label"], nxt["label"], False)
                trip["sparse"] = True
                out.append(trip)
    return out


# -- statistics -------------------------------------------------------

def _split_by_day(start: float, end: float, tz: tzinfo):
    """Yield (local date, seconds) for the part of [start, end) inside each local day."""
    cur = datetime.fromtimestamp(start, tz)
    stop = datetime.fromtimestamp(end, tz)
    while cur < stop:
        midnight = datetime.combine(cur.date() + timedelta(days=1), time.min, tz)
        nxt = min(stop, midnight)
        yield cur.date(), (nxt - cur).total_seconds()
        cur = nxt


def daily_stats(
    segments: list[dict[str, Any]], tz: tzinfo, home_label: str = "Home"
) -> dict[str, dict[str, Any]]:
    """Per local day: distance, trips, time driving, time at home vs away, time per place."""
    days: dict[date, dict[str, Any]] = {}

    def day(d: date) -> dict[str, Any]:
        return days.setdefault(
            d,
            {"distance_m": 0.0, "trips": 0, "drive_s": 0.0, "home_s": 0.0, "away_s": 0.0,
             "max_kmh": None, "places": {}},
        )

    for seg in segments:
        if seg["type"] == "stay":
            for d, secs in _split_by_day(seg["start"], seg["end"], tz):
                row = day(d)
                row["places"][seg["label"]] = row["places"].get(seg["label"], 0.0) + secs
                key = "home_s" if seg["label"] == home_label else "away_s"
                row[key] += secs
        else:
            first_day = datetime.fromtimestamp(seg["start"], tz).date()
            row = day(first_day)
            row["trips"] += 1
            row["distance_m"] += seg["distance_m"]
            if seg["max_kmh"] is not None:
                row["max_kmh"] = max(row["max_kmh"] or 0.0, seg["max_kmh"])
            for d, secs in _split_by_day(seg["start"], seg["end"], tz):
                row = day(d)
                row["away_s"] += secs
                if seg["driving"]:
                    row["drive_s"] += secs
    return {d.isoformat(): _round_day(v) for d, v in sorted(days.items())}


def _round_day(row: dict[str, Any]) -> dict[str, Any]:
    out = dict(row)
    for k in ("distance_m", "drive_s", "home_s", "away_s"):
        out[k] = round(out[k], 1)
    out["places"] = {k: round(v, 1) for k, v in sorted(row["places"].items(), key=lambda kv: -kv[1])}
    return out


def place_summary(segments: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Total time, visits and last visit per place label, longest first."""
    acc: dict[str, dict[str, Any]] = {}
    for seg in segments:
        if seg["type"] != "stay":
            continue
        row = acc.setdefault(seg["label"], {"label": seg["label"], "total_s": 0.0, "visits": 0, "last_end": 0.0})
        row["total_s"] += seg["end"] - seg["start"]
        row["visits"] += 1
        row["last_end"] = max(row["last_end"], seg["end"])
    return sorted(
        ({**r, "total_s": round(r["total_s"], 1)} for r in acc.values()), key=lambda r: -r["total_s"]
    )
