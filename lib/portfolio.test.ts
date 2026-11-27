import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BRANDS,
  BRAND_PREVIEW_LIMIT,
  getVisibleBrands,
  WORK_ITEMS,
  RESULT_CARDS,
  EXPERIENCES,
  filterWorkItems,
  getWorkCategoryCounts,
  splitFeaturedWorkItems,
  UI_COPY,
} from './portfolio-data';

test('BRANDS list has zero duplicate client names', () => {
  const names = BRANDS.map((b) => b.name.toLowerCase().trim());
  const unique = new Set(names);
  assert.equal(unique.size, names.length, 'Duplicate brand detected in BRANDS');
});

test('getVisibleBrands caps preview at 8 (2x4) when collapsed and returns all when expanded', () => {
  const collapsed = getVisibleBrands(BRANDS, false);
  assert.equal(collapsed.length, BRAND_PREVIEW_LIMIT);
  assert.equal(collapsed.length, 8);

  const expanded = getVisibleBrands(BRANDS, true);
  assert.equal(expanded.length, BRANDS.length);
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
  assert.ok(UI_COPY.en.brands.totalLabel.length > 0);
  assert.ok(UI_COPY.id.brands.totalLabel.length > 0);
  assert.equal(BRANDS.length, 27);
  assert.equal(RESULT_CARDS.length, 9);
  assert.equal(WORK_ITEMS.length, 21);
  assert.equal(EXPERIENCES.length, 8);
});

test('all 9 Canva portfolio case studies are included without duplicates', () => {
  const canvaClients = [
    'TWC Dental Clinic',
    'Alliance Dental Surgery',
    'Wellness Dental Studio',
    'Zee',
    'Grandairy',
    'Hydro Coco Active',
    'Sla-Si',
    'Komix Herbal',
    'Femmy Fyber',
  ];
  const workClients = new Set(WORK_ITEMS.map((item) => item.client));
  const brandClients = new Set(BRANDS.map((brand) => brand.name));

  for (const client of canvaClients) {
    assert.ok(workClients.has(client), `Missing Canva client in WORK_ITEMS: ${client}`);
    assert.ok(brandClients.has(client), `Missing Canva client in BRANDS: ${client}`);
  }
});

test('splitFeaturedWorkItems spotlights Grandairy and Komix Herbal with Canva screenshots and no duplicates', () => {
  const { featured, standard } = splitFeaturedWorkItems(WORK_ITEMS);
  assert.equal(featured.length, 2);
  assert.equal(featured.length + standard.length, WORK_ITEMS.length);

  const featuredClients = new Set(featured.map((item) => item.client));
  assert.ok(featuredClients.has('Grandairy'));
  assert.ok(featuredClients.has('Komix Herbal'));
  assert.ok(featured.every((item) => item.proofImage?.startsWith('/assets/portfolio/')));

  const cpasSplit = splitFeaturedWorkItems(filterWorkItems(WORK_ITEMS, 'cpas'));
  assert.equal(cpasSplit.featured.length, 1);
  assert.equal(cpasSplit.featured[0].client, 'Komix Herbal');

  const grandairyResult = RESULT_CARDS.find((c) => c.client === 'Grandairy');
  const komixResult = RESULT_CARDS.find((c) => c.client === 'Komix Herbal');
  assert.ok(grandairyResult?.proofImage);
  assert.ok(komixResult?.proofImage);
});
