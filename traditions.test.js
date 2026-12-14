import test from 'node:test';
import assert from 'node:assert/strict';
import { paintings } from './catalog.js';
import { indiaStates } from './india-map-data.js';
import { paintingsInState, traditionNotes } from './traditions.js';

test('the map covers all 36 states and union territories', () => {
  const ids = new Set(indiaStates.map(({ id }) => id));
  assert.equal(indiaStates.length, 36);
  assert.equal(ids.size, indiaStates.length);
  for (const { id, name, path, point, tiny } of indiaStates) {
    assert.match(id, /^[A-Z]{2}$/);
    assert.ok(name && /^M.*Z$/.test(path), id);
    for (const [x, y] of [point, ...tiny]) {
      assert.ok(x > 0 && x < 540 && y > 0 && y < 565, id);
    }
  }
  assert.equal(indiaStates.find(({ id }) => id === 'PY').tiny.length, 4, 'four separate Puducherry district targets');
  assert.ok(indiaStates.find(({ id }) => id === 'DD').tiny.length > 1, 'separate hit target for Diu');
});

test('each painting has an original process summary, map locations and credited direct videos', () => {
  assert.deepEqual(Object.keys(traditionNotes).sort(), paintings.map(({ id }) => id).sort());
  const states = new Set(indiaStates.map(({ id }) => id));
  const videoUrls = new Set();
  for (const [id, note] of Object.entries(traditionNotes)) {
    assert.ok(note.states.length && note.states.every((state) => states.has(state)), id);
    assert.ok(note.process.length > 80, id);
    assert.ok(note.videos.length > 0, id);
    for (const { url, title, source, type } of note.videos) {
      assert.match(url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
      assert.ok(title && source && type, id);
      assert.ok(!videoUrls.has(url), `duplicate video ${url}`);
      videoUrls.add(url);
    }
  }
});

test('map lookup includes cross-border traditions and returns empty for unrepresented places', () => {
  const ids = (state) => paintingsInState(state).map(({ id }) => id);
  assert.deepEqual(ids('MP'), ['gond', 'pithora']);
  assert.deepEqual(ids('GJ'), ['rogan', 'pithora']);
  assert.deepEqual(ids('DL'), ['mughal']);
  assert.deepEqual(ids('UP'), ['mughal']);
  assert.deepEqual(ids('LA'), ['thangka']);
  assert.deepEqual(ids('GA'), []);
});
