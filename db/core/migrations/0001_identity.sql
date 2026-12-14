BEGIN;
CREATE SCHEMA IF NOT EXISTS core;
REVOKE ALL ON SCHEMA core FROM PUBLIC, anon, authenticated;
CREATE TABLE core.users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE core.identity_mappings (
  issuer text NOT NULL CHECK (length(issuer) BETWEEN 1 AND 2048),
  subject text NOT NULL CHECK (length(subject) BETWEEN 1 AND 512),
  user_id uuid NOT NULL REFERENCES core.users(id) ON DELETE RESTRICT,
  created_at timestamptz NOT NULL DEFAULT now(),
  disabled_at timestamptz,
  PRIMARY KEY (issuer, subject)
);
CREATE INDEX identity_mappings_user_idx ON core.identity_mappings(user_id);
ALTER TABLE core.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE core.users FORCE ROW LEVEL SECURITY;
ALTER TABLE core.identity_mappings ENABLE ROW LEVEL SECURITY;
ALTER TABLE core.identity_mappings FORCE ROW LEVEL SECURITY;
REVOKE ALL ON core.users, core.identity_mappings FROM PUBLIC, anon, authenticated;
-- No browser access or default runtime grants. A separately reviewed server role
-- and explicit policies are required before application integration.
COMMIT;
