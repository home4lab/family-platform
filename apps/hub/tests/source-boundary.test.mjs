import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
import {join} from 'node:path';
async function walk(dir){const files=[];for(const e of await readdir(dir,{withFileTypes:true})){const p=join(dir,e.name);if(e.isDirectory())files.push(...await walk(p));else if(e.isFile())files.push(p)}return files}
test('app source does not reference synthetic harness or fixtures',async()=>{
 const files=await walk('app');assert.ok(files.includes(join('app','page.tsx')));
 for(const file of files){const source=await readFile(file,'utf8');assert.doesNotMatch(source,/mock-consumer|shell-harness|SyntheticShellHarness|synthetic-session|\.\.\/tests\//,file)}
 const entry=await readFile('app/page.tsx','utf8');assert.match(entry,/<Shell\s*\/>/);
});
