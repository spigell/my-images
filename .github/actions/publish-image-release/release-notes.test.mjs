import assert from 'node:assert/strict';
import { test } from 'node:test';
import { hasNotes, newestSection, releaseBody } from './release-notes.mjs';

const FILE = '# agy-workbench\n\n## 1.6.4 (from 1.5.19)\n\n### Breaking or needs action\n- a\n\n### Links\n- b\n\n## 1.5.19\n\n- old\n';
const BODY = '### Breaking or needs action\n- a\n\n### Links\n- b';
const build = (over = {}) => releaseBody({ text: FILE, version: '1.6.4', rebuildNote: 'Rebuilt.', upstreamUrl: 'https://up', ...over });

test('takes only the newest section, with its subheadings', () => {
  assert.deepEqual(newestSection(FILE), { version: '1.6.4', body: BODY });
});

test('a leading v does not matter', () => {
  assert.equal(hasNotes('## v0.180.0\n\n- x\n', 'v0.180.0'), true);
  assert.equal(hasNotes('## 0.180.0\n\n- x\n', 'v0.180.0'), true);
});

test('publishes new notes once and a rebuild note after that', () => {
  assert.equal(build(), BODY);
  assert.equal(build({ previous: '## 1.5.19\n\n- old\n' }), BODY);
  assert.equal(build({ previous: FILE }), 'Rebuilt.');
});

test('the same text from before the headings counts as published', () => {
  assert.equal(build({ previous: `${BODY}\n` }), 'Rebuilt.');
});

test('a change of ours without a new upstream version gets its own notes', () => {
  assert.match(build({ text: FILE.replace('- a', '- a\n- socat removed'), previous: FILE }), /socat removed/);
});

test('a version without notes says so and never repeats older ones', () => {
  const missing = 'No changelog was written for 1.6.7. Upstream: https://up';
  assert.equal(build({ version: '1.6.7', previous: FILE }), missing);
  assert.equal(build({ version: '1.6.7', text: '' }), missing);
  assert.equal(build({ version: '1.6.7', text: '## 1.6.7\n\n## 1.6.4\n- a\n' }), missing);
});

test('without an upstream the missing notes are only named', () => {
  const missing = 'No changelog was written for 1.6.7.';
  assert.equal(build({ version: '1.6.7', upstreamUrl: undefined }), missing);
  assert.equal(build({ version: '1.6.7', upstreamUrl: '' }), missing);
  assert.equal(build({ upstreamUrl: '' }), BODY);
});
