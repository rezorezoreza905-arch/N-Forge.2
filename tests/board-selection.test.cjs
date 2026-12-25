const test = require('node:test');
const assert = require('node:assert/strict');
const {
  toggleSelection,
  connectSelected,
  canConnect,
} = require('../web/board-selection.js');

test('ordinary clicks add cards to selection', () => {
  let selected = [];
  selected = toggleSelection(selected, 'kai');
  selected = toggleSelection(selected, 'meina');
  assert.deepEqual(selected, ['kai', 'meina']);
  assert.equal(canConnect(selected), true);
});

test('clicking a selected card removes it', () => {
  assert.deepEqual(toggleSelection(['kai', 'meina'], 'kai'), ['meina']);
});

test('two cards create one pairwise edge', () => {
  const edges = connectSelected(['kai', 'meina'], []);
  assert.equal(edges.length, 1);
  assert.deepEqual([edges[0].source, edges[0].target], ['kai', 'meina']);
});

test('three cards create all three pairwise edges', () => {
  const edges = connectSelected(['kai', 'meina', 'lena'], []);
  assert.equal(edges.length, 3);
});

test('existing links are updated rather than duplicated', () => {
  const prior = [{ id: 'kai::meina', source: 'meina', target: 'kai', label: 'old' }];
  const edges = connectSelected(['kai', 'meina'], prior, 'new');
  assert.equal(edges.length, 1);
  assert.equal(edges[0].label, 'new');
});

test('one selected card cannot connect', () => {
  assert.equal(canConnect(['kai']), false);
  assert.deepEqual(connectSelected(['kai'], []), []);
});
