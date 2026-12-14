import test from 'node:test';
import assert from 'node:assert/strict';
import { createSdkBridge } from './dist/sdk-bridge.js';
test('SDK bridge passes explicit token and session identifiers',async()=>{
 const bridge=createSdkBridge({
 getClaims:async(t)=>{assert.equal(t,'synthetic');return {data:{claims:{sub:'user'}},error:null};},
 getUser:async(t)=>{assert.equal(t,'synthetic');return {data:{user:{id:'user'}},error:null};}
 },async(u,s)=>{assert.equal(u,'user');assert.equal(s,'session');return true;});
 assert.deepEqual(await bridge.getVerifiedClaims('synthetic'),{sub:'user'});
 assert.equal(await bridge.getVerifiedUserId('synthetic'),'user');
 assert.equal(await bridge.isSessionActive('user','session'),true);
});
test('SDK error wins over returned data and revoked session denied',async()=>{
 const bridge=createSdkBridge({getClaims:async()=>({data:{claims:{sub:'user'}},error:{}}),getUser:async()=>({data:{user:{id:'user'}},error:{}})},async()=>false);
 assert.equal(await bridge.getVerifiedClaims('synthetic'),null);
 assert.equal(await bridge.getVerifiedUserId('synthetic'),null);
 assert.equal(await bridge.isSessionActive('user','session'),false);
});
test('unavailable session dependency propagates failure',async()=>{
 const bridge=createSdkBridge({getClaims:async()=>({data:null,error:null}),getUser:async()=>({data:null,error:null})},async()=>{throw Error('unavailable');});
 await assert.rejects(bridge.isSessionActive('user','session'));
});
