import test from 'node:test';
import assert from 'node:assert/strict';
import { createPostgresIdentityStore } from './dist/identity-store.js';
test('issuer and subject are bound parameters',async()=>{
 const subject = "synthetic' OR 1=1 --";
 const store=createPostgresIdentityStore({query:async(sql,values)=>{
 assert.ok(sql.includes('issuer = $1 AND subject = $2'));
 assert.ok(sql.includes('disabled_at IS NULL'));
 assert.ok(!sql.includes(subject));
 assert.deepEqual(values,['https://identity.example.invalid',subject]);
 return {rows:[{user_id:'synthetic-id'}]};
 }});
 assert.equal(await store.resolve('https://identity.example.invalid',subject),'synthetic-id');
});
test('unknown or ambiguous identities fail closed',async()=>{
 for(const rows of [[],[{user_id:'a'},{user_id:'b'}]]) {
 const store=createPostgresIdentityStore({query:async()=>({rows})});
 assert.equal(await store.resolve('issuer','subject'),null);
 }
});
test('invalid input never queries database',async()=>{
 const store=createPostgresIdentityStore({query:async()=>{throw Error('unexpected query');}});
 assert.equal(await store.resolve('','subject'),null);
 assert.equal(await store.resolve('issuer','x'.repeat(513)),null);
});
test('database errors propagate to fail-closed handler',async()=>{
 const store=createPostgresIdentityStore({query:async()=>{throw Error('unavailable');}});
 await assert.rejects(store.resolve('issuer','subject'));
});
