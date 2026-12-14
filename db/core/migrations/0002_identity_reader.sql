-- Dedicated read-only group role for the trusted Core identity lookup.
-- Login provisioning and membership are deliberately outside migrations.
BEGIN;
CREATE ROLE core_identity_reader NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS;
GRANT USAGE ON SCHEMA core TO core_identity_reader;
GRANT SELECT (issuer, subject, user_id, disabled_at) ON core.identity_mappings TO core_identity_reader;
CREATE POLICY identity_reader_active ON core.identity_mappings
  FOR SELECT TO core_identity_reader
  USING (disabled_at IS NULL);
COMMIT;
