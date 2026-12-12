"""Runtime that listens to Life360 trackers and writes their fixes to the store."""

from __future__ import annotations

import logging
from datetime import datetime, timedelta
from functools import partial

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, State, callback
from homeassistant.util import dt as dt_util

from .const import (
    BACKFILL_DAYS,
    BACKFILL_STEP_DAYS,
    CONF_RETENTION_DAYS,
    DEFAULT_RETENTION_DAYS,
    META_BACKFILLED,
)
from .models import Fix, MemberInfo, fix_from_state, is_life360, member_info
from .store import HistoryStore

_LOGGER = logging.getLogger(__name__)


class HistoryManager:
    """Buffers Life360 position reports and flushes them to SQLite in batches."""

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry, store: HistoryStore) -> None:
        self.hass = hass
        self.entry = entry
        self.store = store
        self._fixes: list[Fix] = []
        self._members: dict[str, MemberInfo] = {}
        self._backfilling = False

    # -- live tracking -------------------------------------------------
    @callback
    def handle_state(self, entity_id: str, state: State | None) -> None:
        if state is None or not is_life360(state.attributes):
            return
        self._members[entity_id] = member_info(entity_id, state.attributes)
        fix = fix_from_state(
            entity_id, state.state, state.attributes, state.last_updated.timestamp()
        )
        if fix is not None:
            self._fixes.append(fix)

    @callback
    def snapshot_current_states(self) -> None:
        for state in self.hass.states.async_all("device_tracker"):
            self.handle_state(state.entity_id, state)

    async def async_flush(self, _now: datetime | None = None) -> None:
        if not self._fixes and not self._members:
            return
        fixes, self._fixes = self._fixes, []
        members, self._members = list(self._members.values()), {}
        await self.hass.async_add_executor_job(self._write, members, fixes)

    def _write(self, members: list[MemberInfo], fixes: list[Fix]) -> None:
        self.store.upsert_members(members)
        added = self.store.add_fixes(fixes)
        if added:
            _LOGGER.debug("Stored %s new Life360 fixes", added)

    # -- retention -----------------------------------------------------
    @property
    def retention_days(self) -> int:
        return int(self.entry.options.get(CONF_RETENTION_DAYS, DEFAULT_RETENTION_DAYS))

    async def async_purge(self, _now: datetime | None = None) -> int:
        cutoff = (dt_util.utcnow() - timedelta(days=self.retention_days)).timestamp()
        removed = await self.hass.async_add_executor_job(self.store.purge, cutoff)
        if removed:
            _LOGGER.info("Purged %s Life360 fixes older than %s days", removed, self.retention_days)
        return removed

    # -- backfill from the recorder -----------------------------------
    async def async_initial_backfill(self, _hass: HomeAssistant | None = None) -> None:
        done = await self.hass.async_add_executor_job(self.store.get_meta, META_BACKFILLED)
        if done is None:
            await self.async_backfill(BACKFILL_DAYS)

    async def async_backfill(self, days: int) -> int:
        """Import fixes still held by the recorder. Safe to repeat: stored fixes are skipped."""
        if self._backfilling:
            return 0
        self._backfilling = True
        try:
            return await self._async_backfill(days)
        finally:
            self._backfilling = False

    async def _async_backfill(self, days: int) -> int:
        try:
            from homeassistant.components.recorder import get_instance, history
        except ImportError:  # recorder not available
            _LOGGER.warning("Recorder is not available, skipping Life360 backfill")
            return 0

        entity_ids = [
            s.entity_id
            for s in self.hass.states.async_all("device_tracker")
            if is_life360(s.attributes)
        ]
        if not entity_ids:
            _LOGGER.warning("No Life360 trackers found, skipping backfill")
            return 0

        now = dt_util.utcnow()
        start = now - timedelta(days=days)
        total = 0
        recorder = get_instance(self.hass)
        while start < now:
            end = min(start + timedelta(days=BACKFILL_STEP_DAYS), now)
            try:
                states = await recorder.async_add_executor_job(
                    partial(
                        history.get_significant_states,
                        self.hass,
                        start,
                        end,
                        entity_ids,
                        include_start_time_state=False,
                        significant_changes_only=False,
                        minimal_response=False,
                        no_attributes=False,
                    )
                )
            except Exception:  # noqa: BLE001 - the recorder API can change between releases
                _LOGGER.exception("Life360 backfill failed between %s and %s", start, end)
                return total
            members: dict[str, MemberInfo] = {}
            fixes: list[Fix] = []
            for entity_id, entity_states in states.items():
                for state in entity_states:
                    if not is_life360(state.attributes):
                        continue
                    members[entity_id] = member_info(entity_id, state.attributes)
                    fix = fix_from_state(
                        entity_id, state.state, state.attributes, state.last_updated.timestamp()
                    )
                    if fix is not None:
                        fixes.append(fix)
            await self.hass.async_add_executor_job(self._write, list(members.values()), fixes)
            total += len(fixes)
            start = end

        await self.hass.async_add_executor_job(self.store.set_meta, META_BACKFILLED, now.isoformat())
        _LOGGER.info("Life360 backfill read %s recorder fixes from the last %s days", total, days)
        return total

    async def async_shutdown(self) -> None:
        await self.async_flush()
        await self.hass.async_add_executor_job(self.store.close)
