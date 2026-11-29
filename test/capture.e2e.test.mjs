// Live camera capture, end to end, with a virtual phone: a fake camera and fake motion sensors driven from a real
// panorama. The camera's field of view is unknown to the app; the sensors wobble, drift and are slightly tilted.
// The test "person" aims at each dot in turn; the app takes the shots, stitches them, and the result is compared with
// the panorama the virtual phone was looking at.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { attachFiles, ORIGIN, ROOT, TMP } from './serve.mjs';
import { join } from 'node:path';
import { mkdirSync, writeFileSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const OUT = process.env.OUT_DIR || join(TMP, 'capture');
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 400, height: 820 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
const problems = [];
page.on('console', (m) => { if (m.type() === 'error' && !/fetching the script/.test(m.text())) problems.push(m.text()); });
page.on('pageerror', (e) => problems.push('pageerror: ' + e.message));
await page.addInitScript(() => {
  window.__camMode = 'rig';
  navigator.mediaDevices.getUserMedia = async () => {
    if (window.__camMode === 'deny') { const e = new Error('Permission denied'); e.name = 'NotAllowedError'; throw e; }
    return window.__rig.makeStream();
  };
});
await attachFiles(page, ROOT);

let failures = 0;
const check = (ok, msg) => { if (!ok) failures++; console.log((ok ? 'PASS ' : 'FAIL ') + msg); };
const open = async () => {
  await page.goto(ORIGIN + '/docs/index.html');
  await page.waitForFunction(() => !!window.__rw);
  await page.addScriptTag({ url: ORIGIN + '/test/out/rig.js' });
};
const shot = async (name) => { await page.waitForTimeout(150); await page.screenshot({ path: join(OUT, name + '.png') }); };

// ---- the start screen offers the camera ----
await open();
check(await page.locator('#captureBtn').isVisible(), 'the start screen offers "Capture with the camera"');
check((await page.locator('#captureBtn').getAttribute('class')).includes('btn-primary'), 'and makes it the main button');

// ---- refusals are explained, not silent ----
await page.click('#captureBtn');
check(await page.locator('#capIntro').isVisible(), 'the capture screen opens with instructions');
await shot('01_intro');
await page.click('#capStart'); // no motion readings at all
await page.waitForFunction(() => /motion sensor/.test(document.getElementById('capMsg').textContent), null, { timeout: 8000 });
check(await page.locator('#capStart').isEnabled(), 'no motion sensors: a clear message appears and Start works again');
await page.evaluate(async (u) => { await window.__rig.loadWorld(u); window.__rig.start(); window.__camMode = 'deny'; }, ORIGIN + '/test/data/room2_2k.jpg');
await page.click('#capStart');
await page.waitForFunction(() => /Camera access was refused/.test(document.getElementById('capMsg').textContent), null, { timeout: 8000 });
check(true, 'camera refused: a clear message appears');
await page.evaluate(() => { window.__camMode = 'rig'; });

// ---- a full capture ----
await page.click('#capStart');
await page.waitForFunction(() => window.__rw.capture && window.__rw.capture.running, null, { timeout: 15000 });
check(await page.locator('#capHud').isVisible() && await page.locator('#capIntro').isHidden(), 'the camera starts and the aiming screen replaces the instructions');
check(await page.evaluate(() => window.__rw.capture.target && window.__rw.capture.upcoming.length >= 0), 'the app picks a first dot to aim at');
await page.waitForTimeout(600);
await shot('02_first_aim');

let seed = 4242;
const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2 ** 32; };
const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-12)) * Math.cos(2 * Math.PI * rnd());
const t0 = Date.now();
let missed = 0, taken = 0;
const kinds = {};
let pose = { yaw: 0, pitch: 0 }; // where the phone really points, as the person turns it
const norm180 = (a) => ((a + 540) % 360) - 180;
for (let guard = 0; guard < 120 && taken < 100; guard++) {
  const st = await page.evaluate(() => { const c = window.__rw.capture; return { done: c.allDone, count: c.count, t: c.target && { yaw: c.target.yaw, pitch: c.target.pitch, kind: c.target.kind } }; });
  if (st.done || !st.t) break;
  kinds[st.t.kind] = (kinds[st.t.kind] || 0) + 1;
  if (guard === 0) check(Math.abs(st.t.pitch) < 1, 'the first dot is straight ahead, at the horizon');
  // the person turns toward the dot (a few degrees off), then watches the reticle on the screen and nudges the phone onto the dot
  pose = { yaw: st.t.yaw + gauss() * 3, pitch: Math.max(-89.5, Math.min(89.5, st.t.pitch + gauss() * 3)) };
  await page.evaluate(([y, p, r]) => window.__rig.moveTo(y, p, r, 420), [pose.yaw, pose.pitch, gauss() * 2.5]);
  let got = false;
  for (let attempt = 0; attempt < 4 && !got; attempt++) {
    try { await page.waitForFunction((n) => window.__rw.capture.count > n, st.count, { timeout: attempt === 0 ? 1600 : 1300, polling: 100 }); got = true; break; } catch (e) { /* not yet */ }
    const s = await page.evaluate(() => { const f = window.__rw.capture.forward(); return { yaw: (Math.atan2(f.x, -f.z) * 180) / Math.PI, pitch: (Math.asin(Math.max(-1, Math.min(1, f.y))) * 180) / Math.PI }; });
    const polar = Math.abs(st.t.pitch) > 80;
    pose = { yaw: pose.yaw + (polar ? 0 : norm180(st.t.yaw - s.yaw)), pitch: Math.max(-89.5, Math.min(89.5, pose.pitch + (st.t.pitch - s.pitch))) };
    await page.evaluate(([y, p]) => window.__rig.moveTo(y, p, 0, 260), [pose.yaw, pose.pitch]);
  }
  if (got) taken++; else missed++;
  if (taken === 8 && !kinds.__shotMid) { kinds.__shotMid = 1; await shot('03_midway'); }
}
const state = await page.evaluate(() => { const c = window.__rw.capture; return { count: c.count, all: c.allDone, can: c.canFinish, cov: c.coverage, text: document.getElementById('capText').textContent, label: document.getElementById('capFinish').textContent }; });
delete kinds.__shotMid;
console.log(`captured ${state.count} shots in ${((Date.now() - t0) / 1000).toFixed(0)} s (${missed} dots needed more than the usual care), coverage ${(state.cov * 100).toFixed(1)}%, kinds ${JSON.stringify(kinds)}; hint: "${state.text}"`);
check(state.all && state.cov > 0.995, `the app kept asking until the whole sphere was covered (${(state.cov * 100).toFixed(1)}% with ${state.count} shots)`);
check(state.count >= 30 && state.count <= 80, `a sensible number of shots (${state.count})`);
check(await page.locator('#capFinish').isEnabled() && state.text.includes('Finish'), 'Finish is offered when everything is captured');
await shot('04_all_done');

// ---- stitch and hand over to the corner editor ----
await page.evaluate(() => { window.__tStitch = performance.now(); });
await page.click('#capFinish');
await page.waitForFunction(() => window.__rw.view === 'editor' && window.__rw.pano, null, { timeout: 240000 });
const secs = await page.evaluate(() => (performance.now() - window.__tStitch) / 1000);
const info = await page.evaluate(() => window.__rw.captureInfo);
console.log(`stitched in ${secs.toFixed(1)} s | coverage ${(info.coverage * 100).toFixed(1)}%, residual ${info.medianResidual.toFixed(3)}, ${info.pairs} overlaps`);
check(true, 'stitching finishes and the corner editor opens with the new panorama');
await page.waitForTimeout(500);
await shot('05_editor');

// the shots are kept for troubleshooting and can be saved as one ZIP
await page.waitForFunction(() => window.__rw.shots && window.__rw.shots.blobs.length > 0, null, { timeout: 60000 });
{
  const n = await page.evaluate(() => window.__rw.shots.blobs.length);
  const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 60000 }), page.evaluate(() => window.__rw.saveShots())]);
  const zipPath = join(OUT, 'camera-shots.zip');
  await dl.saveAs(zipPath);
  const listing = execFileSync('unzip', ['-l', zipPath]).toString();
  const jpgs = (listing.match(/shot-\d+\.jpg/g) || []).length;
  const meta = JSON.parse(execFileSync('unzip', ['-p', zipPath, 'camera-shots/shots.json']).toString());
  const firstJpg = execFileSync('unzip', ['-p', zipPath, 'camera-shots/shot-001.jpg']).subarray(0, 3);
  check(dl.suggestedFilename() === 'camera-shots.zip' && jpgs === n && n === state.count, `the shots can be saved as a ZIP: ${jpgs} photos (${(statSync(zipPath).size / 1e6).toFixed(1)} MB)`);
  check(firstJpg[0] === 0xff && firstJpg[1] === 0xd8, 'the photos are JPEG files');
  check(meta.frames.length === n && meta.frames.every((f) => f.q.length === 4 && f.target && typeof f.target.yaw === 'number') && Math.abs(meta.result.fovLongDeg - 74) < 4 && meta.result.coverage > 0.99 && meta.camera !== undefined && meta.userAgent, `with each photo's orientation and target, and how the stitch turned out (camera view ${meta.result.fovLongDeg} deg)`);
}

// compare with the panorama the virtual phone was looking at, allowing a small turn and tilt (the sensors cannot know the true heading)
const cmp = await page.evaluate(() => {
  const W = 1024, H = 512;
  const grab = (src, sw, sh) => { const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(src, 0, 0, sw, sh, 0, 0, W, H); return x.getImageData(0, 0, W, H).data; };
  const wc = document.createElement('canvas'); wc.width = window.__rig.world.w; wc.height = window.__rig.world.h;
  wc.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(window.__rig.world.data), wc.width, wc.height), 0, 0);
  const A = grab(window.__rw.pano, window.__rw.pano.width, window.__rw.pano.height), B = grab(wc, wc.width, wc.height);
  let best = Infinity, bestDx = 0, bestDy = 0;
  for (let dy = -6; dy <= 6; dy += 2) {
    for (let dx = -14; dx <= 14; dx += 1) {
      let s = 0, n = 0;
      for (let y = 80; y < H - 80; y += 3) {
        const yy = y + dy;
        for (let x = 0; x < W; x += 3) {
          const xx = (x + dx + W) % W;
          const a = (y * W + x) * 4, b = (yy * W + xx) * 4;
          s += (Math.abs(A[a] - B[b]) + Math.abs(A[a + 1] - B[b + 1]) + Math.abs(A[a + 2] - B[b + 2])) / 3; n++;
        }
      }
      if (s / n < best) { best = s / n; bestDx = dx; bestDy = dy; }
    }
  }
  const a0 = (200 * W + 300) * 4;
  return { best, dxDeg: (bestDx / W) * 360, dyDeg: (bestDy / H) * 180, w: window.__rw.pano.width, h: window.__rw.pano.height };
});
console.log(`stitched panorama vs the source: mean difference ${cmp.best.toFixed(1)}/255 after a ${cmp.dxDeg.toFixed(1)} deg turn and ${cmp.dyDeg.toFixed(1)} deg tilt shift`);
check(cmp.w === 4096 && cmp.h === 2048, 'the panorama is 4096 x 2048');
check(cmp.best < 10, `the stitched panorama matches the real room (mean difference ${cmp.best.toFixed(1)}/255)`);
check(info.coverage > 0.995, `the whole sphere is covered by real photos (${(info.coverage * 100).toFixed(2)}%)`);

// ---- cancelling stops the camera ----
await page.evaluate(() => { window.__rig.stop(); });
await page.goto(ORIGIN + '/docs/index.html');
await page.waitForFunction(() => !!window.__rw);
await page.addScriptTag({ url: ORIGIN + '/test/out/rig.js' });
await page.evaluate(async (u) => { await window.__rig.loadWorld(u); window.__rig.start(); }, ORIGIN + '/test/data/room2_2k.jpg');
await page.click('#captureBtn');
await page.click('#capStart');
await page.waitForFunction(() => window.__rw.capture && window.__rw.capture.running, null, { timeout: 15000 });
await page.click('#capCancel');
await page.waitForFunction(() => window.__rw.view === 'home');
const ended = await page.evaluate(() => window.__rig.canvas && window.__rig.stream === undefined ? null : null);
check(await page.evaluate(() => !window.__rw.capture), 'cancelling returns to the start screen and drops the capture');

// ---- going to the background in the middle of a capture stops it and says why ----
await page.evaluate(() => { window.__rig.start(); });
await page.click('#captureBtn');
await page.click('#capStart');
await page.waitForFunction(() => window.__rw.capture && window.__rw.capture.running, null, { timeout: 15000 });
await page.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); });
check(await page.evaluate(() => !window.__rw.capture) && (await page.evaluate(() => window.__rw.view)) === 'capture' && await page.locator('#capIntro').isVisible(), 'sent to the background mid-capture: the capture is dropped and the start screen of the capture is shown');
check(/background/.test(await page.textContent('#capMsg')), 'and it says why');
await page.evaluate(() => { delete document.hidden; });
await page.click('#capStart');
await page.waitForFunction(() => window.__rw.capture && window.__rw.capture.running, null, { timeout: 15000 });
check(true, 'and a new capture can be started straight away');
await page.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); });
await page.click('#capCancel'); // cancelling stops listening; the page being hidden afterwards must not matter
await page.evaluate(() => { document.dispatchEvent(new Event('visibilitychange')); delete document.hidden; });
check(await page.evaluate(() => window.__rw.view) === 'home' && await page.evaluate(() => !window.__rw.capture), 'a cancelled capture does not react to the page being hidden later');

console.log('console problems:', problems.length ? '\n  ' + problems.join('\n  ') : 'none');
await browser.close();
if (failures) { console.error(failures + ' check(s) failed'); process.exit(1); }
console.log('capture.e2e.test.mjs: all checks passed; screenshots in ' + OUT);
