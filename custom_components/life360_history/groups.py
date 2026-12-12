"""Group (Life360 circle) resolution. Pure Python, no Home Assistant imports."""

from __future__ import annotations

import json
import re
from typing import Any, Iterable, Mapping

ALL_GROUP_ID = "all"
_SLUG = re.compile(r"[^a-z0-9]+")


def slug(text: str) -> str:
    return _SLUG.sub("-", text.lower()).strip("-") or "group"


def circles_from_raw(raw: Mapping[str, Any] | None) -> dict[str, dict[str, Any]]:
    """Parse the Life360 integration's own cached circles: {cid: {"name", "mids"}}."""
    out: dict[str, dict[str, Any]] = {}
    if not raw:
        return out
    circles = raw.get("circles") if isinstance(raw, Mapping) else None
    for cid, data in (circles or {}).items():
        if isinstance(data, Mapping) and data.get("name"):
            out[str(cid)] = {"name": str(data["name"]), "mids": sorted(str(m) for m in data.get("mids", []))}
    return out


def resolve_groups(
    circles: Mapping[str, Mapping[str, Any]],
    entity_by_mid: Mapping[str, str],
    known_entities: Iterable[str],
    manual: Mapping[str, Mapping[str, Any]] | None = None,
) -> list[dict[str, Any]]:
    """Return groups as [{"id","name","source","entity_ids"}], 'all' first, then circles, then manual.

    Circle members are mapped to tracker entities through `entity_by_mid` (the tracker's
    unique_id is the Life360 member id). Members with no tracker are dropped; empty groups too.
    """
    known = sorted(set(known_entities))
    groups: list[dict[str, Any]] = [{"id": ALL_GROUP_ID, "name": "Everyone", "source": "all", "entity_ids": known}]
    known_set = set(known)
    used: set[str] = {ALL_GROUP_ID}

    def unique(base: str) -> str:
        gid, n = base, 2
        while gid in used:
            gid, n = f"{base}-{n}", n + 1
        used.add(gid)
        return gid

    for cid, circle in sorted(circles.items(), key=lambda kv: kv[1]["name"].lower()):
        ents = sorted({entity_by_mid[m] for m in circle["mids"] if entity_by_mid.get(m) in known_set})
        if ents:
            groups.append({"id": unique(slug(circle["name"])), "name": circle["name"], "source": "life360", "entity_ids": ents})

    for gid, g in sorted((manual or {}).items()):
        ents = sorted(e for e in g.get("entity_ids", []) if e in known_set)
        groups.append({"id": unique(f"custom-{slug(gid)}"), "name": str(g.get("name") or gid), "source": "custom", "entity_ids": ents})
    return groups


def load_manual(raw: str | None) -> dict[str, dict[str, Any]]:
    if not raw:
        return {}
    try:
        data = json.loads(raw)
    except ValueError:
        return {}
    return {k: v for k, v in data.items() if isinstance(v, dict)} if isinstance(data, dict) else {}


def dump_manual(groups: Mapping[str, Mapping[str, Any]]) -> str:
    return json.dumps(groups, sort_keys=True)
