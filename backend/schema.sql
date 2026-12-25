-- ============================================================
-- DictationSetu D1 schema.
-- Chalane ka tareeka (deployment ke samay):
--   wrangler d1 execute dictationsetu-db --remote --file=./schema.sql
-- Saare timestamps epoch milliseconds (INTEGER) me hain.
-- ============================================================

CREATE TABLE IF NOT EXISTS users (
  id          TEXT PRIMARY KEY,
  google_sub  TEXT NOT NULL UNIQUE,
  email       TEXT NOT NULL,
  name        TEXT NOT NULL DEFAULT '',
  picture     TEXT NOT NULL DEFAULT '',
  created_at  INTEGER NOT NULL,
  updated_at  INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS attempts (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id         TEXT NOT NULL REFERENCES users(id),
  type            TEXT NOT NULL CHECK (type IN ('dictation', 'typing')),
  dictation_id    TEXT,
  title           TEXT,
  language        TEXT,
  voice           TEXT,
  speed_wpm       REAL,
  accuracy        REAL,
  typing_wpm      REAL,
  omissions       INTEGER,
  additions       INTEGER,
  spelling        INTEGER,
  correct         INTEGER,
  original_words  INTEGER,
  duration_min    REAL,
  gross_wpm       REAL,
  net_wpm         REAL,
  correct_chars   INTEGER,
  incorrect_chars INTEGER,
  typed_chars     INTEGER,
  client_ts       INTEGER,
  created_at      INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_attempts_user_created
  ON attempts (user_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_attempts_user_type_created
  ON attempts (user_id, type, created_at DESC);

-- Ek user ki ek hi subscription row (extend hoti rehti hai)
CREATE TABLE IF NOT EXISTS subscriptions (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id     TEXT NOT NULL UNIQUE REFERENCES users(id),
  plan        TEXT NOT NULL CHECK (plan IN ('monthly', 'yearly')),
  status      TEXT NOT NULL DEFAULT 'active',
  started_at  INTEGER NOT NULL,
  expires_at  INTEGER NOT NULL,
  created_at  INTEGER NOT NULL,
  updated_at  INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_subscriptions_user
  ON subscriptions (user_id);

CREATE TABLE IF NOT EXISTS payments (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id             TEXT NOT NULL REFERENCES users(id),
  plan                TEXT NOT NULL CHECK (plan IN ('monthly', 'yearly')),
  amount_paise        INTEGER NOT NULL,
  currency            TEXT NOT NULL DEFAULT 'INR',
  razorpay_order_id   TEXT NOT NULL UNIQUE,
  razorpay_payment_id TEXT,
  status              TEXT NOT NULL DEFAULT 'created'
                      CHECK (status IN ('created', 'paid', 'failed')),
  created_at          INTEGER NOT NULL,
  updated_at          INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_payments_user
  ON payments (user_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_payments_order
  ON payments (razorpay_order_id);
