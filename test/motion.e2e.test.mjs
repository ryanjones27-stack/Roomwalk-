// Look-around by moving the phone, driven with synthetic sensor events in the real page.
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
const near = (a, b, tol) => Math.abs(a - b) <= tol;
const orient = (alpha, beta, gamma) => page.evaluate(([a, b, g]) => window.dispatchEvent(new DeviceOrientationEvent('deviceorientation', { alpha: a, beta: b, gamma: g, absolute: false })), [alpha, beta, gamma]);
const state = () => page.evaluate(() => ({ on: window.__rw.walk.motionOn, yaw: window.__rw.walk.yaw, pitch: window.__rw.walk.pitch, x: window.__rw.walk.x, z: window.__rw.walk.z, pressed: document.getElementById('wkMotion').getAttribute('aria-pressed'), hidden: document.getElementById('wkMotion').hidden }));

await page.click('#sampleBtn');
await page.waitForFunction(() => window.__rw.view === 'walk' && window.__rw.walk);
check(!(await state()).hidden, 'the motion button is offered when the browser reports motion support');

// 1. no sensor data: a clear message, and nothing breaks
await page.click('#wkMotion');
await page.waitForFunction(() => !document.getElementById('toast').hidden, null, { timeout: 5000 });
let t = await page.textContent('#toast');
let s = await state();
check(/(not available|refused)/.test(t) && !s.on && s.pressed === 'false', `no sensor readings -> "${t}" and look-around stays off`);
await page.evaluate(() => { document.getElementById('toast').hidden = true; });

// 2. sensor data arrives: heading is kept, then follows the phone
await page.evaluate(() => { window.__rw.walk.yaw = 0.7; window.__rw.walk.pitch = -0.1; });
await page.evaluate(() => { document.getElementById('wkMotion').click(); const iv = setInterval(() => { window.dispatchEvent(new DeviceOrientationEvent('deviceorientation', { alpha: 40, beta: 90, gamma: 0 })); if (window.__rw.walk.motionOn) clearInterval(iv); }, 60); setTimeout(() => clearInterval(iv), 2500); });
await page.waitForFunction(() => window.__rw.walk.motionOn, null, { timeout: 5000 });
await page.waitForTimeout(250);
s = await state();
check(s.on && s.pressed === 'true', 'look-around switches on and the button shows it');
check(near(s.yaw, 0.7, 0.02), `it keeps facing the same way when switched on (yaw ${s.yaw.toFixed(3)}, was 0.700)`);
check(near(s.pitch, 0, 0.02), `and the phone held upright means level view (pitch ${s.pitch.toFixed(3)})`);

await orient(60, 90, 0); // phone turned 20 degrees to the left (counter-clockwise from above)
await page.waitForTimeout(350);
s = await state();
check(near(s.yaw, 0.7 - (20 * Math.PI) / 180, 0.02), `turning the phone 20 deg left turns the view 20 deg left (yaw ${s.yaw.toFixed(3)}, expected ${(0.7 - 0.3491).toFixed(3)})`);

await orient(60, 120, 0); // top of the phone tipped back 30 degrees
await page.waitForTimeout(350);
s = await state();
check(near(s.pitch, (30 * Math.PI) / 180, 0.02), `tipping the phone back 30 deg looks up 30 deg (pitch ${s.pitch.toFixed(3)}, expected 0.524)`);

await orient(60, 60, 0);
await page.waitForTimeout(350);
s = await state();
check(near(s.pitch, -(30 * Math.PI) / 180, 0.02), `tipping it forward 30 deg looks down 30 deg (pitch ${s.pitch.toFixed(3)})`);
await orient(60, 90, 0);
await page.waitForTimeout(350);

// 3. dragging adds a turn, and walking follows where you look
const yawBefore = (await state()).yaw;
await page.mouse.move(300, 400); await page.mouse.down(); await page.mouse.move(220, 400, { steps: 6 }); await page.mouse.up();
await page.waitForTimeout(300);
s = await state();
check(s.yaw - yawBefore > 0.2, `dragging left across the right half turns further right (yaw ${yawBefore.toFixed(2)} -> ${s.yaw.toFixed(2)})`);
await page.evaluate(() => { window.__rw.walk.x = 0; window.__rw.walk.z = 0; });
const y0 = (await state()).yaw;
await page.keyboard.down('w'); await page.waitForTimeout(500); await page.keyboard.up('w');
s = await state();
const dx = s.x, dz = s.z, d = Math.hypot(dx, dz);
check(d > 0.3 && near(Math.atan2(dx, -dz), y0, 0.08), `walking forward goes the way the view points (moved ${d.toFixed(2)} m toward ${Math.atan2(dx, -dz).toFixed(2)} rad, looking ${y0.toFixed(2)})`);

// 4. switching off keeps the view where it is
const before = await state();
await page.click('#wkMotion');
await page.waitForTimeout(250);
s = await state();
check(!s.on && s.pressed === 'false' && near(s.yaw, before.yaw, 0.03) && near(s.pitch, before.pitch, 0.03), 'switching off leaves the view where it was');

// 5. the dollhouse turns it off and hides the button
await page.evaluate(() => { document.getElementById('wkMotion').click(); const iv = setInterval(() => { window.dispatchEvent(new DeviceOrientationEvent('deviceorientation', { alpha: 10, beta: 90, gamma: 0 })); if (window.__rw.walk.motionOn) clearInterval(iv); }, 60); setTimeout(() => clearInterval(iv), 2500); });
await page.waitForFunction(() => window.__rw.walk.motionOn);
await page.click('#wkDoll');
await page.waitForTimeout(200);
s = await state();
check(!s.on && s.hidden && s.pressed === 'false', 'entering the dollhouse switches look-around off and hides the button');
await page.click('#wkWalk');
await page.waitForTimeout(200);
check(!(await state()).hidden, 'and it comes back in the walk view');

console.log('console problems:', problems.length ? problems.join('\n') : 'none');
await browser.close();
if (failures) { console.error(failures + ' check(s) failed'); process.exit(1); }
console.log('motion.e2e.test.mjs: all checks passed');
