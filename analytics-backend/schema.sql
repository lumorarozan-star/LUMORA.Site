-- LUMORA Private Download Analytics Schema (Cloudflare D1 / SQLite)
-- Records only aggregate download requests — no IP addresses, no emails, no cookies.

CREATE TABLE IF NOT EXISTS download_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  version TEXT NOT NULL,
  build TEXT NOT NULL,
  platform TEXT NOT NULL CHECK (platform IN ('android', 'desktop', 'other')),
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_download_events_created_at
  ON download_events (created_at DESC);
