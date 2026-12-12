"""Constants for Life360 History."""

DOMAIN = "life360_history"

CONF_RETENTION_DAYS = "retention_days"
DEFAULT_RETENTION_DAYS = 365

DB_DIR = "life360_history"
DB_FILE = "history.db"

FLUSH_SECONDS = 15
BACKFILL_DAYS = 12
BACKFILL_STEP_DAYS = 2
META_BACKFILLED = "backfilled"

SERVICE_BACKFILL = "backfill"
