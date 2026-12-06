import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import {
  createSpans,
  describePage,
  emptyShortcuts,
  isFavorite,
  opened,
  parseShortcuts,
  printedPage,
  serializeShortcuts,
  toggleFavorite,
} from '../logic.js';

// Deliberately not in page order: the list in the app is alphabetical.
const drugs = [
  { name: 'B', page_index: 14 },
  { name: 'C', page_index: 20 },
  { name: 'A', page_index: 10 },
];
const spans = createSpans(drugs, 30);

test('a drug covers its first page up to the next drug', () => {
  const a = spans.at(10);
  assert.equal(a.drug.name, 'A');
  assert.equal(a.firstIndex, 10);
  assert.equal(a.lastIndex, 13);
  assert.equal(a.pageCount, 4);
});

test('a continuation page belongs to the drug before it', () => {
  assert.equal(spans.at(13).drug.name, 'A');
  assert.equal(spans.at(14).drug.name, 'B');
  assert.equal(spans.at(19).drug.name, 'B');
});

test('the last drug runs to the end of the book', () => {
  const c = spans.at(25);
  assert.equal(c.drug.name, 'C');
  assert.equal(c.lastIndex, 29);
  assert.equal(c.pageCount, 10);
});

test('pages before the first drug belong to no drug', () => {
  const front = spans.at(3);
  assert.equal(front.drug, null);
  assert.equal(front.firstIndex, 0);
  assert.equal(front.lastIndex, 9);
});

test('position counts from one inside the drug', () => {
  assert.equal(spans.at(10).positionOf(10), 1);
  assert.equal(spans.at(12).positionOf(12), 3);
  assert.equal(spans.at(13).positionOf(13), 4);
});

test('page numbers outside the book are clamped', () => {
  assert.equal(spans.at(999).drug.name, 'C');
  assert.equal(spans.at(-5).drug, null);
});

test('the real book is covered without gaps or overlaps', () => {
  const real = JSON.parse(readFileSync(new URL('../drugs_index.json', import.meta.url), 'utf8'));
  const book = createSpans(real, 953);
  let covered = 0;
  let next = 0;
  while (next < 953) {
    const span = book.at(next);
    assert.equal(span.firstIndex, next, 'a span must start where the previous one ended');
    covered += span.pageCount;
    next = span.lastIndex + 1;
  }
  assert.equal(covered, 953);
  assert.equal(book.at(7).pageCount, 6); // Acetaminophen: PDF pages 8 to 13
  assert.equal(book.at(952).pageCount, 15); // Zidovudine: PDF pages 939 to 953
});

test('the printed page number is the one on the paper (PDF page 59 shows 52)', () => {
  assert.equal(printedPage(58), 52);
  assert.equal(printedPage(0), 1); // front matter shows as 1
  assert.equal(printedPage(7), 1);
});

test('describePage gives the title and counters shown on screen', () => {
  const d = describePage(spans.at(12), 12);
  assert.equal(d.title, 'A');
  assert.equal(d.pill, 'Page 3 of 4');
  assert.equal(d.subtitle, 'Book P. 6 · Page 3 of 4');
});

test('contents pages are titled Contents and have no page counter', () => {
  const d = describePage(spans.at(3), 3);
  assert.equal(d.title, 'Contents');
  assert.equal(d.pill, 'Contents');
  assert.equal(d.subtitle, 'Book P. 1');
});

test('shortcuts start empty', () => {
  assert.deepEqual(emptyShortcuts(), { favorites: [], recents: [] });
});

test('the last opened drug comes first and is never listed twice', () => {
  let s = emptyShortcuts();
  for (const name of ['A', 'B', 'C', 'A']) s = opened(s, name);
  assert.deepEqual(s.recents, ['A', 'C', 'B']);
});

test('only the most recent drugs are kept', () => {
  let s = emptyShortcuts();
  for (const name of ['A', 'B', 'C', 'D']) s = opened(s, name, 3);
  assert.deepEqual(s.recents, ['D', 'C', 'B']);
});

test('toggling adds then removes a favorite, newest first', () => {
  let s = toggleFavorite(toggleFavorite(emptyShortcuts(), 'A'), 'B');
  assert.deepEqual(s.favorites, ['B', 'A']);
  assert.ok(isFavorite(s, 'A'));
  s = toggleFavorite(s, 'A');
  assert.ok(!isFavorite(s, 'A'));
  assert.deepEqual(s.favorites, ['B']);
});

test('functions do not change the object they are given', () => {
  const before = emptyShortcuts();
  opened(before, 'A');
  toggleFavorite(before, 'A');
  assert.deepEqual(before, { favorites: [], recents: [] });
});

test('saved shortcuts come back exactly', () => {
  const s = opened(opened(toggleFavorite(toggleFavorite(emptyShortcuts(), 'A'), 'B'), 'C'), 'D');
  assert.deepEqual(parseShortcuts(serializeShortcuts(s)), s);
});

test('unreadable saved data gives empty shortcuts', () => {
  assert.deepEqual(parseShortcuts(null), emptyShortcuts());
  assert.deepEqual(parseShortcuts(''), emptyShortcuts());
  assert.deepEqual(parseShortcuts('{not json'), emptyShortcuts());
  assert.deepEqual(parseShortcuts('{"favorites":"x","recents":5}'), emptyShortcuts());
});
