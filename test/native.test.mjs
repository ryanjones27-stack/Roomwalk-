// The page as the Android app sees it: window.RoomwalkNative exists (a fake here), nothing may be requested from the
// network, fonts come from the app, saving goes through the app, and the system Back button is handled by the page.
//   node test/native.test.mjs                      runs on docs/ (the site)
//   node test/native.test.mjs --apk <file.apk>     unpacks the APK and runs on the very files inside it, served at the
//                                                  address the app uses, https://appassets.androidplatform.net/assets/
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
import { attachFiles, ORIGIN, ROOT, TMP } from './serve.mjs';

const apkAt = process.argv.indexOf('--apk');
let base = ORIGIN, entry = '/docs/index.html', mounts;
if (apkAt >= 0) {
  const apk = process.argv[apkAt + 1];
  const dir = join(TMP, 'apk-assets');
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  execFileSync('unzip', ['-q', apk, 'assets/*', '-d', dir]);
  base = 'https://appassets.androidplatform.net';
  entry = '/assets/index.html';
  // the app serves only /assets/ from inside the APK; the test's own helper files are added under /test/
  mounts = [['/assets/', join(dir, 'assets')], ['/test/', join(ROOT, 'test')]];
  console.log('testing the files inside ' + apk);
}

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 400, height: 820 }, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
const problems = [], hosts = new Set();
page.on('console', (m) => { if (m.type() === 'error') problems.push(m.text()); });
page.on('pageerror', (e) => problems.push('pageerror: ' + e.message));
page.on('request', (r) => { try { hosts.add(new URL(r.url()).host || r.url().slice(0, 12)); } catch (e) { /* ignore */ } });
await page.addInitScript(() => {
  window.__saves = []; window.__awake = []; window.__saveResult = null;
  window.RoomwalkNative = {
    saveFile(name, mime, b64) { window.__saves.push({ name, mime, len: b64.length, head: b64.slice(0, 8) }); return window.__saveResult || 'ok:Download/Roomwalk/' + name; },
    keepScreenOn(on) { window.__awake.push(!!on); },
  };
  window.__camMode = 'rig';
  navigator.mediaDevices.getUserMedia = async () => {
    if (window.__camMode === 'deny') { const e = new Error('denied'); e.name = 'NotAllowedError'; throw e; }
    return window.__rig.makeStream();
  };
});
await attachFiles(page, ROOT, apkAt >= 0 ? { origin: base, mounts } : {});

let failures = 0;
const check = (ok, msg) => { if (!ok) failures++; console.log((ok ? 'PASS ' : 'FAIL ') + msg); };
const view = () => page.evaluate(() => window.__rw.view);
const back = () => page.evaluate(() => window.__rwHandleBack());

await page.goto(base + entry);
await page.waitForFunction(() => !!window.__rw);
await page.waitForTimeout(500);

// ---- nothing leaves the phone, and nothing is fetched from anywhere but the app itself ----
const loaded = await page.evaluate(async () => { await document.fonts.ready; return [...new Set([...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/"/g, '')))].sort(); });
check(JSON.stringify(loaded) === JSON.stringify(['IBM Plex Mono', 'Inter', 'Space Grotesk']), `fonts come from the app: ${loaded.join(', ')}`);
check(!(await page.content()).includes('fonts.googleapis.com'), 'the page does not mention Google Fonts');
const regs = await page.evaluate(() => navigator.serviceWorker.getRegistrations().then((r) => r.length));
check(regs === 0, 'no service worker is registered inside the app (the app is already offline)');
check(await page.locator('#installBtn').isHidden(), 'no "Install on this phone" button inside the app');
check(await page.locator('#captureBtn').isVisible(), 'the camera capture button is offered inside the app');

// ---- the Back button ----
check((await back()) === false && (await view()) === 'home', 'Back on the start screen is left to the system (the app closes)');
await page.click('#sampleBtn');
await page.waitForFunction(() => window.__rw.view === 'walk' && window.__rw.walk);
await page.click('#wkMenu');
check(await page.locator('#sheet').isVisible(), 'room menu open');
check((await back()) === true && await page.locator('#sheet').isHidden() && (await view()) === 'walk', 'Back closes the menu first');
check((await back()) === true && (await view()) === 'home', 'Back from the walk-through returns to the start screen');
await page.click('#captureBtn');
check((await view()) === 'capture' && (await back()) === true && (await view()) === 'home', 'Back from the capture screen returns to the start screen');

// ---- saving goes through the app ----
await page.click('#sampleBtn');
await page.waitForFunction(() => window.__rw.view === 'walk' && window.__rw.walk);
await page.click('#wkMenu');
await page.getByText('Save the panorama').click();
await page.waitForFunction(() => window.__saves.length === 1, null, { timeout: 30000 });
let sv = await page.evaluate(() => window.__saves[0]);
check(sv.name === 'sample-room-panorama.jpg' && sv.mime === 'image/jpeg' && sv.head.startsWith('/9j/') && sv.len > 100000, `panorama saved as ${sv.name} (${sv.mime}, ${Math.round(sv.len / 1000)} KB base64, JPEG header)`);
check(/Saved to Download\/Roomwalk\/sample-room-panorama\.jpg/.test(await page.textContent('#toast')), 'and the person is told where it went');
await page.click('#wkMenu');
await page.getByText('Save 3D files').click();
await page.waitForFunction(() => window.__saves.length === 2, null, { timeout: 90000 });
sv = await page.evaluate(() => window.__saves[1]);
check(sv.name === 'sample-room.zip' && sv.head.startsWith('UEsDB') && sv.len > 1000000, `3D files saved as ${sv.name} (${(sv.len / 1.37e6).toFixed(2)} MB, ZIP header)`);
await page.evaluate(() => { window.__saveResult = 'error:Not enough space'; });
await page.click('#wkMenu');
await page.getByText('Save the panorama').click();
await page.waitForFunction(() => window.__saves.length === 3, null, { timeout: 30000 });
check(/Not enough space/.test(await page.textContent('#toast')), 'a failed save shows the reason');
await page.evaluate(() => { window.__saveResult = null; });

// ---- the screen stays on while capturing ----
await page.click('#wkBack');
await page.waitForFunction(() => window.__rw.view === 'home');
await page.addScriptTag({ url: base + '/test/out/rig.js' });
await page.evaluate(async (u) => { await window.__rig.loadWorld(u); window.__rig.start(); window.__camMode = 'deny'; }, base + '/test/data/room2_2k.jpg');
await page.click('#captureBtn');
await page.click('#capStart');
await page.waitForFunction(() => /Camera access was refused/.test(document.getElementById('capMsg').textContent), null, { timeout: 8000 });
check(/Settings/.test(await page.textContent('#capMsg')) && !/browser/.test(await page.textContent('#capMsg')), 'a refused camera points to the phone Settings, not the browser');
await page.evaluate(() => { window.__camMode = 'rig'; });
await page.click('#capStart');
await page.waitForFunction(() => window.__rw.capture && window.__rw.capture.running, null, { timeout: 15000 });
check((await page.evaluate(() => window.__awake)).slice(-1)[0] === true, 'the app is told to keep the screen on while capturing');
await page.click('#capCancel');
await page.waitForFunction(() => window.__rw.view === 'home');
check((await page.evaluate(() => window.__awake)).slice(-1)[0] === false, 'and to stop when capture ends');

// the laser-measure reader loads its engine and model from the app's own files
{
  const r = await page.evaluate(async () => window.__rw.readMeter(await (await fetch('/test/data/meter/meter-7seg.png')).blob()));
  check(r && Math.abs(r.metres - 2.705) < 1e-9, `the laser-measure reader works from the app's own files (read ${r && r.text})`);
}
check(JSON.stringify([...hosts]) === JSON.stringify([new URL(base).host]), `the only host the page ever talked to is the app itself (${[...hosts].join(', ')})`);
console.log('console problems:', problems.length ? '\n  ' + problems.join('\n  ') : 'none');
await browser.close();
if (failures) { console.error(failures + ' check(s) failed'); process.exit(1); }
console.log('native.test.mjs: all checks passed');
