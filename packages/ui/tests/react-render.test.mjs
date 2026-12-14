import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Button, Input, Select, Textarea, Checkbox, Card, Badge, Alert, EmptyState } from '../dist/components.js';

test('button defaults to non-submit and supports explicit submit', () => {
  assert.match(renderToStaticMarkup(h(Button, null, 'Save')), /type="button"/);
  assert.match(renderToStaticMarkup(h(Button, {type:'submit', variant:'danger'}, 'Delete')), /type="submit"/);
});
test('field labels and validation link to native controls', () => {
  const html = renderToStaticMarkup(h(Input, {id:'name',label:'Nama',description:'Nama lengkap',error:'Wajib diisi', 'aria-describedby':'external'}));
  assert.match(html, /for="name"/);
  assert.match(html, /aria-describedby="external name-description name-error"/);
  assert.match(html, /aria-invalid="true"/);
  assert.match(html, /id="name-error"/);
});
test('native select, textarea and checkbox render', () => {
  assert.match(renderToStaticMarkup(h(Select,{label:'Role'},h('option',{value:'member'},'Member'))), /<select/);
  assert.match(renderToStaticMarkup(h(Textarea,{label:'Notes'})), /<textarea/);
  assert.match(renderToStaticMarkup(h(Checkbox,{label:'Notifications',defaultChecked:true})), /type="checkbox"/);
});
test('feedback and surfaces render localized content', () => {
  assert.match(renderToStaticMarkup(h(Card,null,h(Badge,{tone:'success'},'Aktif'))), /Aktif/);
  assert.match(renderToStaticMarkup(h(Alert,{tone:'danger'},'Gagal')), /role="alert"/);
  assert.match(renderToStaticMarkup(h(EmptyState,{heading:'Belum ada data',action:h(Button,null,'Tambah')})), /Belum ada data/);
});
