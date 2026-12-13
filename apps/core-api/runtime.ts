import { createMeHandler } from './auth';
import { createPostgresIdentityStore, type IdentityQuery } from './identity-store';
import { createSupabaseVerifier, type SupabaseVerification } from './supabase';
export function createCoreRuntime(provider: SupabaseVerification, db: IdentityQuery, issuer: string) {
  const me = createMeHandler(createSupabaseVerifier(provider, issuer), createPostgresIdentityStore(db));
  return async (request: Request): Promise<Response> => {
    if (new URL(request.url).pathname === '/api/v1/me') return me(request);
    return new Response(JSON.stringify({error:{code:'not_found',message:'Not found',requestId:crypto.randomUUID()}}),
      {status:404,headers:{'Content-Type':'application/json','Cache-Control':'no-store'}});
  };
}
