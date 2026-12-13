import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const source = readFileSync(new URL('../react/components.tsx', import.meta.url), 'utf8');
const css = readFileSync(new URL('../components.css', import.meta.url), 'utf8');
test('candidate source declares nine named components', () => {
 for (const name of ['Button','Input','Select','Textarea','Checkbox','Card','Badge','Alert','EmptyState']) assert.match(source, new RegExp('export function '+name+'\\('));
});
test('candidate native control and semantic style declarations', () => {
 assert.ok(source.includes("type = 'button'"));
 assert.ok(source.includes('htmlFor={field.fieldId}'));
 assert.ok(source.includes('aria-describedby={field.describedBy}'));
 assert.ok(source.includes('type="checkbox"'));
 assert.ok(css.includes('.family-checkbox:focus-visible'));
 assert.ok(css.includes('min-block-size: 44px'));
});
