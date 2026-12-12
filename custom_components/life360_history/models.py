"""Pure data helpers for Life360 History. No Home Assistant imports, so they run under plain unittest."""

from __future__ import annotations

import json
from dataclasses import dataclass
from datetime import datetime, timezone
from typing import Any, Mapping

IGNORED_STATES = {"unknown", "unavailable", None, ""}
NAME_PREFIX = "Life360 "


@dataclass(frozen=True, slots=True)
class Fix:
    """One position report for one Life360 member."""

    entity_id: str
    ts: float
    lat: float
    lon: float
    accuracy: float | None
    speed: float | None
    driving: bool
    battery: float | None
    charging: bool
    wifi: bool
    zone: str
    address: str | None
    place: str | None
    at_loc_since: float | None


@dataclass(frozen=True, slots=True)
class MemberInfo:
    entity_id: str
    name: str
    picture: str | None


def parse_ts(value: Any) -> float | None:
    """Return a UTC epoch for an ISO string, datetime or number."""
    if value is None or value == "":
        return None
    if isinstance(value, (int, float)):
        return float(value)
    if isinstance(value, datetime):
        dt = value
    else:
        try:
            dt = datetime.fromisoformat(str(value).replace("Z", "+00:00"))
        except ValueError:
            return None
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=timezone.utc)
    return dt.timestamp()


def is_life360(attributes: Mapping[str, Any]) -> bool:
    """True when a device_tracker's attributes come from the Life360 integration."""
    return "life360" in str(attributes.get("attribution", "")).lower()


def member_name(attributes: Mapping[str, Any], entity_id: str) -> str:
    name = str(attributes.get("friendly_name") or entity_id.split(".", 1)[-1])
    return name[len(NAME_PREFIX):] if name.startswith(NAME_PREFIX) else name


def member_info(entity_id: str, attributes: Mapping[str, Any]) -> MemberInfo:
    return MemberInfo(entity_id, member_name(attributes, entity_id), attributes.get("entity_picture"))


def _num(value: Any) -> float | None:
    try:
        return None if value is None else float(value)
    except (TypeError, ValueError):
        return None


def fix_from_state(
    entity_id: str,
    state: str | None,
    attributes: Mapping[str, Any],
    fallback_ts: float | None = None,
) -> Fix | None:
    """Build a Fix from a device_tracker state, or None when it has no usable position."""
    if state in IGNORED_STATES:
        return None
    lat, lon = _num(attributes.get("latitude")), _num(attributes.get("longitude"))
    if lat is None or lon is None:
        return None
    ts = parse_ts(attributes.get("last_seen")) or fallback_ts
    if ts is None:
        return None
    place = attributes.get("place")
    return Fix(
        entity_id=entity_id,
        ts=ts,
        lat=lat,
        lon=lon,
        accuracy=_num(attributes.get("gps_accuracy")),
        speed=_num(attributes.get("speed")),
        driving=bool(attributes.get("driving")),
        battery=_num(attributes.get("battery_level")),
        charging=bool(attributes.get("battery_charging")),
        wifi=bool(attributes.get("wifi_on")),
        zone=str(state),
        address=attributes.get("address"),
        place=json.dumps(place) if place else None,
        at_loc_since=parse_ts(attributes.get("at_loc_since")),
    )
