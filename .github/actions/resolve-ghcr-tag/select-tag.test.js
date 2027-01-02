const assert = require('node:assert/strict');
const test = require('node:test');
const { selectTag } = require('./select-tag');

test('selects the highest numeric version regardless of registry order', () => {
  const tags = [
    '1.7.1-latest', '1.7.1-585cab', 'v0.7.0-latest',
    '3.252.0-latest', '1.0.1-latest', '2.1.332-r187', 'latest',
  ];
  assert.equal(selectTag(tags), '3.252.0-latest');
  assert.equal(selectTag(tags.reverse()), '3.252.0-latest');
});

test('orders revisions, latest, and commit tags within a version', () => {
  const tags = ['2.1.332-r9', '2.1.332-r187', '2.1.332-latest', '2.1.332-585cab'];
  assert.equal(selectTag(tags), '2.1.332-r187');
  assert.equal(selectTag(tags.slice(2)), '2.1.332-latest');
  assert.equal(selectTag(['v0.7.0-585cab', 'v0.7.0-latest']), 'v0.7.0-latest');
});

test('never selects an unversioned tag over a versioned tag', () => {
  assert.equal(selectTag(['latest', 'main', '1.0.1-585cab']), '1.0.1-585cab');
});

test('orders the build suffix of a prerelease version', () => {
  const tags = ['v0.39.0-spigell.0-r99', 'v0.39.0-spigell.0-r100', 'v0.39.0-spigell.0-latest', 'v0.39.0-spigell.0-f3dab3'];
  assert.equal(selectTag(tags), 'v0.39.0-spigell.0-r100');
  assert.equal(selectTag(tags.slice(2)), 'v0.39.0-spigell.0-latest');
});
