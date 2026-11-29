// Renders the finished room from the capture spot and from other spots, and compares each
// with the analytic ground truth for the same camera. Differences mean a bug in the geometry,
// the shader's mapping, or the axis conventions.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { writeFileSync, mkdirSync } from 'node:fs';
import { attachFiles, ORIGIN, ROOT, TMP } from './serve.mjs';
import { join } from 'node:path';

const OUT = process.env.OUT_DIR || join(TMP, 'viewer');
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 400, height: 700 }, deviceScaleFactor: 1 });
const errors = [];
page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) errors.push(m.type() + ': ' + m.text()); });
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
await attachFiles(page, ROOT);
await page.goto(ORIGIN + '/test/harness.html');
await page.waitForFunction(() => window.RW_READY === true, null, { timeout: 20000 });

const setup = await page.evaluate(() => {
  const { Stage, WalkView, room, synth } = window.RW;
  const t0 = performance.now();
  const pano = synth.renderPano(2048, 1024, 1);
  const tPano = performance.now() - t0;
  const stage = new Stage(document.getElementById('gl'));
  stage.setPano(pano);
  const corners = synth.trueCorners();
  const g = room.buildGeometry({ corners, ceilRatio: 1.1 / 1.5, camH: 1.5 });
  const view = new WalkView(g, document.getElementById('layer'));
  stage.setView(view);
  stage.resize();
  window.T = { stage, view, g };
  const gl = stage.renderer.getContext();
  return { ok: g.ok, edges: g.edges.map((e) => +e.length.toFixed(4)), area: +g.area.toFixed(4), height: +g.height.toFixed(4), tPano: Math.round(tPano), w: stage.canvas.width, h: stage.canvas.height, glVersion: gl.getParameter(gl.VERSION), renderer: (gl.getExtension('WEBGL_debug_renderer_info') ? gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL) : 'n/a') };
});
console.log('setup:', JSON.stringify(setup));
if (!setup.ok) throw new Error('geometry failed');

const poses = [
  { name: 'a_origin_front', pos: [0, 0], yaw: 0, pitch: -0.2 },
  { name: 'b_origin_back_right', pos: [0, 0], yaw: 2.0, pitch: 0.3 },
  { name: 'c_origin_seam', pos: [0, 0], yaw: Math.PI, pitch: -0.1 },
  { name: 'd_moved_1', pos: [0.9, 0.6], yaw: 0.8, pitch: -0.1 },
  { name: 'e_moved_2', pos: [-1.5, -0.7], yaw: -1.9, pitch: 0.05 },
  { name: 'f_moved_floor', pos: [1.2, -0.9], yaw: 2.6, pitch: -0.6 },
];

let failed = 0;
for (const p of poses) {
  const res = await page.evaluate(({ pos, yaw, pitch }) => {
    const { stage, view } = window.T;
    view.x = pos[0]; view.z = pos[1]; view.yaw = yaw; view.pitch = pitch;
    view._applyWalkCamera();
    view.render(stage.renderer);
    const gl = stage.renderer.domElement;
    const w = gl.width, h = gl.height;
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(gl, 0, 0);
    const ours = ctx.getImageData(0, 0, w, h);
    const ref = window.RW.synth.renderView({ pos: [pos[0], 0, pos[1]], yaw, pitch, fovV: view.camera.fov, w, h, ss: 2 });
    let sum = 0, bad = 0;
    const n = w * h;
    for (let i = 0; i < n; i++) {
      let m = 0;
      for (let k = 0; k < 3; k++) { const d = Math.abs(ours.data[i * 4 + k] - ref.data[i * 4 + k]); sum += d; if (d > m) m = d; }
      if (m > 70) bad++;
    }
    const rc = document.createElement('canvas');
    rc.width = w; rc.height = h;
    rc.getContext('2d').putImageData(new ImageData(ref.data, w, h), 0, 0);
    return { mad: sum / (n * 3), badFrac: bad / n, ours: c.toDataURL('image/png'), ref: rc.toDataURL('image/png') };
  }, p);
  writeFileSync(`${OUT}/${p.name}_ours.png`, Buffer.from(res.ours.split(',')[1], 'base64'));
  writeFileSync(`${OUT}/${p.name}_ref.png`, Buffer.from(res.ref.split(',')[1], 'base64'));
  const ok = res.mad < 6 && res.badFrac < 0.04;
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'} ${p.name}: mean abs diff ${res.mad.toFixed(2)}/255, pixels off >70: ${(res.badFrac * 100).toFixed(2)}%`);
}

console.log('console problems:', errors.length ? errors.join('\n') : 'none');
await browser.close();
if (failed) { console.error(failed + ' pose(s) failed'); process.exit(1); }
console.log('viewer.test.mjs: all passed');
