import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent.parent / "custom_components" / "life360_history"))

from wheelz_link import dump_links, load_links, match_drive  # noqa: E402


class TestLinks(unittest.TestCase):
    def test_roundtrip(self):
        links = {"device_tracker.life360_brandon": "huckinb"}
        self.assertEqual(load_links(dump_links(links)), links)

    def test_empty_and_bad_input(self):
        self.assertEqual(load_links(None), {})
        self.assertEqual(load_links(""), {})
        self.assertEqual(load_links("not json"), {})
        self.assertEqual(load_links("[1,2,3]"), {})


class TestMatchDrive(unittest.TestCase):
    def test_picks_best_overlap(self):
        trip = {"start": 1000, "end": 1600}
        drives = [
            {"id": "a", "start_ts": 0, "end_ts": 500, "max_speed_mph": 10, "avg_speed_mph": 5,
             "distance_mi": 1, "duration_s": 500, "peak_combined_g": 0.1, "stop_count": 1,
             "idle_seconds": 0, "hard_braking_count": 0, "hard_accel_count": 0,
             "elevation_gain_m": 0, "vehicle_make": "Ford", "vehicle_model": "Focus",
             "source": "own"},
            {"id": "b", "start_ts": 1050, "end_ts": 1550, "max_speed_mph": 37, "avg_speed_mph": 6,
             "distance_mi": 1.4, "duration_s": 500, "peak_combined_g": 0.24, "stop_count": 6,
             "idle_seconds": 137, "hard_braking_count": 0, "hard_accel_count": 0,
             "elevation_gain_m": 26.4, "vehicle_make": "Ford", "vehicle_model": "Focus Estate",
             "source": "friend"},
        ]
        match = match_drive(trip, drives)
        self.assertIsNotNone(match)
        self.assertEqual(match["max_mph"], 37)
        self.assertEqual(match["vehicle"], "Ford Focus Estate")
        self.assertEqual(match["stop_count"], 6)

    def test_no_overlap_returns_none(self):
        trip = {"start": 1000, "end": 1600}
        drives = [{"id": "a", "start_ts": 0, "end_ts": 500}]
        self.assertIsNone(match_drive(trip, drives))


if __name__ == "__main__":
    unittest.main()
