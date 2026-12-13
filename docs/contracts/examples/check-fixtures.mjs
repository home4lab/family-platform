import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const f=JSON.parse(readFileSync(new URL('./v1-fixtures.json',import.meta.url),'utf8'));
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
test('fixture identifiers and membership invariants',()=>{
 assert.equal(f.version,'v1'); assert.equal(f.families.length,2);
 const ids=new Set(f.families.map(x=>x.id)); assert.equal(ids.size,2);
 for(const id of ids) assert.match(id,uuid);
 const keys=new Set(); for(const m of f.memberships){assert.ok(ids.has(m.familyId));assert.match(m.userId,uuid);assert.ok(['owner','admin','member'].includes(m.role));assert.ok(['active','revoked'].includes(m.status));const key=m.familyId+'/'+m.userId;assert.ok(!keys.has(key));keys.add(key);}
 for(const id of ids) assert.ok(f.memberships.some(m=>m.familyId===id&&m.role==='owner'&&m.status==='active'));
});
test('API envelope examples',()=>{assert.match(f.me.data.userId,uuid);assert.ok(f.me.data.sessionId);assert.equal(new Date(f.me.data.expiresAt).toISOString(),'2026-01-01T01:00:00.000Z');assert.equal(typeof f.error.error.code,'string');assert.ok(f.error.error.message);assert.ok(f.error.error.requestId);assert.ok(!('data' in f.error));});
// Test-only reference expectations; never import this oracle into a runtime adapter.
function expected(c){if(c.kind==='identity')return c.session==='valid'?200:401;if(c.kind==='entitlement')return c.premium&&!c.available?403:200;const m=f.memberships.find(m=>m.userId===c.userId&&m.familyId===c.familyId&&m.status==='active');if(!m)return 404;if(c.kind==='manage')return m.role==='member'?403:200;if(c.kind==='personal')return c.userId===c.resourceOwner?200:403;if(c.kind==='membership')return 200;throw Error('Unknown fixture kind');}
for(const c of f.cases)test(c.id+' synthetic expectation',()=>assert.equal(expected(c),c.expected));
test('case IDs unique',()=>assert.equal(new Set(f.cases.map(c=>c.id)).size,f.cases.length));
