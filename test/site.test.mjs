// The hosted page (docs/index.html) opened from a sub-folder URL, the way GitHub Pages serves a project site.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { attachFiles, ORIGIN, ROOT, TMP } from './serve.mjs';
import { join } from 'node:path';

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 400, height: 820 }, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
const problems = [];
page.on('console', (m) => { if (m.type() === 'error' && !/fetching the script/.test(m.text())) problems.push(m.text()); });
page.on('pageerror', (e) => problems.push('pageerror: ' + e.message));
page.on('requestfailed', (r) => { if (!/fonts\.(googleapis|gstatic)\.com/.test(r.url())) problems.push('request failed: ' + r.url()); });
await attachFiles(page, ROOT);
await page.goto(ORIGIN + '/docs/index.html');
await page.waitForFunction(() => !!window.__rw);

let failures = 0;
const check = (ok, msg) => { if (!ok) failures++; console.log((ok ? 'PASS ' : 'FAIL ') + msg); };

check((await page.title()) === 'Roomwalk', 'page title is Roomwalk');
check(await page.evaluate(() => !!document.querySelector('link[rel=manifest]') && document.querySelector('meta[name=theme-color]').content === '#0a1522'), 'manifest link and theme colour are present');

// manifest and icons resolve relative to the page, with the right sizes
const mf = await page.evaluate(async () => {
  const href = document.querySelector('link[rel=manifest]').href;
  const m = await (await fetch(href)).json();
  const sizes = [];
  for (const ic of m.icons) {
    const url = new URL(ic.src, href).href;
    const img = new Image(); img.src = url; await img.decode();
    sizes.push([ic.sizes, img.naturalWidth + 'x' + img.naturalHeight, ic.purpose]);
  }
  return { name: m.name, display: m.display, start: new URL(m.start_url, href).href, sizes };
});
console.log('manifest:', JSON.stringify(mf));
check(mf.name === 'Roomwalk' && mf.display === 'standalone' && mf.start.endsWith('/docs/'), 'manifest names the app, opens standalone, starts in its own folder');
check(mf.sizes.every(([want, got]) => want === got) && mf.sizes.some(([, , p]) => p === 'maskable'), 'every icon exists at its declared size, including a maskable one');

// installability, as Chrome sees it
const cdp = await ctx.newCDPSession(page);
const inst = await cdp.send('Page.getInstallabilityErrors');
console.log('installability errors:', JSON.stringify(inst.installabilityErrors.map((e) => e.errorId)));
check(inst.installabilityErrors.filter((e) => !/not-from-secure-context|no-matching-service-worker/.test(e.errorId)).length === 0, 'Chrome reports nothing wrong with the manifest or icons');

// install button appears only when the browser offers installation, and hands over to the browser's prompt
check(await page.locator('#installBtn').isHidden(), 'no install button until the browser offers one');
await page.evaluate(() => {
  const e = new Event('beforeinstallprompt', { cancelable: true });
  e.prompt = () => { window.__prompted = true; return Promise.resolve(); };
  e.userChoice = Promise.resolve({ outcome: 'accepted' });
  window.dispatchEvent(e);
});
check(await page.locator('#installBtn').isVisible(), 'the install button appears when the browser offers installation');
await page.click('#installBtn');
await page.waitForTimeout(100);
check((await page.evaluate(() => window.__prompted === true)) && (await page.locator('#installBtn').isHidden()), 'tapping it opens the browser install prompt and the button goes away');

// the app itself works from this URL
await page.click('#sampleBtn');
await page.waitForFunction(() => window.__rw.view === 'walk' && window.__rw.walk, null, { timeout: 30000 });
await page.waitForTimeout(400);
check(await page.locator('#wkMotion').isVisible(), 'sample room opens and the motion button is there');

// saving works with a plain browser download when there is no Claude page around
await page.click('#wkMenu');
const [download] = await Promise.all([page.waitForEvent('download', { timeout: 90000 }), page.getByText('Save 3D files').click()]);
const path = await download.path();
const { statSync } = await import('node:fs');
check(download.suggestedFilename() === 'sample-room.zip' && statSync(path).size > 500000, `Save 3D files downloads ${download.suggestedFilename()} (${(statSync(path).size / 1e6).toFixed(2)} MB)`);
(await import('node:fs')).mkdirSync(TMP, { recursive: true });
await download.saveAs(join(TMP, 'site-export.zip'));
console.log('console problems:', problems.length ? '\n  ' + problems.join('\n  ') : 'none');
await browser.close();
if (failures) { console.error(failures + ' check(s) failed'); process.exit(1); }
console.log('site.test.mjs: all checks passed');
