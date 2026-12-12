"""Life360 History: keeps every Life360 position report for later review."""

from __future__ import annotations

import time
from datetime import timedelta

import voluptuous as vol
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EVENT_STATE_CHANGED
from homeassistant.core import Event, HomeAssistant, ServiceCall, callback
from homeassistant.helpers.event import async_track_time_change, async_track_time_interval
from homeassistant.helpers.start import async_at_started
from homeassistant.helpers.typing import ConfigType

from .const import (
    BACKFILL_DAYS,
    DB_DIR,
    DB_FILE,
    DOMAIN,
    FLUSH_SECONDS,
    SERVICE_BACKFILL,
)
from . import api, panel
from .manager import HistoryManager
from .store import HistoryStore

type HistoryConfigEntry = ConfigEntry[HistoryManager]

BACKFILL_SCHEMA = vol.Schema({vol.Optional("days", default=BACKFILL_DAYS): vol.All(int, vol.Range(min=1, max=30))})


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    async def _backfill(call: ServiceCall) -> None:
        for entry in hass.config_entries.async_loaded_entries(DOMAIN):
            await entry.runtime_data.async_backfill(call.data["days"])

    hass.services.async_register(DOMAIN, SERVICE_BACKFILL, _backfill, schema=BACKFILL_SCHEMA)
    api.async_register(hass)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: HistoryConfigEntry) -> bool:
    store = HistoryStore(hass.config.path(DB_DIR, DB_FILE))
    await hass.async_add_executor_job(store.open)
    manager = HistoryManager(hass, entry, store)
    entry.runtime_data = manager

    manager.snapshot_current_states()
    await manager.async_flush()
    await panel.async_register_panel(hass, str(int(time.time())))
    entry.async_on_unload(lambda: panel.async_remove_panel(hass))

    @callback
    def _is_tracker(data: dict) -> bool:
        return data["entity_id"].startswith("device_tracker.")

    @callback
    def _on_state_changed(event: Event) -> None:
        manager.handle_state(event.data["entity_id"], event.data.get("new_state"))

    entry.async_on_unload(
        hass.bus.async_listen(EVENT_STATE_CHANGED, _on_state_changed, event_filter=_is_tracker)
    )
    entry.async_on_unload(
        async_track_time_interval(hass, manager.async_flush, timedelta(seconds=FLUSH_SECONDS))
    )
    entry.async_on_unload(async_track_time_change(hass, manager.async_purge, hour=3, minute=17, second=0))
    if (cancel_start := async_at_started(hass, _start_backfill(entry, manager))) is not None:
        entry.async_on_unload(cancel_start)
    entry.async_on_unload(entry.add_update_listener(_options_updated))
    entry.async_on_unload(manager.async_shutdown)
    return True


def _start_backfill(entry: HistoryConfigEntry, manager: HistoryManager):
    @callback
    def _run(hass: HomeAssistant) -> None:
        entry.async_create_background_task(
            hass, manager.async_initial_backfill(), f"{DOMAIN}_initial_backfill"
        )

    return _run


async def _options_updated(hass: HomeAssistant, entry: HistoryConfigEntry) -> None:
    await entry.runtime_data.async_purge()


async def async_unload_entry(hass: HomeAssistant, entry: HistoryConfigEntry) -> bool:
    return True
