# Changelog

## 0.1.0

- Store every Life360 position report in a private SQLite file under `/config/life360_history/`.
- Fix time is Life360's `last_seen`; repeated reports are skipped.
- Backfill from the recorder on first start and with the `life360_history.backfill` action.
- Keep 365 days by default (option), purged nightly.
