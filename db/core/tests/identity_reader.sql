-- Run with psql -X -v ON_ERROR_STOP=1 on a disposable migrated database.
-- Requires a fixture administrator able to insert into forced-RLS tables
-- and SET ROLE to each tested role. Never use a production database.
BEGIN;
INSERT INTO core.users(id) VALUES
 ('11111111-1111-4111-8111-111111111111'),
 ('22222222-2222-4222-8222-222222222222');
INSERT INTO core.identity_mappings(issuer,subject,user_id,disabled_at) VALUES
 ('https://auth.example.invalid','synthetic-active','11111111-1111-4111-8111-111111111111',NULL),
 ('https://auth.example.invalid','synthetic-disabled','22222222-2222-4222-8222-222222222222',now());
SET LOCAL ROLE core_identity_reader;
DO $$
BEGIN
 IF current_user <> 'core_identity_reader' THEN RAISE EXCEPTION 'wrong role'; END IF;
 IF (SELECT count(user_id) FROM core.identity_mappings WHERE issuer='https://auth.example.invalid' AND subject='synthetic-active' AND disabled_at IS NULL) <> 1 THEN
   RAISE EXCEPTION 'active identity not visible';
 END IF;
 IF EXISTS (SELECT user_id FROM core.identity_mappings WHERE issuer='https://auth.example.invalid' AND subject='synthetic-disabled') THEN
   RAISE EXCEPTION 'disabled identity visible';
 END IF;
 BEGIN
   PERFORM created_at FROM core.identity_mappings;
   RAISE EXCEPTION 'unexpected metadata access';
 EXCEPTION WHEN insufficient_privilege THEN NULL;
 END;
 BEGIN
   PERFORM id FROM core.users;
   RAISE EXCEPTION 'unexpected users access';
 EXCEPTION WHEN insufficient_privilege THEN NULL;
 END;
 BEGIN
   UPDATE core.identity_mappings SET disabled_at=now() WHERE subject='synthetic-active';
   RAISE EXCEPTION 'unexpected update privilege';
 EXCEPTION WHEN insufficient_privilege THEN NULL;
 END;
END $$;
RESET ROLE;
SET LOCAL ROLE authenticated;
DO $$
BEGIN
 IF current_user <> 'authenticated' THEN RAISE EXCEPTION 'wrong role'; END IF;
 BEGIN
   PERFORM user_id FROM core.identity_mappings;
   RAISE EXCEPTION 'browser identity access';
 EXCEPTION WHEN insufficient_privilege THEN NULL;
 END;
END $$;
RESET ROLE;
SET LOCAL ROLE anon;
DO $$
BEGIN
 IF current_user <> 'anon' THEN RAISE EXCEPTION 'wrong role'; END IF;
 BEGIN
   PERFORM user_id FROM core.identity_mappings;
   RAISE EXCEPTION 'anonymous identity access';
 EXCEPTION WHEN insufficient_privilege THEN NULL;
 END;
END $$;
RESET ROLE;
ROLLBACK;
