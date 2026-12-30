'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '..', 'trainai.html'), 'utf8');

test('document has a language, title, main landmark, and labelled training controls', () => {
  assert.match(html, /<html\b[^>]*lang=["']en["']/i);
  assert.match(html, /<title\b[^>]*>\s*MY AI/i);
  assert.match(html, /<main\b/i);
  assert.match(html, /<label\b/i);
  assert.match(html, /<button\b/i);
});
