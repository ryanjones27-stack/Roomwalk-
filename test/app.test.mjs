// End-to-end: the real bundled page in a phone-sized Chromium. Home, sample room, walking,
// dollhouse, import + marking corners + ceiling + build, saving, reload persistence, export.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { writeFileSync, mkdirSync } from 'node:fs';
import { attachFiles, ORIGIN, ROOT, TMP } from './serve.mjs';
import { join } from 'node:path';

const OUT = process.env.OUT_DIR || join(TMP, 'app');
mkdirSync(OUT, { recursive: true });
const DPR = parseFloat(process.env.DPR || '1');

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 400, height: 820 }, deviceScaleFactor: DPR, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
const problems = [];
page.on('console', (m) => { if (m.type() === 'error' || (m.type() === 'warning' && !/GPU stall|ReadPixels|GL Driver Message/.test(m.text()))) problems.push(m.type() + ': ' + m.text()); });
page.on('pageerror', (e) => problems.push('pageerror: ' + e.message));
await page.addInitScript(() => {
  window.claude = { use: async (n) => (n === 'downloads' ? { save: async (req) => { window.__saved = { filename: req.filename, blob: req.data }; return { status: 'saved' }; } } : null) };
});
await attachFiles(page, ROOT);

let failures = 0;
const check = (ok, msg) => { if (!ok) failures++; console.log((ok ? 'PASS ' : 'FAIL ') + msg); };
const frames = (n = 3) => page.evaluate((k) => new Promise((r) => { let i = 0; const f = () => (++i >= k ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const shot = async (name) => { await frames(4); await page.screenshot({ path: `${OUT}/${name}.png` }); };

await page.goto(ORIGIN + '/dist/test.html');
await page.waitForFunction(() => !!window.__rw);
await shot('01_home');
check(await page.locator('#home').isVisible(), 'home screen is visible');
check(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'home has no horizontal scroll');

// --- sample room ---
await page.click('#sampleBtn');
await page.waitForFunction(() => window.__rw.view === 'walk' && window.__rw.walk, null, { timeout: 30000 });
await page.waitForTimeout(600);
await shot('02_walk_sample');
const g = await page.evaluate(() => ({ ok: window.__rw.geom.ok, edges: window.__rw.geom.edges.map((e) => +e.length.toFixed(2)), h: +window.__rw.geom.height.toFixed(2), area: +window.__rw.geom.area.toFixed(1) }));
console.log('sample geometry:', JSON.stringify(g));
check(g.ok, 'sample room geometry is valid');

// keyboard walking + collision
const p0 = await page.evaluate(() => [window.__rw.walk.x, window.__rw.walk.z]);
await page.keyboard.down('w'); await page.waitForTimeout(700); await page.keyboard.up('w');
const p1 = await page.evaluate(() => [window.__rw.walk.x, window.__rw.walk.z]);
check(Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) > 0.3, `W key walks forward (${p0.map((v) => v.toFixed(2))} -> ${p1.map((v) => v.toFixed(2))})`);
await page.keyboard.down('w'); await page.waitForTimeout(4500); await page.keyboard.up('w');
const inside = await page.evaluate(() => {
  const w = window.__rw.walk, pts = w.geom.pts;
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, zi] = pts[i], [xj, zj] = pts[j]; if ((zi > w.z) !== (zj > w.z) && w.x < ((xj - xi) * (w.z - zi)) / (zj - zi) + xi) inside = !inside; }
  let minD = Infinity;
  for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; const abx = b[0] - a[0], abz = b[1] - a[1]; const t = Math.max(0, Math.min(1, ((w.x - a[0]) * abx + (w.z - a[1]) * abz) / (abx * abx + abz * abz))); minD = Math.min(minD, Math.hypot(w.x - (a[0] + abx * t), w.z - (a[1] + abz * t))); }
  return { inside, minD };
});
check(inside.inside && inside.minD > 0.25, `walking into a wall stops at it (inside=${inside.inside}, distance to wall ${inside.minD.toFixed(2)} m)`);

// stick drag with the pointer (left half = walk), then look drag (right half)
await page.evaluate(() => window.__rw.walk.reset());
const q0 = await page.evaluate(() => [window.__rw.walk.x, window.__rw.walk.z]);
await page.mouse.move(80, 600); await page.mouse.down(); await page.mouse.move(80, 560, { steps: 4 });
await page.waitForTimeout(500);
await shot('03_stick');
await page.mouse.up();
const q1 = await page.evaluate(() => [window.__rw.walk.x, window.__rw.walk.z]);
check(Math.hypot(q1[0] - q0[0], q1[1] - q0[1]) > 0.1, 'dragging on the left half walks');
const yaw0 = await page.evaluate(() => window.__rw.walk.yaw);
await page.mouse.move(300, 400); await page.mouse.down(); await page.mouse.move(220, 400, { steps: 6 }); await page.mouse.up();
const yaw1 = await page.evaluate(() => window.__rw.walk.yaw);
check(Math.abs(yaw1 - yaw0) > 0.2, `dragging on the right half looks around (yaw ${yaw0.toFixed(2)} -> ${yaw1.toFixed(2)})`);

// tap the floor to walk there
await page.evaluate(() => { window.__rw.walk.reset(); window.__rw.walk.pitch = -0.5; });
const t0 = await page.evaluate(() => [window.__rw.walk.x, window.__rw.walk.z]);
await page.mouse.click(300, 640);
await page.waitForTimeout(1400);
const t1 = await page.evaluate(() => [window.__rw.walk.x, window.__rw.walk.z]);
check(Math.hypot(t1[0] - t0[0], t1[1] - t0[1]) > 0.3, 'tapping the floor walks there');

// dollhouse
await page.evaluate(() => window.__rw.walk.reset());
await page.click('#wkDoll');
await page.waitForTimeout(500);
await shot('04_dollhouse');
await page.click('#wkWalk');
await page.waitForTimeout(300);

// menu sheet
await page.click('#wkMenu');
await page.waitForTimeout(250);
await shot('05_menu');
check(await page.locator('#sheet').isVisible(), 'room menu opens');
// export from the sample room
await page.getByText('Save 3D files').click();
await page.waitForFunction(() => !!window.__saved, null, { timeout: 90000 });
const saved = await page.evaluate(async () => { const b = window.__saved.blob; const buf = new Uint8Array(await b.arrayBuffer()); let s = ''; for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000)); return { filename: window.__saved.filename, size: b.size, b64: btoa(s) }; });
writeFileSync(`${OUT}/sample-export.zip`, Buffer.from(saved.b64, 'base64'));
check(saved.filename === 'sample-room.zip' && saved.size > 100000, `export saved ${saved.filename} (${(saved.size / 1e6).toFixed(2)} MB)`);

// --- import flow ---
await page.evaluate(() => { window.__saved = null; });
await page.click('#wkBack');
await page.waitForFunction(() => window.__rw.view === 'home');
await page.setInputFiles('#file', ROOT + '/test/data/room2_2k.jpg');
await page.waitForFunction(() => window.__rw.view === 'editor' && window.__rw.editor, null, { timeout: 30000 });
await page.waitForTimeout(500);
await shot('06_editor_empty');
const corners = [[0.0215, 0.6657], [0.1964, 0.6603], [0.5175, 0.6572], [0.6928, 0.6602]];
const toDir = ([u, v]) => { const lon = (u - 0.5) * 2 * Math.PI, lat = (0.5 - v) * Math.PI; return [Math.cos(lat) * Math.sin(lon), Math.sin(lat), -Math.cos(lat) * Math.cos(lon)]; };
for (const c of corners) {
  await page.evaluate((d) => window.__rw.editor.lookAt(d), toDir(c));
  await page.click('#edAdd');
}
await page.waitForTimeout(300);
await shot('07_editor_corners');
check((await page.evaluate(() => window.__rw.room.corners.length)) === 4, 'four corners placed via the Add corner button');
// above the horizon must be refused
await page.evaluate(() => window.__rw.editor.lookAt([0, 0.5, -0.87]));
check(await page.locator('#edAdd').isDisabled(), 'Add corner is disabled when aiming above the horizon');
// select a corner by tapping its dot, then move it by a hair
await page.evaluate((d) => window.__rw.editor.lookAt(d), toDir([0.4, 0.6]));
await page.evaluate((d) => window.__rw.editor.lookAt(d), toDir(corners[1]));
await page.waitForTimeout(200);
const xy = await page.evaluate(() => { const p = window.__rw.editor.project(window.__rw.room.corners[1]); return p; });
await page.mouse.click(xy[0], xy[1] + 58); // canvas starts below the 58px top bar
await page.waitForTimeout(200);
check((await page.evaluate(() => window.__rw.ed.selected)) === 1, 'tapping a numbered dot selects that corner');
await page.click('#edMove');
check((await page.evaluate(() => window.__rw.ed.selected)) === -1, 'Move here applies and deselects');
// ceiling
await page.click('button:has-text("Ceiling")');
await page.waitForTimeout(300);
check((await page.evaluate(() => window.__rw.ed.step)) === 'ceiling', 'moves on to the ceiling step');
await page.evaluate((d) => window.__rw.editor.lookAt(d), toDir([0.1964, 0.385]));
await page.click('#edSet');
await page.waitForTimeout(300);
await shot('08_editor_ceiling');
const ratio = await page.evaluate(() => window.__rw.room.ceilRatio);
check(ratio > 0.62 && ratio < 0.75, `ceiling set from the crosshair (ratio ${ratio.toFixed(3)})`);
await page.click('#edBuild');
await page.waitForFunction(() => window.__rw.view === 'walk', null, { timeout: 20000 });
await page.waitForTimeout(500);
await shot('09_walk_built');
check(true, 'room built and opened in the walk-through');

// --- persistence ---
await page.waitForTimeout(600);
await page.reload();
await page.waitForFunction(() => !!window.__rw);
await page.waitForSelector('.room-card', { timeout: 10000 });
await shot('10_home_with_room');
check((await page.locator('.room-card').count()) === 1, 'the built room appears under Your rooms after a reload');
await page.click('.room-card');
await page.waitForFunction(() => window.__rw.view === 'walk' && window.__rw.walk, null, { timeout: 20000 });
check(true, 'tapping the saved room reopens it in 3D');

// settings: scale by ceiling height
await page.click('#wkMenu');
await page.getByText('Room settings').click();
await page.fill('#setCeil', '2.40');
await page.fill('#setName', 'Bedroom');
await page.getByRole('button', { name: 'Save', exact: true }).click();
await page.waitForTimeout(500);
const h2 = await page.evaluate(() => [window.__rw.geom.height, window.__rw.room.name]);
check(Math.abs(h2[0] - 2.4) < 0.01 && h2[1] === 'Bedroom', `room settings rescale to a 2.40 m ceiling and rename (${h2[0].toFixed(2)} m, "${h2[1]}")`);

// settings: measured sides (as from a laser measure); either box can take the longer one
const before = await page.evaluate(() => window.__rw.geom.area);
await page.click('#wkMenu');
await page.getByText('Room settings').click();
await shot('11_settings_measured');
check(await page.locator('#setLong').count() === 1 && await page.locator('#setShort').count() === 1, 'Room settings has boxes for the longer and shorter sides');
await page.fill('#setLong', '3,1'); // a comma as the decimal point, and the smaller number in the "longer" box
await page.fill('#setShort', '4.2');
await page.getByRole('button', { name: 'Save', exact: true }).click();
await page.waitForFunction(() => window.__rw.view === 'walk' && window.__rw.geom.measured, null, { timeout: 20000 });
const ms = await page.evaluate(() => ({ m: window.__rw.geom.measured, saved: window.__rw.room.measure, h: window.__rw.geom.height, area: window.__rw.geom.area, u: window.__rw.stage ? null : null }));
check(Math.abs(ms.m.long - 4.2) < 1e-6 && Math.abs(ms.m.short - 3.1) < 1e-6 && Math.abs(ms.h - 2.4) < 0.01, `measured sides are applied, the bigger number as the longer side (${ms.m.long.toFixed(2)} x ${ms.m.short.toFixed(2)} m, ceiling still ${ms.h.toFixed(2)} m)`);
check(ms.area !== before, `the floor area follows the measurements (${before.toFixed(2)} -> ${ms.area.toFixed(2)} m²)`);
await shot('12_walk_measured');
await page.reload();
await page.waitForFunction(() => !!window.__rw);
await page.waitForSelector('.room-card', { timeout: 10000 });
await page.click('.room-card');
await page.waitForFunction(() => window.__rw.view === 'walk' && window.__rw.walk, null, { timeout: 20000 });
const kept = await page.evaluate(() => window.__rw.geom.measured);
check(kept && Math.abs(kept.long - 4.2) < 1e-6, 'the measurements are kept with the room after a reload');
await page.click('#wkMenu');
await page.getByText('Room settings').click();
await page.fill('#setLong', '');
await page.fill('#setShort', '');
await page.getByRole('button', { name: 'Save', exact: true }).click();
await page.waitForTimeout(800);
check(await page.evaluate(() => !window.__rw.geom.measured && !(window.__rw.room.measure || {}).long && Math.abs(window.__rw.geom.height - 2.4) < 0.01), 'emptying the side boxes goes back to the proportions from the photo, keeping the measured ceiling');

console.log('console problems:', problems.length ? '\n  ' + problems.join('\n  ') : 'none');
await browser.close();
if (failures) { console.error(failures + ' check(s) failed'); process.exit(1); }
console.log('app.test.mjs: all checks passed; screenshots in ' + OUT);
