export type Principal = { userId: string; sessionId: string; expiresAt: string };
export type VerifiedSession = { issuer: string; subject: string; sessionId: string; expiresAt: string };
export interface SessionVerifier {
  // Must verify signature, issuer, audience, expiry, token purpose and live revocation.
  verify(token: string): Promise<VerifiedSession | null>;
}
export interface IdentityStore {
  // Resolve immutable issuer + subject, never email or client-supplied IDs.
  resolve(issuer: string, subject: string): Promise<string | null>;
}
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export function createMeHandler(verifier: SessionVerifier, identities: IdentityStore, now = Date.now) {
  return async (request: Request): Promise<Response> => {
    const requestId = crypto.randomUUID();
    const headers = { 'Cache-Control': 'no-store', 'Content-Type': 'application/json' };
    const error = (status: number, code: string, message: string) => new Response(JSON.stringify({error:{code,message,requestId}}), {status,headers});
    if (request.method !== 'GET') return error(405, 'method_not_allowed', 'Method not allowed');
    const match = /^Bearer ([^\s,]+)$/i.exec(request.headers.get('authorization') ?? '');
    if (!match || match[1].length > 8192) return error(401,'unauthenticated','Authentication required');
    try {
      const session = await verifier.verify(match[1]);
      if (!session || !session.issuer || !session.subject || !session.sessionId || !Number.isFinite(Date.parse(session.expiresAt)) || Date.parse(session.expiresAt) <= now()) return error(401,'unauthenticated','Authentication required');
      const userId = await identities.resolve(session.issuer, session.subject);
      if (!userId || !uuid.test(userId)) return error(401,'unauthenticated','Authentication required');
      if (Date.parse(session.expiresAt) <= now()) return error(401,'unauthenticated','Authentication required');
      const data: Principal = {userId,sessionId:session.sessionId,expiresAt:new Date(session.expiresAt).toISOString()};
      return new Response(JSON.stringify({data}), {status:200,headers});
    } catch {
      return error(500,'internal_error','Request could not be completed');
    }
  };
}
