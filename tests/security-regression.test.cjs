'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '..', 'trainai.html'), 'utf8');

test('main application contains no common hard-coded credential patterns', () => {
  assert.doesNotMatch(html, /AIza[0-9A-Za-z_-]{30,}/);
  assert.doesNotMatch(html, /(?:sk_live_|ghp_|github_pat_)[A-Za-z0-9_]{12,}/);
});

test('no active page link uses a javascript URL', () => {
  assert.doesNotMatch(html, /(?:href|src)\s*=\s*["']\s*javascript:/i);
});
