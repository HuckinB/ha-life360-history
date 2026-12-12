"""SQLite store for Life360 fixes. Standard library only; callers run it in an executor."""

from __future__ import annotations

import sqlite3
import threading
from pathlib import Path
from typing import Any, Iterable

SCHEMA_VERSION = 1

SCHEMA = """
CREATE TABLE IF NOT EXISTS members (
    entity_id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    picture TEXT,
    last_ts REAL
);
CREATE TABLE IF NOT EXISTS fixes (
    entity_id TEXT NOT NULL,
    ts REAL NOT NULL,
    lat REAL NOT NULL,
    lon REAL NOT NULL,
    accuracy REAL,
    speed REAL,
    driving INTEGER NOT NULL DEFAULT 0,
    battery REAL,
    charging INTEGER NOT NULL DEFAULT 0,
    wifi INTEGER NOT NULL DEFAULT 0,
    zone TEXT,
    address TEXT,
    place TEXT,
    at_loc_since REAL,
    PRIMARY KEY (entity_id, ts)
) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS fixes_ts ON fixes (ts);
CREATE TABLE IF NOT EXISTS groups (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    source TEXT NOT NULL DEFAULT 'manual'
);
CREATE TABLE IF NOT EXISTS group_members (
    group_id TEXT NOT NULL REFERENCES groups(id) ON DELETE CASCADE,
    entity_id TEXT NOT NULL,
    PRIMARY KEY (group_id, entity_id)
);
CREATE TABLE IF NOT EXISTS meta (
    key TEXT PRIMARY KEY,
    value TEXT
);
"""

FIX_COLUMNS = (
    "entity_id", "ts", "lat", "lon", "accuracy", "speed", "driving", "battery",
    "charging", "wifi", "zone", "address", "place", "at_loc_since",
)


class HistoryStore:
    """Thread-safe wrapper around one SQLite file."""

    def __init__(self, path: str | Path) -> None:
        self._path = str(path)
        self._lock = threading.RLock()
        self._db: sqlite3.Connection | None = None

    # -- lifecycle -----------------------------------------------------
    def open(self) -> None:
        with self._lock:
            if self._db is not None:
                return
            if self._path != ":memory:":
                Path(self._path).parent.mkdir(parents=True, exist_ok=True)
            db = sqlite3.connect(self._path, check_same_thread=False)
            db.row_factory = sqlite3.Row
            db.execute("PRAGMA journal_mode=WAL")
            db.execute("PRAGMA synchronous=NORMAL")
            db.execute("PRAGMA foreign_keys=ON")
            db.executescript(SCHEMA)
            db.execute(f"PRAGMA user_version={SCHEMA_VERSION}")
            db.commit()
            self._db = db

    def close(self) -> None:
        with self._lock:
            if self._db is not None:
                self._db.commit()
                self._db.close()
                self._db = None

    @property
    def db(self) -> sqlite3.Connection:
        if self._db is None:
            raise RuntimeError("store is not open")
        return self._db

    # -- writes --------------------------------------------------------
    def add_fixes(self, fixes: Iterable[Any]) -> int:
        """Insert fixes, skipping any (entity_id, ts) already stored. Returns rows added."""
        rows = [tuple(getattr(f, c) for c in FIX_COLUMNS) for f in fixes]
        if not rows:
            return 0
        placeholders = ",".join("?" * len(FIX_COLUMNS))
        with self._lock:
            before = self.db.total_changes
            self.db.executemany(
                f"INSERT OR IGNORE INTO fixes ({','.join(FIX_COLUMNS)}) VALUES ({placeholders})", rows
            )
            added = self.db.total_changes - before
            latest: dict[str, float] = {}
            for r in rows:
                latest[r[0]] = max(latest.get(r[0], 0.0), r[1])
            self.db.executemany(
                "UPDATE members SET last_ts = MAX(COALESCE(last_ts, 0), ?) WHERE entity_id = ?",
                [(ts, eid) for eid, ts in latest.items()],
            )
            self.db.commit()
            return added

    def upsert_members(self, members: Iterable[Any]) -> None:
        with self._lock:
            self.db.executemany(
                "INSERT INTO members (entity_id, name, picture) VALUES (?, ?, ?) "
                "ON CONFLICT(entity_id) DO UPDATE SET name=excluded.name, "
                "picture=COALESCE(excluded.picture, members.picture)",
                [(m.entity_id, m.name, m.picture) for m in members],
            )
            self.db.commit()

    def purge(self, older_than_ts: float) -> int:
        with self._lock:
            before = self.db.total_changes
            self.db.execute("DELETE FROM fixes WHERE ts < ?", (older_than_ts,))
            removed = self.db.total_changes - before
            self.db.commit()
            return removed

    def set_meta(self, key: str, value: str) -> None:
        with self._lock:
            self.db.execute(
                "INSERT INTO meta (key, value) VALUES (?, ?) "
                "ON CONFLICT(key) DO UPDATE SET value=excluded.value", (key, value)
            )
            self.db.commit()

    # -- reads ---------------------------------------------------------
    def get_meta(self, key: str) -> str | None:
        with self._lock:
            row = self.db.execute("SELECT value FROM meta WHERE key = ?", (key,)).fetchone()
            return row["value"] if row else None

    def members(self) -> list[dict[str, Any]]:
        with self._lock:
            return [dict(r) for r in self.db.execute(
                "SELECT m.entity_id, m.name, m.picture, m.last_ts, "
                "(SELECT COUNT(*) FROM fixes f WHERE f.entity_id = m.entity_id) AS fix_count "
                "FROM members m ORDER BY m.name COLLATE NOCASE"
            )]

    def fixes(
        self,
        entity_ids: list[str] | None,
        start: float,
        end: float,
        limit: int | None = None,
    ) -> list[dict[str, Any]]:
        sql = f"SELECT {','.join(FIX_COLUMNS)} FROM fixes WHERE ts >= ? AND ts < ?"
        args: list[Any] = [start, end]
        if entity_ids is not None:
            if not entity_ids:
                return []
            sql += f" AND entity_id IN ({','.join('?' * len(entity_ids))})"
            args += entity_ids
        sql += " ORDER BY entity_id, ts"
        if limit:
            sql += " LIMIT ?"
            args.append(limit)
        with self._lock:
            return [dict(r) for r in self.db.execute(sql, args)]

    def count(self) -> int:
        with self._lock:
            return self.db.execute("SELECT COUNT(*) FROM fixes").fetchone()[0]

    def bounds(self) -> tuple[float, float] | None:
        with self._lock:
            row = self.db.execute("SELECT MIN(ts), MAX(ts) FROM fixes").fetchone()
            return (row[0], row[1]) if row and row[0] is not None else None
