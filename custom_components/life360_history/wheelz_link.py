"""Pure-Python helpers for linking Life360 entities to Wheelz usernames,
and for matching a trip segment against a Wheelz drive. No HA imports here.
"""
from __future__ import annotations

import json
from typing import Any


def load_links(raw: str | None) -> dict[str, str]:
    """entity_id -> wheelz username."""
    if not raw:
        return {}
    try:
        data = json.loads(raw)
    except (TypeError, ValueError):
        return {}
    if not isinstance(data, dict):
        return {}
    return {k: v for k, v in data.items() if isinstance(k, str) and isinstance(v, str)}


def dump_links(links: dict[str, str]) -> str:
    return json.dumps(links)


def _overlap(a0: float, a1: float, b0: float, b1: float) -> float:
    return max(0.0, min(a1, b1) - max(a0, b0))


def match_drive(trip: dict[str, Any], drives: list[dict[str, Any]]) -> dict[str, Any] | None:
    """Pick whichever Wheelz drive overlaps a trip segment the most, and
    condense it to the fields the panel shows. None if nothing overlaps.
    """
    best: dict[str, Any] | None = None
    best_overlap = 0.0
    for d in drives:
        ov = _overlap(trip["start"], trip["end"], d["start_ts"], d["end_ts"])
        if ov > best_overlap:
            best_overlap = ov
            best = d
    if best is None:
        return None

    vehicle = f"{best.get('vehicle_make') or ''} {best.get('vehicle_model') or ''}".strip() or None
    return {
        "max_mph": best.get("max_speed_mph"),
        "avg_mph": best.get("avg_speed_mph"),
        "distance_mi": best.get("distance_mi"),
        "duration_s": best.get("duration_s"),
        "peak_combined_g": best.get("peak_combined_g"),
        "stop_count": best.get("stop_count"),
        "idle_seconds": best.get("idle_seconds"),
        "hard_braking_count": best.get("hard_braking_count"),
        "hard_accel_count": best.get("hard_accel_count"),
        "elevation_gain_m": best.get("elevation_gain_m"),
        "vehicle": vehicle,
        "source": best.get("source"),
    }
