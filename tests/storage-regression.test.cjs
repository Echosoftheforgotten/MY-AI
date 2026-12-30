'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '..', 'trainai.html'), 'utf8');

test('IndexedDB and the emergency localStorage save path remain present', () => {
  assert.match(html, /indexedDB\.open\(\s*DB_NAME/);
  assert.match(html, /MY_AI_COGNITIVE_DATABASE/);
  assert.match(html, /localStorage\.setItem\(/);
  assert.match(html, /function\s+loadBrainFromStorage\s*\(/);
  assert.match(html, /function\s+saveBrainNow\s*\(/);
});

test('backup, restore, and destructive reset flows remain available', () => {
  for (const name of ['exportBrain', 'importBrain', 'factoryReset']) {
    assert.match(html, new RegExp(`function\\s+${name}\\s*\\(`), `Missing ${name}`);
  }
});
