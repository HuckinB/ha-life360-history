"""Run with the standard library; Home Assistant is not required."""

from __future__ import annotations

import sys
import unittest
from datetime import datetime, timezone
from pathlib import Path
from zoneinfo import ZoneInfo

COMPONENT = Path(__file__).resolve().parents[1] / "custom_components" / "life360_history"
sys.path.insert(0, str(COMPONENT))

from segments import (  # noqa: E402
    build_segments,
    daily_stats,
    haversine_m,
    place_label,
    place_summary,
)

UTC = timezone.utc
LONDON = ZoneInfo("Europe/London")


def ts(text: str) -> float:
    return datetime.fromisoformat(text).replace(tzinfo=UTC).timestamp()


def fix(when: str, lat: float, lon: float, **kw):
    base = {
        "ts": ts(when), "lat": lat, "lon": lon, "accuracy": 15.2, "speed": 0.0, "driving": False,
        "zone": "not_home", "address": None, "place": None, "at_loc_since": None,
    }
    base.update(kw)
    if isinstance(base["at_loc_since"], str):
        base["at_loc_since"] = ts(base["at_loc_since"])
    return base


HOME = (52.034246, -1.321475)
SILVERSTONE = (52.074284, -1.018049)

# Brandon's real reports from 2026-12-11 (home, charging on and off, GPS jitter of a few metres).
REAL_HOME_NIGHT = [
    ("02:22:35", 52.034246, -1.321475, 0.0), ("02:52:36", 52.034246, -1.321475, 0.0),
    ("03:22:39", 52.034246, -1.321475, 0.0), ("03:52:41", 52.034246, -1.321475, 0.0),
    ("04:22:43", 52.034246, -1.321475, 0.0), ("04:52:45", 52.034246, -1.321475, 0.0),
    ("05:22:46", 52.034246, -1.321475, 0.0), ("05:52:48", 52.034215, -1.321483, 0.0),
    ("06:22:48", 52.034246, -1.321475, 0.0), ("06:52:51", 52.034246, -1.321475, 0.0),
    ("07:22:52", 52.034246, -1.321475, 0.0), ("07:52:53", 52.034246, -1.321475, 0.0),
    ("08:22:58", 52.03425, -1.32148, 0.0), ("08:53:00", 52.034248, -1.321478, 0.804672),
    ("09:23:02", 52.034246, -1.321475, 0.0), ("09:53:04", 52.034217, -1.321487, 0.0),
    ("10:23:06", 52.034246, -1.321475, 0.0), ("10:39:09", 52.034246, -1.321475, 0.0),
    ("10:51:20", 52.034246, -1.321475, 0.0), ("11:06:29", 52.034246, -1.321475, 0.0),
]


class SegmentTests(unittest.TestCase):
    def test_real_night_at_home_is_one_stay(self):
        fixes = [
            fix(f"2026-12-11T{t}", la, lo, speed=sp, zone="home", at_loc_since="2026-12-10T22:52:22")
            for t, la, lo, sp in REAL_HOME_NIGHT
        ]
        segs = build_segments(fixes)
        self.assertEqual([s["type"] for s in segs], ["stay"])
        stay = segs[0]
        self.assertEqual(stay["label"], "Home")
        self.assertEqual(stay["fix_count"], 20)
        self.assertEqual(stay["start"], ts("2026-12-10T22:52:22"))
        self.assertEqual(stay["end"], ts("2026-12-11T11:06:29"))
        self.assertFalse(stay["ongoing"])

    def test_commute_is_stay_trip_stay(self):
        fixes = [fix(f"2026-12-11T{t}", *HOME, zone="home") for t in ("07:00:00", "07:30:00", "08:00:00")]
        for t, frac in (("08:04:00", .2), ("08:07:00", .4), ("08:10:00", .6), ("08:13:00", .8)):
            lat = HOME[0] + (SILVERSTONE[0] - HOME[0]) * frac
            lon = HOME[1] + (SILVERSTONE[1] - HOME[1]) * frac
            fixes.append(fix(f"2026-12-11T{t}", lat, lon, speed=80.0, driving=True))
        for t in ("08:16:30", "08:46:00", "09:16:00"):
            fixes.append(fix(f"2026-12-11T{t}", *SILVERSTONE, zone="Silverstone", at_loc_since="2026-12-11T08:16:00"))
        segs = build_segments(fixes)
        self.assertEqual([s["type"] for s in segs], ["stay", "trip", "stay"])
        home, trip, work = segs
        self.assertEqual((home["label"], work["label"]), ("Home", "Silverstone"))
        self.assertEqual(trip["start"], ts("2026-12-11T08:00:00"))
        self.assertEqual(trip["end"], ts("2026-12-11T08:16:00"))
        self.assertEqual((trip["from"], trip["to"]), ("Home", "Silverstone"))
        self.assertTrue(trip["driving"])
        self.assertFalse(trip["sparse"])
        self.assertEqual(trip["max_kmh"], 80.0)
        straight = haversine_m(*HOME, *SILVERSTONE)
        self.assertAlmostEqual(trip["distance_m"] / straight, 1.0, delta=0.01)
        self.assertEqual(len(trip["points"]), 6)
        self.assertEqual(work["start"], ts("2026-12-11T08:16:00"))

    def test_two_stays_with_no_reports_between_give_sparse_trip(self):
        fixes = [fix(f"2026-12-11T{t}", *HOME, zone="home") for t in ("07:00:00", "07:30:00")]
        fixes += [
            fix(f"2026-12-11T{t}", *SILVERSTONE, zone="Silverstone", at_loc_since="2026-12-11T09:00:00")
            for t in ("09:00:30", "09:30:00")
        ]
        segs = build_segments(fixes)
        self.assertEqual([s["type"] for s in segs], ["stay", "trip", "stay"])
        self.assertTrue(segs[1]["sparse"])
        self.assertEqual((segs[1]["from"], segs[1]["to"]), ("Home", "Silverstone"))
        self.assertEqual(segs[1]["start"], ts("2026-12-11T07:30:00"))
        self.assertEqual(segs[1]["end"], ts("2026-12-11T09:00:00"))

    def test_gps_jitter_inside_a_stay_does_not_split_it(self):
        fixes = [fix(f"2026-12-11T{t}", *HOME, zone="home") for t in ("08:00:00", "08:30:00", "09:00:00")]
        fixes.append(fix("2026-12-11T09:30:00", HOME[0] + 0.00135, HOME[1], zone="home"))  # ~150 m away
        fixes += [fix(f"2026-12-11T{t}", *HOME, zone="home") for t in ("10:00:00", "10:30:00")]
        segs = build_segments(fixes)
        self.assertEqual([s["type"] for s in segs], ["stay"])
        self.assertEqual(segs[0]["start"], ts("2026-12-11T08:00:00"))
        self.assertEqual(segs[0]["end"], ts("2026-12-11T10:30:00"))

    def test_ongoing_stay_and_ongoing_trip(self):
        fixes = [fix(f"2026-12-11T{t}", *HOME, zone="home") for t in ("08:00:00", "08:30:00")]
        now = ts("2026-12-11T09:00:00")
        stay = build_segments(fixes, now=now)[0]
        self.assertTrue(stay["ongoing"])
        self.assertEqual(stay["end"], now)

        fixes.append(fix("2026-12-11T08:40:00", HOME[0] + 0.02, HOME[1], speed=50.0, driving=True))
        fixes.append(fix("2026-12-11T08:45:00", HOME[0] + 0.04, HOME[1], speed=55.0, driving=True))
        segs = build_segments(fixes, now=ts("2026-12-11T08:46:00"))
        self.assertEqual([s["type"] for s in segs], ["stay", "trip"])
        self.assertTrue(segs[1]["ongoing"])
        self.assertIsNone(segs[1]["to"])

    def test_empty_and_single_fix(self):
        self.assertEqual(build_segments([]), [])
        self.assertEqual(build_segments([fix("2026-12-11T08:00:00", *HOME)]), [])

    def test_place_label_precedence(self):
        self.assertEqual(place_label({"zone": "home"}), "Home")
        self.assertEqual(place_label({"zone": "Hart Close", "place": '["Other"]'}), "Hart Close")
        self.assertEqual(place_label({"zone": "not_home", "place": '["Brandon\'s House (Plebians)", "x"]'}), "Brandon's House")
        self.assertEqual(place_label({"zone": "not_home", "address": "High St, England"}), "High St, England")
        self.assertEqual(place_label({"zone": "not_home"}), "Elsewhere")
        self.assertEqual(place_label({"zone": "not_home", "place": "not json"}), "Elsewhere")


class StatsTests(unittest.TestCase):
    def test_stay_across_midnight_splits_by_local_day(self):
        seg = [{"type": "stay", "label": "Home", "start": ts("2026-12-10T22:00:00"), "end": ts("2026-12-11T02:00:00")}]
        stats = daily_stats(seg, LONDON)
        self.assertEqual(stats["2026-12-10"]["home_s"], 7200.0)
        self.assertEqual(stats["2026-12-11"]["home_s"], 7200.0)

    def test_split_uses_local_time_in_summer(self):
        seg = [{"type": "stay", "label": "Home", "start": ts("2026-07-01T22:30:00"), "end": ts("2026-07-02T00:30:00")}]
        stats = daily_stats(seg, LONDON)  # BST: 23:30 -> 01:30 local
        self.assertEqual(stats["2026-07-01"]["home_s"], 1800.0)
        self.assertEqual(stats["2026-07-02"]["home_s"], 5400.0)

    def test_trip_adds_distance_trips_and_drive_time(self):
        segs = [
            {"type": "stay", "label": "Home", "start": ts("2026-12-11T06:00:00"), "end": ts("2026-12-11T08:00:00")},
            {"type": "trip", "start": ts("2026-12-11T08:00:00"), "end": ts("2026-12-11T08:30:00"),
             "distance_m": 21000.0, "max_kmh": 90.0, "driving": True},
            {"type": "stay", "label": "Silverstone", "start": ts("2026-12-11T08:30:00"), "end": ts("2026-12-11T12:30:00")},
        ]
        day = daily_stats(segs, LONDON)["2026-12-11"]
        self.assertEqual(day["trips"], 1)
        self.assertEqual(day["distance_m"], 21000.0)
        self.assertEqual(day["drive_s"], 1800.0)
        self.assertEqual(day["home_s"], 7200.0)
        self.assertEqual(day["away_s"], 1800.0 + 4 * 3600.0)
        self.assertEqual(list(day["places"]), ["Silverstone", "Home"])
        self.assertEqual(day["max_kmh"], 90.0)

    def test_place_summary_orders_by_time(self):
        segs = [
            {"type": "stay", "label": "Home", "start": 0.0, "end": 100.0},
            {"type": "stay", "label": "Silverstone", "start": 100.0, "end": 900.0},
            {"type": "stay", "label": "Home", "start": 900.0, "end": 1000.0},
            {"type": "trip", "start": 1000.0, "end": 1100.0},
        ]
        rows = place_summary(segs)
        self.assertEqual([r["label"] for r in rows], ["Silverstone", "Home"])
        self.assertEqual(rows[1]["visits"], 2)
        self.assertEqual(rows[1]["total_s"], 200.0)
        self.assertEqual(rows[1]["last_end"], 1000.0)


if __name__ == "__main__":
    unittest.main()
