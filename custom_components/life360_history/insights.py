"""Meetups, saved place names and frequent places. Pure Python, no Home Assistant imports."""

from __future__ import annotations

import json
from typing import Any, Iterable, Mapping

try:
    from .segments import haversine_m
except ImportError:  # imported flat by the unit tests, outside Home Assistant
    from segments import haversine_m

NAME_RADIUS_M = 100.0
MEET_RADIUS_M = 150.0
MIN_MEET_S = 900.0


def load_places(raw: str | None) -> list[dict[str, Any]]:
    if not raw:
        return []
    try:
        data = json.loads(raw)
    except ValueError:
        return []
    return [
        p for p in data
        if isinstance(p, dict) and p.get("name") and isinstance(p.get("lat"), (int, float)) and isinstance(p.get("lon"), (int, float))
    ] if isinstance(data, list) else []


def dump_places(places: Iterable[Mapping[str, Any]]) -> str:
    return json.dumps([{"name": p["name"], "lat": p["lat"], "lon": p["lon"]} for p in places])


def name_at(places: list[dict[str, Any]], lat: float, lon: float, radius_m: float = NAME_RADIUS_M) -> str | None:
    best, best_d = None, radius_m
    for p in places:
        d = haversine_m(lat, lon, p["lat"], p["lon"])
        if d <= best_d:
            best, best_d = p["name"], d
    return best


def apply_names(segments: list[dict[str, Any]], places: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Return segments with stay labels (and neighbouring trip ends) replaced by saved names."""
    if not places:
        return segments
    out = [dict(s) for s in segments]
    for s in out:
        if s["type"] == "stay":
            s["label"] = name_at(places, s["lat"], s["lon"]) or s["label"]
    for i, s in enumerate(out):
        if s["type"] != "trip":
            continue
        if i > 0 and out[i - 1]["type"] == "stay":
            s["from"] = out[i - 1]["label"]
        if i + 1 < len(out) and out[i + 1]["type"] == "stay":
            s["to"] = out[i + 1]["label"]
    return out


def find_meetups(
    stays: Mapping[str, list[dict[str, Any]]],
    radius_m: float = MEET_RADIUS_M,
    min_s: float = MIN_MEET_S,
) -> list[dict[str, Any]]:
    """Times when two or more members stayed at the same place together."""
    ids = sorted(stays)
    found: list[dict[str, Any]] = []
    for ai, a in enumerate(ids):
        for b in ids[ai + 1:]:
            for sa in stays[a]:
                for sb in stays[b]:
                    start, end = max(sa["start"], sb["start"]), min(sa["end"], sb["end"])
                    if end - start < min_s:
                        continue
                    if haversine_m(sa["lat"], sa["lon"], sb["lat"], sb["lon"]) > radius_m:
                        continue
                    found.append({
                        "members": {a, b}, "start": start, "end": end,
                        "lat": (sa["lat"] + sb["lat"]) / 2, "lon": (sa["lon"] + sb["lon"]) / 2,
                        "label": sa["label"],
                    })
    # Merge pairs that share a member, overlap in time and sit in the same place.
    merged = True
    while merged:
        merged = False
        for i in range(len(found)):
            for j in range(i + 1, len(found)):
                x, y = found[i], found[j]
                if (
                    x["members"] & y["members"]
                    and min(x["end"], y["end"]) > max(x["start"], y["start"])
                    and haversine_m(x["lat"], x["lon"], y["lat"], y["lon"]) <= radius_m
                ):
                    x["members"] |= y["members"]
                    x["start"], x["end"] = min(x["start"], y["start"]), max(x["end"], y["end"])
                    found.pop(j)
                    merged = True
                    break
            if merged:
                break
    return sorted(
        ({**m, "members": sorted(m["members"])} for m in found), key=lambda m: (m["start"], m["label"])
    )


def frequent_places(
    stays_by_member: Mapping[str, list[dict[str, Any]]],
    places: list[dict[str, Any]],
    radius_m: float = NAME_RADIUS_M,
    min_visits: int = 2,
    limit: int = 30,
) -> list[dict[str, Any]]:
    """Cluster stays by position: where time is spent, how often, who, and any saved name."""
    clusters: list[dict[str, Any]] = []
    for member, stays in stays_by_member.items():
        for s in stays:
            for c in clusters:
                if haversine_m(c["lat"], c["lon"], s["lat"], s["lon"]) <= radius_m:
                    n = c["visits"]
                    c["lat"] = (c["lat"] * n + s["lat"]) / (n + 1)
                    c["lon"] = (c["lon"] * n + s["lon"]) / (n + 1)
                    break
            else:
                c = {"lat": s["lat"], "lon": s["lon"], "visits": 0, "total_s": 0.0, "members": set(), "labels": {}}
                clusters.append(c)
            c["visits"] += 1
            c["total_s"] += s["end"] - s["start"]
            c["members"].add(member)
            c["labels"][s["label"]] = c["labels"].get(s["label"], 0.0) + (s["end"] - s["start"])
    out = []
    for c in clusters:
        if c["visits"] < min_visits:
            continue
        saved = name_at(places, c["lat"], c["lon"], radius_m)
        auto = max(c["labels"], key=c["labels"].get)
        out.append({
            "lat": c["lat"], "lon": c["lon"], "visits": c["visits"], "total_s": round(c["total_s"], 1),
            "members": sorted(c["members"]), "label": saved or auto, "named": saved is not None,
        })
    out.sort(key=lambda p: -p["total_s"])
    return out[:limit]
