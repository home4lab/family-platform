import type { SupabaseVerification } from './supabase';
type Result<T> = { data: T | null; error: unknown };
export interface ServerAuthSdk {
  getClaims(token: string): Promise<Result<{ claims: Record<string, unknown> }>>;
  getUser(token: string): Promise<Result<{ user: { id: string } | null }>>;
}
export type ActiveSessionCheck = (subject: string, sessionId: string) => Promise<boolean>;
// Supply a stateless official SDK auth client, never a browser session client.
// The live check must use authoritative provider state, not cached JWT claims.
export function createSdkBridge(auth: ServerAuthSdk, check: ActiveSessionCheck): SupabaseVerification {
  return {
    async getVerifiedClaims(token) {
      const result = await auth.getClaims(token);
      return result.error || !result.data ? null : result.data.claims;
    },
    async getVerifiedUserId(token) {
      const result = await auth.getUser(token);
      return result.error || !result.data ? null : result.data.user?.id ?? null;
    },
    async isSessionActive(subject, sessionId) {
      return (await check(subject, sessionId)) === true;
    }
  };
}
