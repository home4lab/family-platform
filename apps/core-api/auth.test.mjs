import test from 'node:test';
import assert from 'node:assert/strict';
import { createMeHandler } from './dist/auth.js';
const now = 1700000000000;
const session = {issuer:'https://identity.example.invalid',subject:'synthetic',sessionId:'session-1',expiresAt:new Date(now+1000).toISOString()};
const id = '12345678-1234-4234-8234-123456789abc';
const req = (token, method='GET') => new Request('https://example.invalid/api/v1/me?userId=attacker',{method,headers:token?{authorization:token}:{}});
const handler = (s=session, lookup=async()=>id) => createMeHandler({verify:async()=>s},{resolve:lookup},()=>now);
test('valid identity uses verified issuer and subject only',async()=>{
 const r=await handler(session,async(i,s)=>{assert.equal(i,session.issuer);assert.equal(s,session.subject);return id;})(req('Bearer synthetic'));
 assert.equal(r.status,200);assert.equal(r.headers.get('cache-control'),'no-store');assert.deepEqual((await r.json()).data,{userId:id,sessionId:session.sessionId,expiresAt:session.expiresAt});
});
test('missing or malformed credentials rejected',async()=>{for(const t of [undefined,'Basic x','Bearer a,b']) assert.equal((await handler()(req(t))).status,401);});
test('invalid or revoked verifier result rejected',async()=>assert.equal((await handler(null)(req('Bearer synthetic'))).status,401));
test('expired or malformed expiry rejected',async()=>{for(const expiresAt of [new Date(now).toISOString(),'invalid']) assert.equal((await handler({...session,expiresAt})(req('Bearer synthetic'))).status,401);});
test('unmapped or malformed identity rejected',async()=>{for(const value of [null,'invalid']) assert.equal((await handler(session,async()=>value)(req('Bearer synthetic'))).status,401);});
test('dependency failure fails closed without leaking details',async()=>{const r=await handler(session,async()=>{throw Error('private detail');})(req('Bearer synthetic'));assert.equal(r.status,500);assert.ok(!(await r.text()).includes('private detail'));});
test('unsafe method rejected',async()=>assert.equal((await handler()(req('Bearer synthetic','POST'))).status,405));
