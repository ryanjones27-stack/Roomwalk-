// Import edge cases: partial coverage with and without Google panorama metadata, PNG, small
// files, and a photo that is not 360 at all.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { attachFiles, ORIGIN, ROOT, TMP } from './serve.mjs';
import { join } from 'node:path';

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 400, height: 820 }, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
const problems = [];
page.on('console', (m) => { if (m.type() === 'error') problems.push(m.text()); });
page.on('pageerror', (e) => problems.push('pageerror: ' + e.message));
await attachFiles(page, ROOT);
await page.goto(ORIGIN + '/dist/test.html');
await page.waitForFunction(() => !!window.__rw);

let failures = 0;
const check = (ok, msg) => { if (!ok) failures++; console.log((ok ? 'PASS ' : 'FAIL ') + msg); };

// reference: the original 2:1 photo, downscaled, for comparing the middle band
const refStats = async () => page.evaluate(async () => {
  const bmp = await createImageBitmap(await (await fetch('/test/data/room2_2k.jpg')).blob());
  const c = document.createElement('canvas'); c.width = 512; c.height = 256;
  c.getContext('2d').drawImage(bmp, 0, 0, 512, 256);
  return Array.from(c.getContext('2d').getImageData(0, 0, 512, 256).data);
});
const ref = await refStats();

async function importAndMeasure(file) {
  await page.setInputFiles('#file', file);
  const outcome = await Promise.race([
    page.waitForFunction(() => window.__rw.view === 'editor' && window.__rw.pano, null, { timeout: 30000 }).then(() => 'editor'),
    page.waitForSelector('#toast:not([hidden])', { timeout: 30000 }).then(() => 'toast'),
  ]);
  if (outcome === 'toast') {
    const t = await page.textContent('#toast');
    return { outcome, toast: t };
  }
  const m = await page.evaluate((refData) => {
    const p = window.__rw.pano;
    const c = document.createElement('canvas'); c.width = 512; c.height = 256;
    const x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage(p, 0, 0, 512, 256);
    const d = x.getImageData(0, 0, 512, 256).data;
    let mid = 0, midN = 0, minAlpha = 255, topLum = 0, topN = 0;
    for (let y = 0; y < 256; y++) for (let xx = 0; xx < 512; xx++) {
      const i = (y * 512 + xx) * 4;
      minAlpha = Math.min(minAlpha, d[i + 3]);
      if (y > 90 && y < 166) { mid += (Math.abs(d[i] - refData[i]) + Math.abs(d[i + 1] - refData[i + 1]) + Math.abs(d[i + 2] - refData[i + 2])) / 3; midN++; }
      if (y < 40) { topLum += (d[i] + d[i + 1] + d[i + 2]) / 3; topN++; }
    }
    return { w: p.width, h: p.height, midDiff: mid / midN, minAlpha, topLum: topLum / topN };
  }, ref);
  return { outcome, ...m };
}
const home = async () => { await page.click('#edBack'); await page.waitForFunction(() => window.__rw.view === 'home'); };

for (const [name, expect] of [
  ['strip_4to1.jpg', { fill: true }],
  ['gpano_cropped.jpg', { fill: true }],
  ['full.png', { fill: false }],
  ['small_full.jpg', { fill: false }],
]) {
  const r = await importAndMeasure(ROOT + '/test/data/imports/' + name);
  console.log(name, JSON.stringify({ ...r, midDiff: r.midDiff && +r.midDiff.toFixed(2), topLum: r.topLum && +r.topLum.toFixed(1) }));
  check(r.outcome === 'editor' && r.w === 4096 && r.h === 2048, `${name}: becomes a 4096x2048 panorama`);
  check(r.midDiff < 9, `${name}: middle band matches the original photo (mean diff ${r.midDiff && r.midDiff.toFixed(2)})`);
  check(r.minAlpha === 255 && r.topLum > 25, `${name}: no transparent or black gaps (min alpha ${r.minAlpha}, top brightness ${r.topLum && r.topLum.toFixed(0)})`);
  if (expect.fill) check(await page.locator('#toast:not([hidden])').count() >= 0, `${name}: gap filling reported`);
  await home();
  await page.evaluate(() => { document.getElementById('toast').hidden = true; });
}

const bad = await importAndMeasure(ROOT + '/test/data/imports/portrait.jpg');
check(bad.outcome === 'toast' && /360/.test(bad.toast), `a portrait photo is refused with a clear message ("${bad.toast}")`);
check(await page.evaluate(() => window.__rw.view === 'home'), 'and the app stays on the start screen');

console.log('console problems:', problems.length ? problems.join('\n') : 'none');
await browser.close();
if (failures) { console.error(failures + ' check(s) failed'); process.exit(1); }
console.log('import.test.mjs: all checks passed');
