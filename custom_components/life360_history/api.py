"""Admin-only WebSocket API used by the Life360 History panel."""

from __future__ import annotations

import json
import time
from datetime import date, datetime, time as dtime, timedelta
from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import DOMAIN
from .groups import ALL_GROUP_ID, circles_from_raw, dump_manual, load_manual, resolve_groups
from .insights import apply_names, dump_places, find_meetups, frequent_places, load_places
from .segments import build_segments, daily_stats, place_summary
from .wheelz_link import dump_links, load_links, match_drive

MANUAL_KEY = "manual_groups"
PLACES_KEY = "place_names"
WHEELZ_LINKS_KEY = "wheelz_links"
DEFAULT_GROUP_KEY = "default_group_id"
MAX_RANGE_DAYS = 400
LIFE360_DOMAIN = "life360"
WHEELZ_DOMAIN = "wheelz_history"


def _store(hass: HomeAssistant):
    for entry in hass.config_entries.async_loaded_entries(DOMAIN):
        return entry.runtime_data.store
    return None


def _wheelz_entry(hass: HomeAssistant):
    """The loaded Wheelz History config entry, if that integration is set up too."""
    for entry in hass.config_entries.async_loaded_entries(WHEELZ_DOMAIN):
        return entry
    return None


def _wheelz_store(hass: HomeAssistant):
    entry = _wheelz_entry(hass)
    return entry.runtime_data.store if entry else None


async def _circles(hass: HomeAssistant) -> dict[str, dict[str, Any]]:
    """Circles as cached by the Life360 integration itself. Nothing is sent to Life360."""
    for entry in hass.config_entries.async_loaded_entries(LIFE360_DOMAIN):
        data = getattr(getattr(entry.runtime_data, "coordinator", None), "data", None)
        if data is not None and getattr(data, "circles", None):
            return {
                cid: {"name": c.name, "mids": sorted(c.mids)} for cid, c in data.circles.items()
            }
    try:
        raw = await Store(hass, 1, LIFE360_DOMAIN).async_load()
    except Exception:  # noqa: BLE001 - a missing/corrupt cache just means no circle groups
        raw = None
    return circles_from_raw(raw)


def _entity_by_mid(hass: HomeAssistant) -> dict[str, str]:
    reg = er.async_get(hass)
    return {
        e.unique_id: e.entity_id
        for e in reg.entities.values()
        if e.platform == LIFE360_DOMAIN and e.domain == "device_tracker"
    }


async def _groups(hass: HomeAssistant, store, members: list[dict[str, Any]]) -> list[dict[str, Any]]:
    manual = load_manual(await hass.async_add_executor_job(store.get_meta, MANUAL_KEY))
    return resolve_groups(
        await _circles(hass), _entity_by_mid(hass), [m["entity_id"] for m in members], manual
    )


def _pick(groups: list[dict[str, Any]], group_id: str, entity_ids: list[str] | None) -> list[str]:
    if entity_ids:
        return entity_ids
    for g in groups:
        if g["id"] == group_id:
            return g["entity_ids"]
    return []


def _local_range(start: str, end: str) -> tuple[float, float, date, date]:
    tz = dt_util.get_default_time_zone()
    d0, d1 = date.fromisoformat(start), date.fromisoformat(end)
    if d1 < d0 or (d1 - d0).days >= MAX_RANGE_DAYS:
        raise ValueError("bad range")
    t0 = datetime.combine(d0, dtime.min, tz).timestamp()
    t1 = datetime.combine(d1 + timedelta(days=1), dtime.min, tz).timestamp()
    return t0, t1, d0, d1


def _by_entity(rows: list[dict[str, Any]]) -> dict[str, list[dict[str, Any]]]:
    out: dict[str, list[dict[str, Any]]] = {}
    for r in rows:
        out.setdefault(r["entity_id"], []).append(r)
    return out


def _compact(r: dict[str, Any]) -> list[Any]:
    return [r["ts"], r["lat"], r["lon"], r.get("speed"), r.get("accuracy"), r.get("battery"),
            1 if r.get("driving") else 0, r.get("zone")]


@callback
def async_register(hass: HomeAssistant) -> None:
    for cmd in (
        ws_overview, ws_day, ws_stats, ws_save_group, ws_delete_group, ws_places,
        ws_save_place, ws_delete_place, ws_refresh, ws_wheelz_friends, ws_save_link,
        ws_wheelz_live, ws_set_default_group,
    ):
        websocket_api.async_register_command(hass, cmd)


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/overview"})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_overview(hass: HomeAssistant, connection, msg) -> None:
    store = _store(hass)
    if store is None:
        connection.send_error(msg["id"], "not_loaded", "Life360 History is not set up")
        return
    members = await hass.async_add_executor_job(store.members)
    bounds = await hass.async_add_executor_job(store.bounds)
    count = await hass.async_add_executor_job(store.count)
    links = load_links(await hass.async_add_executor_job(store.get_meta, WHEELZ_LINKS_KEY))
    preferred_group = await hass.async_add_executor_job(store.get_meta, DEFAULT_GROUP_KEY)
    connection.send_result(msg["id"], {
        "members": members,
        "groups": await _groups(hass, store, members),
        "bounds": list(bounds) if bounds else None,
        "fix_count": count,
        "time_zone": str(dt_util.get_default_time_zone()),
        "now": time.time(),
        "default_group": ALL_GROUP_ID,
        "preferred_group": preferred_group,
        "wheelz_available": _wheelz_entry(hass) is not None,
        "wheelz_links": links,
    })


@websocket_api.websocket_command({
    vol.Required("type"): f"{DOMAIN}/set_default_group",
    vol.Required("group_id"): str,
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_set_default_group(hass: HomeAssistant, connection, msg) -> None:
    """Remember which group should be selected whenever the panel is opened."""
    store = _store(hass)
    if store is None:
        connection.send_error(msg["id"], "not_loaded", "Life360 History is not set up")
        return
    await hass.async_add_executor_job(store.set_meta, DEFAULT_GROUP_KEY, msg["group_id"])
    connection.send_result(msg["id"], {"preferred_group": msg["group_id"]})


@websocket_api.websocket_command({
    vol.Required("type"): f"{DOMAIN}/day",
    vol.Required("date"): str,
    vol.Optional("group_id", default=ALL_GROUP_ID): str,
    vol.Optional("entity_ids"): [str],
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_day(hass: HomeAssistant, connection, msg) -> None:
    store = _store(hass)
    if store is None:
        connection.send_error(msg["id"], "not_loaded", "Life360 History is not set up")
        return
    try:
        t0, t1, _, _ = _local_range(msg["date"], msg["date"])
    except ValueError:
        connection.send_error(msg["id"], "invalid_format", "date must be YYYY-MM-DD")
        return
    members = await hass.async_add_executor_job(store.members)
    ents = _pick(await _groups(hass, store, members), msg["group_id"], msg.get("entity_ids"))
    now = time.time()
    links = load_links(await hass.async_add_executor_job(store.get_meta, WHEELZ_LINKS_KEY))
    wheelz_store = _wheelz_store(hass)

    def work() -> dict[str, Any]:
        places = load_places(store.get_meta(PLACES_KEY))
        # Context either side so a stay or trip crossing midnight is shown whole.
        rows = store.fixes(ents, t0 - 86400, t1 + 86400)
        wheelz_drives: dict[str, list[dict[str, Any]]] = {}
        if wheelz_store is not None:
            for uname in set(links.values()):
                wheelz_drives[uname] = wheelz_store.drives([uname], t0 - 86400, t1 + 86400)
        out: dict[str, Any] = {}
        stays: dict[str, list[dict[str, Any]]] = {}
        for ent, fx in _by_entity(rows).items():
            segs = [
                s for s in apply_names(build_segments(fx, now=now), places) if s["end"] > t0 and s["start"] < t1
            ]
            drives = wheelz_drives.get(links.get(ent, ""), [])
            if drives:
                for seg in segs:
                    if seg["type"] == "trip":
                        wz = match_drive(seg, drives)
                        if wz is not None:
                            seg["wheelz"] = wz
            out[ent] = {"fixes": [_compact(f) for f in fx if t0 <= f["ts"] < t1], "segments": segs}
            stays[ent] = [s for s in segs if s["type"] == "stay"]
        return {"members": out, "meetups": find_meetups(stays)}

    result = await hass.async_add_executor_job(work)
    connection.send_result(msg["id"], {"start": t0, "end": t1, **result})


@websocket_api.websocket_command({
    vol.Required("type"): f"{DOMAIN}/stats",
    vol.Required("start"): str,
    vol.Required("end"): str,
    vol.Optional("group_id", default=ALL_GROUP_ID): str,
    vol.Optional("entity_ids"): [str],
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_stats(hass: HomeAssistant, connection, msg) -> None:
    store = _store(hass)
    if store is None:
        connection.send_error(msg["id"], "not_loaded", "Life360 History is not set up")
        return
    try:
        t0, t1, _, _ = _local_range(msg["start"], msg["end"])
    except ValueError:
        connection.send_error(msg["id"], "invalid_format", f"dates must be YYYY-MM-DD, at most {MAX_RANGE_DAYS} days")
        return
    members = await hass.async_add_executor_job(store.members)
    ents = _pick(await _groups(hass, store, members), msg["group_id"], msg.get("entity_ids"))
    tz = dt_util.get_default_time_zone()
    now = time.time()

    def work() -> dict[str, Any]:
        places = load_places(store.get_meta(PLACES_KEY))
        rows = store.fixes(ents, t0 - 86400, t1 + 86400)
        out: dict[str, Any] = {}
        for ent, fx in _by_entity(rows).items():
            segs = [s for s in apply_names(build_segments(fx, now=now), places) if s["end"] > t0 and s["start"] < t1]
            out[ent] = {
                "daily": daily_stats(segs, tz),
                "places": place_summary(segs),
                "trip_count": sum(1 for s in segs if s["type"] == "trip"),
            }
        return out

    connection.send_result(msg["id"], {"start": t0, "end": t1, "members": await hass.async_add_executor_job(work)})


@websocket_api.websocket_command({
    vol.Required("type"): f"{DOMAIN}/save_group",
    vol.Required("name"): vol.All(str, vol.Length(min=1, max=60)),
    vol.Required("entity_ids"): [str],
    vol.Optional("key"): str,
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_save_group(hass: HomeAssistant, connection, msg) -> None:
    store = _store(hass)
    if store is None:
        connection.send_error(msg["id"], "not_loaded", "Life360 History is not set up")
        return
    manual = load_manual(await hass.async_add_executor_job(store.get_meta, MANUAL_KEY))
    key = msg.get("key") or msg["name"]
    manual[key] = {"name": msg["name"], "entity_ids": sorted(set(msg["entity_ids"]))}
    await hass.async_add_executor_job(store.set_meta, MANUAL_KEY, dump_manual(manual))
    members = await hass.async_add_executor_job(store.members)
    connection.send_result(msg["id"], {"groups": await _groups(hass, store, members)})


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/delete_group", vol.Required("key"): str})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_delete_group(hass: HomeAssistant, connection, msg) -> None:
    store = _store(hass)
    if store is None:
        connection.send_error(msg["id"], "not_loaded", "Life360 History is not set up")
        return
    manual = load_manual(await hass.async_add_executor_job(store.get_meta, MANUAL_KEY))
    manual.pop(msg["key"], None)
    await hass.async_add_executor_job(store.set_meta, MANUAL_KEY, dump_manual(manual))
    members = await hass.async_add_executor_job(store.members)
    connection.send_result(msg["id"], {"groups": await _groups(hass, store, members)})


@websocket_api.websocket_command({
    vol.Required("type"): f"{DOMAIN}/places",
    vol.Optional("days", default=90): vol.All(int, vol.Range(min=1, max=366)),
    vol.Optional("group_id", default=ALL_GROUP_ID): str,
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_places(hass: HomeAssistant, connection, msg) -> None:
    store = _store(hass)
    if store is None:
        connection.send_error(msg["id"], "not_loaded", "Life360 History is not set up")
        return
    members = await hass.async_add_executor_job(store.members)
    ents = _pick(await _groups(hass, store, members), msg["group_id"], None)
    now = time.time()

    def work() -> list[dict[str, Any]]:
        places = load_places(store.get_meta(PLACES_KEY))
        rows = store.fixes(ents, now - msg["days"] * 86400, now + 1)
        stays = {
            ent: [s for s in build_segments(fx, now=now) if s["type"] == "stay"]
            for ent, fx in _by_entity(rows).items()
        }
        return frequent_places(stays, places)

    connection.send_result(msg["id"], {"places": await hass.async_add_executor_job(work)})


@websocket_api.websocket_command({
    vol.Required("type"): f"{DOMAIN}/save_place",
    vol.Required("name"): vol.All(str, vol.Length(min=1, max=60)),
    vol.Required("lat"): vol.Coerce(float),
    vol.Required("lon"): vol.Coerce(float),
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_save_place(hass: HomeAssistant, connection, msg) -> None:
    store = _store(hass)
    if store is None:
        connection.send_error(msg["id"], "not_loaded", "Life360 History is not set up")
        return
    from .insights import NAME_RADIUS_M
    from .segments import haversine_m

    def work() -> None:
        places = [
            p for p in load_places(store.get_meta(PLACES_KEY))
            if haversine_m(p["lat"], p["lon"], msg["lat"], msg["lon"]) > NAME_RADIUS_M
        ]
        places.append({"name": msg["name"], "lat": msg["lat"], "lon": msg["lon"]})
        store.set_meta(PLACES_KEY, dump_places(places))

    await hass.async_add_executor_job(work)
    connection.send_result(msg["id"], {})


@websocket_api.websocket_command({
    vol.Required("type"): f"{DOMAIN}/delete_place",
    vol.Required("lat"): vol.Coerce(float),
    vol.Required("lon"): vol.Coerce(float),
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_delete_place(hass: HomeAssistant, connection, msg) -> None:
    store = _store(hass)
    if store is None:
        connection.send_error(msg["id"], "not_loaded", "Life360 History is not set up")
        return
    from .insights import NAME_RADIUS_M
    from .segments import haversine_m

    def work() -> None:
        places = [
            p for p in load_places(store.get_meta(PLACES_KEY))
            if haversine_m(p["lat"], p["lon"], msg["lat"], msg["lon"]) > NAME_RADIUS_M
        ]
        store.set_meta(PLACES_KEY, dump_places(places))

    await hass.async_add_executor_job(work)
    connection.send_result(msg["id"], {})


@websocket_api.websocket_command({
    vol.Required("type"): f"{DOMAIN}/refresh",
    vol.Required("entity_ids"): vol.All([str], vol.Length(max=25)),
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_refresh(hass: HomeAssistant, connection, msg) -> None:
    """Ask Life360 for fresh locations (it then reports every few seconds for about a minute)."""
    ents = [e for e in msg["entity_ids"] if e.startswith("device_tracker.life360_")]
    if ents and hass.services.has_service(LIFE360_DOMAIN, "update_location"):
        await hass.services.async_call(LIFE360_DOMAIN, "update_location", {"entity_id": ents}, blocking=False)
    connection.send_result(msg["id"], {"requested": len(ents)})


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/wheelz_friends"})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_wheelz_friends(hass: HomeAssistant, connection, msg) -> None:
    """Who's available to link to a Life360 member: your own Wheelz account plus
    every friend getFriendsOverview has told it about."""
    entry = _wheelz_entry(hass)
    if entry is None:
        connection.send_result(msg["id"], {"available": False, "friends": []})
        return
    friends = await hass.async_add_executor_job(entry.runtime_data.store.friends)
    rows = [{"username": entry.data.get("username"), "display_name": "My own Wheelz account", "is_driving": False}]
    rows += [
        {"username": f["username"], "display_name": f["display_name"], "is_driving": bool(f["is_driving"])}
        for f in friends
    ]
    connection.send_result(msg["id"], {"available": True, "friends": rows})


@websocket_api.websocket_command({
    vol.Required("type"): f"{DOMAIN}/save_link",
    vol.Required("entity_id"): str,
    vol.Optional("wheelz_username"): vol.Any(str, None),
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_save_link(hass: HomeAssistant, connection, msg) -> None:
    store = _store(hass)
    if store is None:
        connection.send_error(msg["id"], "not_loaded", "Life360 History is not set up")
        return
    links = load_links(await hass.async_add_executor_job(store.get_meta, WHEELZ_LINKS_KEY))
    username = msg.get("wheelz_username")
    if username:
        links[msg["entity_id"]] = username
    else:
        links.pop(msg["entity_id"], None)
    await hass.async_add_executor_job(store.set_meta, WHEELZ_LINKS_KEY, dump_links(links))
    connection.send_result(msg["id"], {"links": links})


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/wheelz_live"})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_wheelz_live(hass: HomeAssistant, connection, msg) -> None:
    """Live driving position for every linked member currently on a drive, for the map."""
    store = _store(hass)
    wheelz_store = _wheelz_store(hass)
    if store is None or wheelz_store is None:
        connection.send_result(msg["id"], {"live": {}})
        return
    links = load_links(await hass.async_add_executor_job(store.get_meta, WHEELZ_LINKS_KEY))
    friends_by_username = {
        f["username"]: f for f in await hass.async_add_executor_job(wheelz_store.friends)
    }
    live: dict[str, Any] = {}
    for entity_id, username in links.items():
        f = friends_by_username.get(username)
        if f and f["is_driving"] and f["last_lat"] is not None:
            route_json = f["last_route_json"] if "last_route_json" in f.keys() else None
            try:
                route = json.loads(route_json) if route_json else []
            except ValueError:
                route = []
            live[entity_id] = {
                "lat": f["last_lat"],
                "lon": f["last_lon"],
                "username": username,
                "speed_mph": f["last_speed_mph"] if "last_speed_mph" in f.keys() else None,
                "heading": f["last_heading"] if "last_heading" in f.keys() else None,
                "route": route,
            }
    connection.send_result(msg["id"], {"live": live})
