'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '..', 'trainai.html'), 'utf8');

test('MY AI provides an HTML5 document shell and semantic main area', () => {
  assert.match(html, /<!doctype html>/i);
  assert.match(html, /<html\b[^>]*lang=["']en["']/i);
  assert.match(html, /<meta\s+charset=["']utf-8["']/i);
  assert.match(html, /<meta\s+name=["']viewport["']/i);
  assert.match(html, /<title>\s*MY AI\s*[—-]\s*Cognitive Training Lab\s*<\/title>/i);
  assert.match(html, /<main\b/i);
});
