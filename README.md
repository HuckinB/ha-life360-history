# Life360 History

Home Assistant integration that keeps the position history of every member the
[Life360](https://github.com/pnbruckner/ha-life360) integration reports, so you can look back through it.
The recorder only keeps 10 days and bloats with attributes; this keeps its own small SQLite file instead.

## What it does

- Listens to every Life360 `device_tracker`, including new members as they appear.
- Stores one row per position report in `/config/life360_history/history.db` (included in HA backups).
- Imports what the recorder still holds the first time it starts (`life360_history.backfill` repeats this).
- Keeps 365 days by default; change it under the integration's options.

## Install

1. Marketplace (HACS) → Custom repositories → `HuckinB/ha-life360-history`, category Integration.
2. Download, restart Home Assistant.
3. Settings → Devices & services → Add integration → Life360 History.

Requires the Life360 integration to be set up first. Read-only: it never talks to Life360 itself.
