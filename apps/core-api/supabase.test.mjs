import test from 'node:test';
import assert from 'node:assert/strict';
import { createSupabaseVerifier } from './dist/supabase.js';
const sub='12345678-1234-4234-8234-123456789abc';
const sid='12345678-1234-4234-8234-123456789abd';
const issuer='https://identity.example.invalid/auth/v1';
const now=1700000000000;
const claims={iss:issuer,aud:'authenticated',role:'authenticated',sub,session_id:sid,exp:1700000060,is_anonymous:false};
const verifier=(overrides={},deps={})=>createSupabaseVerifier({getVerifiedClaims:async()=>({...claims,...overrides}),getVerifiedUserId:async()=>sub,isSessionActive:async()=>true,...deps},issuer,()=>now);
test('verified claims and live session accepted',async()=>assert.deepEqual(await verifier().verify('synthetic'),{issuer,subject:sub,sessionId:sid,expiresAt:new Date(claims.exp*1000).toISOString()}));
test('wrong issuer, audience, role, expiry, anonymous or missing session rejected',async()=>{
 for(const c of [{iss:'wrong'},{aud:'wrong'},{role:'service_role'},{exp:now/1000},{is_anonymous:true},{session_id:null}]) assert.equal(await verifier(c).verify('synthetic'),null);
});
test('identity substitution denied',async()=>assert.equal(await verifier({}, {getVerifiedUserId:async()=>sid}).verify('synthetic'),null));
test('revoked session denied',async()=>assert.equal(await verifier({}, {isSessionActive:async()=>false}).verify('synthetic'),null));
test('verification unavailable never grants access',async()=>assert.rejects(verifier({}, {isSessionActive:async()=>{throw Error('unavailable');}}).verify('synthetic')));
