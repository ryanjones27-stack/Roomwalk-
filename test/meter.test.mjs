// The laser-measure reader: photos of different kinds of display (a normal LCD font, segment digits, lit screens with
// light digits on dark), each with an older, smaller reading beside the main one, are read on the page from the app's
// own files with nothing fetched from outside, and the number parser turns what is read into metres.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { attachFiles, ORIGIN, ROOT } from './serve.mjs';
import { toMetres, pickReading } from '../src/meter.js';
const { chromium } = createRequire(import.meta.url)('playwright');

// the parser
assert.equal(toMetres('2.613'), 2.613);
assert.equal(toMetres('2,613'), 2.613);
assert.equal(toMetres('2.613m'), 2.613);
assert.equal(toMetres('2613'), 2.613, 'four digits and no point: millimetres');
assert.equal(toMetres('12'), null, 'too short to be a reading');
assert.equal(toMetres('0.05'), null, 'too small to be a room');
assert.equal(toMetres('75.000'), null, 'too big to be a room');
assert.equal(toMetres('2.6.1'), null);
const pick = pickReading([
  { text: '1.905', confidence: 95, bbox: { y0: 0, y1: 40 } },
  { text: '2.613m', confidence: 80, bbox: { y0: 60, y1: 160 } },
  { text: '88', confidence: 99, bbox: { y0: 0, y1: 200 } },
]);
assert.equal(pick.metres, 2.613, 'the biggest plausible reading wins');
console.log('PASS numbers are read as metres (a comma or point, millimetres without one) and the biggest reading wins');

const browser = await chromium.launch();
const page = await (await browser.newContext({ viewport: { width: 400, height: 820 } })).newPage();
const outside = [];
page.on('request', (r) => { if (!r.url().startsWith(ORIGIN)) outside.push(r.url()); });
await attachFiles(page, ROOT);
await page.goto(ORIGIN + '/dist/test.html');
await page.waitForFunction(() => !!window.__rw);

const cases = [['meter-lcd.png', 2.613], ['meter-7seg.png', 2.705], ['meter-backlit.png', 1.874], ['meter-7seg-backlit.png', 3.24]];
let failures = 0;
for (const [file, want] of cases) {
  const b64 = readFileSync(new URL('data/meter/' + file, import.meta.url)).toString('base64');
  const t0 = Date.now();
  const r = await page.evaluate(async (b64) => {
    const blob = await (await fetch('data:image/png;base64,' + b64)).blob();
    return window.__rw.readMeter(blob);
  }, b64);
  const ok = r && Math.abs(r.metres - want) < 1e-6;
  if (!ok) failures++;
  console.log(`${ok ? 'PASS' : 'FAIL'} ${file}: read ${r ? r.text + ' (confidence ' + Math.round(r.confidence) + ')' : 'nothing'}, display shows ${want} m (${Date.now() - t0} ms)`);
}
assert.deepEqual(outside.filter((u) => !/^(data:|blob:|https:\/\/fonts\.(googleapis|gstatic)\.com)/.test(u)), [], 'nothing fetched from outside (the test page web fonts aside)');
console.log('PASS the reader runs from the app\'s own files, nothing is fetched from outside');
await browser.close();
assert.equal(failures, 0, failures + ' display photos misread');
console.log('meter.test.mjs: all passed');
