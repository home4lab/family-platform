// Test-only module. No network, credentials, cookies, or production exports.
import {ApiError,type Consumer,type Family,type Membership,type Principal} from '../consumer.ts';
const a='10000000-0000-4000-8000-000000000001',b='10000000-0000-4000-8000-000000000002',u='20000000-0000-4000-8000-000000000001',v='20000000-0000-4000-8000-000000000002';
const createdAt='2026-01-01T00:00:00Z';
export const ids={a,b,u,v};
export function mockConsumer(now:()=>number,mode:'valid'|'expired'|'revoked'='valid'):Consumer{
 if(process.env.NODE_ENV==='production')throw new Error('Test fixture disabled');
 const families:Family[]=[{id:a,name:'Synthetic A',createdAt},{id:b,name:'Synthetic B',createdAt}];
 const rows:Membership[]=[{familyId:a,userId:u,role:'owner',status:'active',createdAt},{familyId:a,userId:v,role:'member',status:'active',createdAt},{familyId:b,userId:u,role:'member',status:'active',createdAt}];
 const p:Principal={userId:u,sessionId:'synthetic-session',expiresAt:new Date(now()+(mode==='expired'?-1:60000)).toISOString()};
 const check=()=>{if(mode==='revoked'||Date.parse(p.expiresAt)<=now())throw new ApiError(401,'unauthenticated')};
 return {async me(){check();return {data:{...p}}},async families(){check();return {data:families.filter(f=>rows.some(m=>m.familyId===f.id&&m.userId===u&&m.status==='active')).map(f=>({...f}))}},async members(id){check();if(!rows.some(m=>m.familyId===id&&m.userId===u&&m.status==='active'))throw new ApiError(404,'not_found');return {data:rows.filter(m=>m.familyId===id).map(m=>({...m}))}}};
}
