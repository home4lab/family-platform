import type { IdentityStore } from './auth';
export interface IdentityQuery {
  query(sql: string, values: readonly string[]): Promise<{ rows: readonly { user_id: string }[] }>;
}
export function createPostgresIdentityStore(db: IdentityQuery): IdentityStore {
  return {
    async resolve(issuer, subject) {
      if (!issuer || !subject || issuer.length > 2048 || subject.length > 512) return null;
      const result = await db.query(
        'SELECT user_id FROM core.identity_mappings WHERE issuer = $1 AND subject = $2 AND disabled_at IS NULL',
        [issuer, subject]
      );
      if (result.rows.length !== 1) return null;
      return result.rows[0].user_id;
    }
  };
}
