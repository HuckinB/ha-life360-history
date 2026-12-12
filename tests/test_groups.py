from __future__ import annotations

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "custom_components" / "life360_history"))

from groups import circles_from_raw, dump_manual, load_manual, resolve_groups  # noqa: E402

RAW = {
    "circles": {
        "c1": {"name": "Family", "aids": ["a"], "mids": ["m1", "m2", "m9"]},
        "c2": {"name": "Plebians", "aids": ["a"], "mids": ["m1", "m3"]},
        "c3": {"name": "Empty", "aids": ["a"], "mids": ["m9"]},
    },
    "mem_details": {},
}
ENT = {"m1": "device_tracker.life360_brandon", "m2": "device_tracker.life360_helen_blake",
       "m3": "device_tracker.life360_kyle_matthews"}


class GroupTests(unittest.TestCase):
    def test_circles_become_groups_and_member_can_be_in_both(self):
        circles = circles_from_raw(RAW)
        groups = resolve_groups(circles, ENT, ENT.values())
        self.assertEqual([g["id"] for g in groups], ["all", "family", "plebians"])
        self.assertEqual(len(groups[0]["entity_ids"]), 3)
        fam = {g["id"]: g for g in groups}["family"]
        self.assertEqual(fam["entity_ids"], ["device_tracker.life360_brandon", "device_tracker.life360_helen_blake"])
        self.assertIn("device_tracker.life360_brandon", {g["id"]: g for g in groups}["plebians"]["entity_ids"])

    def test_unknown_members_and_empty_groups_dropped(self):
        groups = resolve_groups(circles_from_raw(RAW), ENT, ["device_tracker.life360_brandon"])
        self.assertEqual([g["id"] for g in groups], ["all", "family", "plebians"])
        self.assertEqual(groups[1]["entity_ids"], ["device_tracker.life360_brandon"])

    def test_manual_fallback_and_id_collisions(self):
        manual = {"family": {"name": "Mine", "entity_ids": ["device_tracker.life360_helen_blake", "nope"]}}
        groups = resolve_groups(circles_from_raw(RAW), ENT, ENT.values(), manual)
        self.assertEqual(groups[-1]["id"], "custom-family")
        self.assertEqual(groups[-1]["entity_ids"], ["device_tracker.life360_helen_blake"])

    def test_no_circles_still_has_all(self):
        self.assertEqual([g["id"] for g in resolve_groups(circles_from_raw(None), {}, ENT.values())], ["all"])

    def test_manual_roundtrip_and_bad_json(self):
        m = {"x": {"name": "X", "entity_ids": []}}
        self.assertEqual(load_manual(dump_manual(m)), m)
        self.assertEqual(load_manual("{not json"), {})
        self.assertEqual(load_manual(None), {})


if __name__ == "__main__":
    unittest.main()
