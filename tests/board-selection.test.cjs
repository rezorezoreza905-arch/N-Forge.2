const test = require('node:test');
const assert = require('node:assert/strict');
const { toggle, connectAll } = require('../web/board-selection.js');

test('normal card clicks add cards to a multi-selection without modifier keys', () => {
  let selected = new Set();
  selected = toggle(selected, 'kai');
  selected = toggle(selected, 'meina');
  selected = toggle(selected, 'lena');
  assert.deepEqual([...selected], ['kai', 'meina', 'lena']);
});

test('clicking a selected card again removes only that card', () => {
  const selected = toggle(new Set(['kai', 'meina']), 'kai');
  assert.deepEqual([...selected], ['meina']);
});

test('two selected cards create one connection', () => {
  const result = connectAll([], ['kai', 'meina'], 'Allies');
  assert.equal(result.created, 1);
  assert.equal(result.updated, 0);
  assert.equal(result.pairCount, 1);
  assert.deepEqual(result.links, [{ from: 'kai', to: 'meina', label: 'Allies' }]);
});

test('three selected cards create a connection for every pair', () => {
  const result = connectAll([], ['kai', 'meina', 'lena'], 'Connected');
  assert.equal(result.created, 3);
  assert.equal(result.pairCount, 3);
  assert.deepEqual(result.links.map(x => [x.from, x.to]), [
    ['kai', 'meina'], ['kai', 'lena'], ['meina', 'lena']
  ]);
});

test('existing connections are updated without duplicate edges, including reversed pairs', () => {
  const existing = [{ from: 'meina', to: 'kai', label: 'Old label' }, { from: 'other-a', to: 'other-b', label: 'Keep this' }];
  const result = connectAll(existing, ['kai', 'meina'], 'New label');
  assert.equal(result.created, 0);
  assert.equal(result.updated, 1);
  assert.equal(result.links.length, 2);
  assert.equal(result.links[0].label, 'New label');
  assert.equal(result.links[1].label, 'Keep this');
});

test('repeated selected IDs are deduplicated and one-card selection is rejected', () => {
  assert.equal(connectAll([], ['kai', 'kai', 'meina'], 'Friends').created, 1);
  assert.throws(() => connectAll([], ['kai'], 'Friends'), RangeError);
});
