// Checks on the files that make up the site, so a broken release is caught before it is pushed.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const TOTAL_PAGES = 953;
const path = (name) => new URL(`../${name}`, import.meta.url);
const read = (name) => readFileSync(path(name), 'utf8');

test('every file the site needs is in the folder', () => {
  const needed = [
    'index.html', 'style.css', 'app.js', 'logic.js', 'sw.js', 'manifest.json',
    'drugs_index.json', 'pages_text.json', 'neofax_doses.pdf',
    'lib/pdf.min.mjs', 'lib/pdf.worker.min.mjs', 'lib/LICENSE',
  ];
  const missing = needed.filter((name) => !existsSync(path(name)));
  assert.deepEqual(missing, []);
});

test('the page images are gone: pages are drawn from the PDF', () => {
  assert.ok(!existsSync(path('pages')), 'the pages/ folder must not ship any more');
});

test('one version number everywhere, so no file is served stale next to a new one', () => {
  const html = read('index.html');
  const sw = read('sw.js');
  const app = read('app.js');
  const found = {
    'index.html style.css': html.match(/style\.css\?v=([\d.]+)/)?.[1],
    'index.html app.js': html.match(/app\.js\?v=([\d.]+)/)?.[1],
    'index.html CURRENT_VERSION': html.match(/CURRENT_VERSION = '([\d.]+)'/)?.[1],
    'sw.js CACHE_NAME': sw.match(/CACHE_NAME = 'neofax-2024-v([\d.]+)'/)?.[1],
    'sw.js style.css': sw.match(/style\.css\?v=([\d.]+)/)?.[1],
    'sw.js app.js': sw.match(/app\.js\?v=([\d.]+)/)?.[1],
    'sw.js logic.js': sw.match(/logic\.js\?v=([\d.]+)/)?.[1],
    'app.js import of logic.js': app.match(/logic\.js\?v=([\d.]+)/)?.[1],
  };
  for (const [where, version] of Object.entries(found)) assert.ok(version, `no version found in ${where}`);
  assert.equal(new Set(Object.values(found)).size, 1, JSON.stringify(found, null, 2));
});

test('the service worker keeps the whole viewer for offline use', () => {
  const sw = read('sw.js');
  for (const asset of ['./neofax_doses.pdf', './lib/pdf.min.mjs', './lib/pdf.worker.min.mjs', './pages_text.json', './drugs_index.json']) {
    assert.ok(sw.includes(`'${asset}'`), `${asset} is not pre-cached`);
  }
  assert.match(sw, /\.pdf/, 'the PDF needs its own caching rule');
});

test('every id that app.js looks up exists in index.html', () => {
  const html = read('index.html');
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  const wanted = [...read('app.js').matchAll(/getElementById\('([^']+)'\)/g)].map((m) => m[1]);
  assert.ok(wanted.length > 20, 'expected app.js to look up the screen elements');
  assert.deepEqual(wanted.filter((id) => !ids.has(id)), []);
});

test('every page of the book has text to copy and share', () => {
  const texts = JSON.parse(read('pages_text.json'));
  const blank = [];
  for (let page = 0; page < TOTAL_PAGES; page++) {
    if (typeof texts[String(page)] !== 'string' || texts[String(page)].trim() === '') blank.push(page);
  }
  assert.deepEqual(blank, []);
});

test('nothing from the other apps or the removed dose calculator is left', () => {
  const leftovers = /harriet|hopkins|johns|pediatricdrugguide|calculator|calc-card|dose-calc/i;
  for (const name of ['index.html', 'app.js', 'style.css', 'sw.js', 'manifest.json', 'logic.js']) {
    const hit = read(name).match(leftovers);
    assert.equal(hit, null, `${name} still mentions "${hit?.[0]}"`);
  }
});

test('a sideways swipe is not also read as the browser "go back" gesture', () => {
  // In Chrome a rightward drag started a history step back and left a blank page; both guards are needed.
  assert.match(read('style.css'), /overscroll-behavior-x:\s*none/);
  assert.match(read('app.js'), /addEventListener\('touchmove'[\s\S]*?event\.preventDefault\(\)[\s\S]*?\{ passive: false \}/);
});
