# Core identity migrations

0001 creates internal users and immutable issuer/subject identity mappings with forced RLS and no browser access. 0002 creates a dedicated NOLOGIN read-only group role, core_identity_reader, and a SELECT policy hiding disabled mappings. The role has no grant on core.users and cannot write identity mappings. It is intended only for trusted server identity resolution, not tenant authorization or browser access. It can read all active mappings, so never grant it to untrusted clients or unrelated services.

A database administrator must provision a separate environment-specific login with only the required role membership and no elevated privileges, outside source control. No login or credential is created here. No account provisioning, session revocation, connection pool or SDK integration is implemented by this migration.

## Synthetic database checks

In a disposable local Supabase-compatible PostgreSQL database with anon and authenticated roles, use a fixture administrator permitted to seed forced-RLS tables and switch roles:

```sh
psql -X -v ON_ERROR_STOP=1 -f db/core/migrations/0001_identity.sql
psql -X -v ON_ERROR_STOP=1 -f db/core/migrations/0002_identity_reader.sql
psql -X -v ON_ERROR_STOP=1 -f db/core/tests/identity_reader.sql
```

The checks run in a transaction and roll back synthetic records. Also validate migration on an existing 0001 schema, duplicate identity rejection, foreign keys, role inheritance and actual login permissions before release. Migration 0002 assumes its role name is unused; a collision fails rather than silently adopting an existing role. Role names are cluster-wide. Use isolated test databases/clusters and reviewed environment provisioning.

Rollback: revert application use first and revoke runtime membership. A reviewed forward migration may drop the policy and revoke grants, then drop the role after checking all dependencies. Preserve identity data; never drop populated tables automatically.
