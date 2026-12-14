import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { findPaintings, paintings, paintingRegions, readingUrl, regions } from './catalog.js';

test('all entries have distinct IDs, working local WebP assets and source credits', () => {
  assert.equal(new Set(paintings.map(({ id }) => id)).size, paintings.length);
  for (const item of paintings) {
    const { id, alt, credit } = item;
    assert.ok(paintingRegions(item).every((region) => Object.hasOwn(regions, region)), `${id} has an unknown region`);
    assert.ok(alt, `${id} needs an image description`);
    assert.equal(new URL(credit.source).protocol, 'https:');
    assert.equal(new URL(credit.licenseUrl).protocol, 'https:');
    assert.equal(new URL(readingUrl(item)).protocol, 'https:');
    assert.ok(credit.name && credit.license, `${id} needs attribution`);
    const bytes = readFileSync(new URL(`./assets/art/${id}.webp`, import.meta.url));
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
  }
});

test('the region filters cover every entry', () => {
  assert.deepEqual(findPaintings(), paintings);
  const grouped = Object.keys(regions).flatMap((region) => {
    const matches = findPaintings('', region);
    assert.ok(matches.length > 0);
    assert.ok(matches.every((painting) => paintingRegions(painting).includes(region)));
    return matches;
  });
  assert.equal(new Set(grouped).size, paintings.length);
  assert.ok(findPaintings('Pithora', 'west').some(({ id }) => id === 'pithora'));
  assert.ok(findPaintings('Pithora', 'central').some(({ id }) => id === 'pithora'));
});

test('search supports accents, aliases, techniques and combined region filters', () => {
  assert.equal(findPaintings('  GÓND  ')[0].id, 'gond');
  assert.deepEqual(findPaintings('mithila', 'east').map(({ id }) => id), ['mithila']);
  assert.ok(findPaintings('gold leaf').some(({ id }) => id === 'tanjore'));
  assert.deepEqual(findPaintings('gold leaf', 'east'), []);
  assert.deepEqual(findPaintings('zebra xylophone'), []);
  assert.deepEqual(findPaintings('!!!'), []);
});
