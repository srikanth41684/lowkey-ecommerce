CREATE TABLE lowkey_demo_users (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  password_salt TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE lowkey_demo_sessions (
  token_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES lowkey_demo_users(id) ON DELETE CASCADE,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX lowkey_demo_sessions_user_id_idx
  ON lowkey_demo_sessions (user_id);

CREATE INDEX lowkey_demo_sessions_expires_at_idx
  ON lowkey_demo_sessions (expires_at);
