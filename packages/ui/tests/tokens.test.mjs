import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const css = readFileSync(new URL('../tokens.css',import.meta.url),'utf8');
const primitives = readFileSync(new URL('../primitives.css',import.meta.url),'utf8');
const luminance = h=>{let c=h.slice(1).match(/../g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return c[0]*.2126+c[1]*.7152+c[2]*.0722};
const ratio = (a,b)=>(Math.max(luminance(a),luminance(b))+.05)/(Math.min(luminance(a),luminance(b))+.05);
const themes = [{"surface":"#ffffff","surfaceRaised":"#f4f4f5","text":"#18181b","textMuted":"#52525b","border":"#71717a","danger":"#b91c1c","success":"#047857","focus":"#1d4ed8","accentForeground":"#ffffff"},{"surface":"#18181b","surfaceRaised":"#27272a","text":"#fafafa","textMuted":"#d4d4d8","border":"#a1a1aa","danger":"#fca5a5","success":"#6ee7b7","focus":"#93c5fd","accentForeground":"#18181b"}];
const palettes = {"hub":["#3f3f46","#d4d4d8"],"finance":["#047857","#6ee7b7"],"activity":["#1d4ed8","#93c5fd"],"education":["#6d28d9","#c4b5fd"]};
test('semantic token declarations and contrast',()=>{
 for (const [i,t] of themes.entries()) {
  for (const [key,value] of Object.entries(t)) assert.ok(css.includes('--family-color-'+key.replace(/[A-Z]/g,m=>'-'+m.toLowerCase())+': '+value));
  for (const [name,p] of Object.entries(palettes)) {
   assert.ok(css.includes('--family-'+name+'-'+(i?'dark':'light')+': '+p[i]));
   assert.ok(ratio(p[i],t.accentForeground)>=4.5);
   for(const bg of [t.surface,t.surfaceRaised]) assert.ok(ratio(p[i],bg)>=3);
  }
  for(const bg of [t.surface,t.surfaceRaised]) for(const k of ['text','textMuted','danger','success','border','focus']) assert.ok(ratio(t[k],bg)>=(['border','focus'].includes(k)?3:4.5));
 }
});
test('foundation declarations',()=>{
 for(const n of [4,8,12,16,24,32,48]) assert.ok(css.includes('--family-space-'+n+': '+n+'px'));
 assert.ok(css.includes('prefers-color-scheme: dark'));
 assert.ok(primitives.includes('min-block-size: 44px'));
 assert.ok(primitives.includes(':focus-visible'));
 assert.ok(primitives.includes('prefers-reduced-motion: reduce'));
});
