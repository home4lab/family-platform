import test from 'node:test';
import assert from 'node:assert/strict';
import {readdir,readFile,stat} from 'node:fs/promises';
import {join} from 'node:path';
const markers=['synthetic-session','Synthetic A','Synthetic B','Test fixture disabled','mock-consumer','10000000-0000-4000-8000-000000000001'];
async function walk(dir){const out=[];for(const e of await readdir(dir,{withFileTypes:true})){const p=join(dir,e.name);if(e.isDirectory())out.push(...await walk(p));else if(e.isFile())out.push(p)}return out}
test('production server and client artifacts exclude mock fixtures',async()=>{assert.ok((await stat('.next/BUILD_ID')).isFile());const files=[...await walk('.next/server'),...await walk('.next/static')];assert.ok(files.some(p=>p.endsWith('.js')));for(const p of files){const data=await readFile(p);for(const marker of markers)assert.equal(data.includes(Buffer.from(marker)),false,'fixture marker in '+p)}});
