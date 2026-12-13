import type { SessionVerifier } from './auth';
export interface SupabaseVerification {
  getVerifiedClaims(token: string): Promise<Record<string, unknown> | null>;
  getVerifiedUserId(token: string): Promise<string | null>;
  isSessionActive(subject: string, sessionId: string): Promise<boolean>;
}
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
// Dependencies must use official provider verification and authoritative session state.
// No decode-only or offline fallback.
export function createSupabaseVerifier(provider: SupabaseVerification, issuer: string, now = Date.now): SessionVerifier {
  if (!issuer) throw new Error('Issuer required');
  return { async verify(token) {
    const c = await provider.getVerifiedClaims(token);
    if (!c || c.iss !== issuer || c.aud !== 'authenticated' || c.role !== 'authenticated' ||
        typeof c.sub !== 'string' || !uuid.test(c.sub) ||
        typeof c.session_id !== 'string' || !uuid.test(c.session_id) ||
        typeof c.exp !== 'number' || !Number.isSafeInteger(c.exp) || c.exp * 1000 <= now() ||
        c.exp > 253402300799 || c.is_anonymous !== false) return null;
    if (await provider.getVerifiedUserId(token) !== c.sub) return null;
    if (await provider.isSessionActive(c.sub, c.session_id) !== true) return null;
    if (c.exp * 1000 <= now()) return null;
    return {issuer, subject:c.sub, sessionId:c.session_id, expiresAt:new Date(c.exp * 1000).toISOString()};
  }};
}
