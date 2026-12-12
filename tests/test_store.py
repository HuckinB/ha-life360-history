"""Run with the standard library; Home Assistant is not required."""

from __future__ import annotations

import sys
import tempfile
import unittest
from pathlib import Path

COMPONENT = Path(__file__).resolve().parents[1] / "custom_components" / "life360_history"
sys.path.insert(0, str(COMPONENT))

from models import fix_from_state, is_life360, member_info, member_name, parse_ts  # noqa: E402
from store import HistoryStore  # noqa: E402

ATTRS = {
    "attribution": "Data provided by life360.com",
    "friendly_name": "Life360 Brandon",
    "latitude": 52.034246,
    "longitude": -1.321475,
    "gps_accuracy": 15.2,
    "address": "Cotefield Drive, England",
    "at_loc_since": "2026-12-11T21:07:44+00:00",
    "battery_charging": True,
    "battery_level": 40.0,
    "driving": False,
    "last_seen": "2026-12-12T02:06:33+00:00",
    "place": ["Home (Family)", "Brandon's House (Plebians)"],
    "speed": 0.0,
    "wifi_on": True,
    "entity_picture": "https://example.invalid/a.jpg",
}


def make_fix(entity_id="device_tracker.life360_brandon", **over):
    attrs = {**ATTRS, **over.pop("attrs", {})}
    return fix_from_state(entity_id, over.pop("state", "home"), attrs, over.pop("fallback", None))


class ModelTests(unittest.TestCase):
    def test_parse_ts_handles_iso_z_and_naive(self):
        self.assertEqual(parse_ts("2026-12-12T02:06:33+00:00"), parse_ts("2026-12-12T02:06:33Z"))
        self.assertEqual(parse_ts("2026-12-12T02:06:33"), parse_ts("2026-12-12T02:06:33+00:00"))
        self.assertIsNone(parse_ts("not a date"))
        self.assertIsNone(parse_ts(None))

    def test_fix_uses_last_seen_not_fallback(self):
        fix = make_fix(fallback=1.0)
        self.assertEqual(fix.ts, parse_ts(ATTRS["last_seen"]))
        self.assertEqual(fix.zone, "home")
        self.assertTrue(fix.charging)
        self.assertEqual(fix.place, '["Home (Family)", "Brandon\'s House (Plebians)"]')

    def test_fix_falls_back_when_last_seen_missing(self):
        fix = make_fix(attrs={"last_seen": None}, fallback=1234.0)
        self.assertEqual(fix.ts, 1234.0)

    def test_unusable_states_are_skipped(self):
        self.assertIsNone(make_fix(state="unavailable"))
        self.assertIsNone(make_fix(state="unknown"))
        self.assertIsNone(make_fix(attrs={"latitude": None}))
        self.assertIsNone(make_fix(attrs={"last_seen": None}))

    def test_life360_detection_and_names(self):
        self.assertTrue(is_life360(ATTRS))
        self.assertFalse(is_life360({"attribution": "something else"}))
        self.assertFalse(is_life360({}))
        self.assertEqual(member_name(ATTRS, "device_tracker.x"), "Brandon")
        self.assertEqual(member_name({}, "device_tracker.life360_x"), "life360_x")
        self.assertEqual(member_info("device_tracker.life360_brandon", ATTRS).picture, ATTRS["entity_picture"])


class StoreTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.store = HistoryStore(Path(self.tmp.name) / "sub" / "history.db")
        self.store.open()
        self.addCleanup(self.tmp.cleanup)
        self.addCleanup(self.store.close)

    def fixes(self, n, entity_id="device_tracker.life360_brandon", start=1_000_000.0):
        return [
            make_fix(entity_id, attrs={"last_seen": start + i * 60, "latitude": 52.0 + i / 1000})
            for i in range(n)
        ]

    def test_dedupes_on_entity_and_timestamp(self):
        batch = self.fixes(5)
        self.assertEqual(self.store.add_fixes(batch), 5)
        self.assertEqual(self.store.add_fixes(batch), 0)
        self.assertEqual(self.store.add_fixes(batch + self.fixes(2, start=2_000_000.0)), 2)
        self.assertEqual(self.store.count(), 7)

    def test_same_timestamp_for_different_members_is_kept(self):
        self.store.add_fixes(self.fixes(1) + self.fixes(1, "device_tracker.life360_helen_blake"))
        self.assertEqual(self.store.count(), 2)

    def test_query_filters_members_and_range(self):
        self.store.add_fixes(self.fixes(10) + self.fixes(10, "device_tracker.life360_helen_blake"))
        rows = self.store.fixes(["device_tracker.life360_brandon"], 1_000_000.0, 1_000_000.0 + 300)
        self.assertEqual(len(rows), 5)
        self.assertEqual({r["entity_id"] for r in rows}, {"device_tracker.life360_brandon"})
        self.assertEqual([r["ts"] for r in rows], sorted(r["ts"] for r in rows))
        self.assertEqual(len(self.store.fixes(None, 0, 9e9)), 20)
        self.assertEqual(self.store.fixes([], 0, 9e9), [])
        self.assertEqual(len(self.store.fixes(None, 0, 9e9, limit=3)), 3)

    def test_purge_removes_only_old_fixes(self):
        self.store.add_fixes(self.fixes(10))
        removed = self.store.purge(1_000_000.0 + 300)
        self.assertEqual(removed, 5)
        self.assertEqual(self.store.count(), 5)
        self.assertEqual(self.store.bounds(), (1_000_300.0, 1_000_540.0))

    def test_members_upsert_and_fix_count(self):
        info = member_info("device_tracker.life360_brandon", ATTRS)
        self.store.upsert_members([info])
        self.store.add_fixes(self.fixes(3))
        renamed = member_info("device_tracker.life360_brandon", {**ATTRS, "friendly_name": "Life360 Brandon H", "entity_picture": None})
        self.store.upsert_members([renamed])
        members = self.store.members()
        self.assertEqual(len(members), 1)
        self.assertEqual(members[0]["name"], "Brandon H")
        self.assertEqual(members[0]["picture"], ATTRS["entity_picture"])
        self.assertEqual(members[0]["fix_count"], 3)
        self.assertEqual(members[0]["last_ts"], 1_000_120.0)

    def test_meta_roundtrip_and_reopen_keeps_data(self):
        self.assertIsNone(self.store.get_meta("backfilled"))
        self.store.set_meta("backfilled", "yes")
        self.store.add_fixes(self.fixes(2))
        path = self.store._path
        self.store.close()
        again = HistoryStore(path)
        again.open()
        self.addCleanup(again.close)
        self.assertEqual(again.get_meta("backfilled"), "yes")
        self.assertEqual(again.count(), 2)
        self.store.open()


if __name__ == "__main__":
    unittest.main()
