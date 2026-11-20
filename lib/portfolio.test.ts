import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BRANDS,
  WORK_ITEMS,
  RESULT_CARDS,
  EXPERIENCES,
  filterWorkItems,
  getWorkCategoryCounts,
  UI_COPY,
} from './portfolio-data';

test('BRANDS list has zero duplicate client names', () => {
  const names = BRANDS.map((b) => b.name.toLowerCase().trim());
  const unique = new Set(names);
  assert.equal(unique.size, names.length, 'Duplicate brand detected in BRANDS');
});

test('WORK_ITEMS has zero duplicate client entries', () => {
  const clients = WORK_ITEMS.map((w) => w.client.toLowerCase().trim());
  const unique = new Set(clients);
  assert.equal(unique.size, clients.length, 'Duplicate client detected in WORK_ITEMS');
});

test('filterWorkItems filters accurately by category', () => {
  const all = filterWorkItems(WORK_ITEMS, 'all');
  assert.equal(all.length, WORK_ITEMS.length);

  const cpas = filterWorkItems(WORK_ITEMS, 'cpas');
  assert.ok(cpas.length > 0);
  assert.ok(cpas.every((item) => item.category === 'cpas'));

  const paid = filterWorkItems(WORK_ITEMS, 'paid-media');
  assert.ok(paid.length > 0);
  assert.ok(paid.every((item) => item.category === 'paid-media'));

  const seo = filterWorkItems(WORK_ITEMS, 'seo');
  assert.ok(seo.length > 0);
  assert.ok(seo.every((item) => item.category === 'seo'));
});

test('getWorkCategoryCounts sums to total WORK_ITEMS', () => {
  const counts = getWorkCategoryCounts(WORK_ITEMS);
  assert.equal(counts.all, WORK_ITEMS.length);
  assert.equal(counts.cpas + counts['paid-media'] + counts.seo, counts.all);
});

test('bilingual UI_COPY and data structures are complete for en and id', () => {
  assert.ok(UI_COPY.en.hero.titleHighlight.length > 0);
  assert.ok(UI_COPY.id.hero.titleHighlight.length > 0);
  assert.equal(RESULT_CARDS.length, 6);
  assert.equal(EXPERIENCES.length, 8);
});
