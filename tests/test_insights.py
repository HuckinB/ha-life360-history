from __future__ import annotations

import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "custom_components" / "life360_history"
sys.path.insert(0, str(ROOT))

from insights import apply_names, dump_places, find_meetups, frequent_places, load_places, name_at  # noqa: E402

S = (52.074284, -1.018049)
H = (52.034246, -1.321475)


def stay(start, end, pos, label):
    return {"type": "stay", "start": start, "end": end, "lat": pos[0], "lon": pos[1], "label": label}


class InsightTests(unittest.TestCase):
    def test_meetup_pair_and_merge_into_group(self):
        stays = {
            "a": [stay(0, 7200, S, "Silverstone")],
            "b": [stay(1800, 5400, (S[0] + 0.0004, S[1]), "Silverstone")],
            "c": [stay(3600, 9000, S, "Silverstone")],
        }
        m = find_meetups(stays)
        self.assertEqual(len(m), 1)
        self.assertEqual(m[0]["members"], ["a", "b", "c"])
        self.assertEqual((m[0]["start"], m[0]["end"]), (1800, 7200))

    def test_short_or_distant_overlap_is_not_a_meetup(self):
        self.assertEqual(find_meetups({"a": [stay(0, 3600, S, "x")], "b": [stay(3000, 6000, S, "x")]}), [])
        self.assertEqual(find_meetups({"a": [stay(0, 3600, S, "x")], "b": [stay(0, 3600, H, "y")]}), [])

    def test_names_apply_to_stays_and_trip_ends(self):
        places = [{"name": "Work", "lat": S[0], "lon": S[1]}]
        segs = [stay(0, 100, H, "Home"), {"type": "trip", "from": "Home", "to": "Elsewhere"}, stay(200, 900, (S[0] + 0.0003, S[1]), "Elsewhere")]
        out = apply_names(segs, places)
        self.assertEqual(out[2]["label"], "Work")
        self.assertEqual(out[1]["to"], "Work")
        self.assertEqual(segs[2]["label"], "Elsewhere")  # input untouched
        self.assertIsNone(name_at(places, *H))

    def test_frequent_places(self):
        stays = {"a": [stay(0, 3600, S, "High St"), stay(10000, 12000, (S[0] + 0.0002, S[1]), "High St"), stay(0, 50, H, "Home")]}
        out = frequent_places(stays, [])
        self.assertEqual(len(out), 1)
        self.assertEqual((out[0]["visits"], out[0]["total_s"], out[0]["named"]), (2, 5600.0, False))
        named = frequent_places(stays, [{"name": "Tesco", "lat": S[0], "lon": S[1]}])
        self.assertEqual((named[0]["label"], named[0]["named"]), ("Tesco", True))

    def test_places_roundtrip(self):
        p = [{"name": "X", "lat": 1.0, "lon": 2.0}]
        self.assertEqual(load_places(dump_places(p)), p)
        self.assertEqual(load_places("nope"), [])
        self.assertEqual(load_places('[{"name": "no coords"}]'), [])


if __name__ == "__main__":
    unittest.main()
