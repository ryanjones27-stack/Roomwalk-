// Builds the full export package in the browser, round-trips the GLB through three's loader and
// compares it with the ground truth, then writes the ZIP so Python can validate each file format.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { writeFileSync, mkdirSync } from 'node:fs';
import { attachFiles, ORIGIN, ROOT, TMP } from './serve.mjs';
import { join } from 'node:path';

const OUT = process.env.OUT_DIR || join(TMP, 'export');
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 400, height: 700 }, deviceScaleFactor: 1 });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
await attachFiles(page, ROOT);
await page.goto(ORIGIN + '/test/harness.html');
await page.waitForFunction(() => window.RW_READY === true);

const res = await page.evaluate(async () => {
  const { Stage, room, synth, exporters, geom: G, THREE, GLTFLoader } = window.RW;
  const pano = synth.renderPano(2048, 1024, 1);
  const g = room.buildGeometry({ corners: synth.trueCorners(), ceilRatio: 1.1 / 1.5, camH: 1.5 });
  const steps = [];
  const t0 = performance.now();
  const zip = await exporters.exportPackage({ name: 'Test Room', geom: g, panoCanvas: pano, tilt: G.IDENTITY3, camH: 1.5, onProgress: (p, l) => steps.push(Math.round(p * 100) + ':' + l) });
  const tExport = Math.round(performance.now() - t0);
  const zipBuf = await zip.arrayBuffer();

  // Pull the GLB back out of our own ZIP (stored entries) and load it with three's loader.
  const u8 = new Uint8Array(zipBuf);
  const dv = new DataView(zipBuf);
  let off = 0, glb = null;
  const names = [];
  while (dv.getUint32(off, true) === 0x04034b50) {
    const size = dv.getUint32(off + 18, true), nlen = dv.getUint16(off + 26, true), elen = dv.getUint16(off + 28, true);
    const name = new TextDecoder().decode(u8.subarray(off + 30, off + 30 + nlen));
    names.push(name + ' (' + size + ')');
    if (name.endsWith('.glb')) glb = u8.slice(off + 30 + nlen + elen, off + 30 + nlen + elen + size).buffer;
    off += 30 + nlen + elen + size;
  }
  const gltf = await new Promise((ok, bad) => new GLTFLoader().parse(glb, '', ok, bad));

  const stage = new Stage(document.getElementById('gl'));
  stage.resize();
  const results = [];
  const poses = [{ yaw: 0, pitch: -0.2 }, { yaw: 2.0, pitch: 0.3 }, { yaw: -1.2, pitch: -0.45 }];
  for (const p of poses) {
    const cam = new THREE.PerspectiveCamera(80, 400 / 700, 0.05, 100);
    cam.rotation.order = 'YXZ';
    cam.position.set(0, 1.5, 0);
    cam.rotation.set(p.pitch, -p.yaw, 0);
    stage.renderer.setClearColor(0xff00ff, 1);
    stage.renderer.render(gltf.scene, cam);
    const glc = stage.renderer.domElement;
    const c = document.createElement('canvas'); c.width = glc.width; c.height = glc.height;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(glc, 0, 0);
    const ours = ctx.getImageData(0, 0, c.width, c.height);
    const ref = synth.renderView({ pos: [0, 0, 0], yaw: p.yaw, pitch: p.pitch, fovV: 80, w: c.width, h: c.height, ss: 2 });
    let sum = 0, bad = 0; const n = c.width * c.height;
    for (let i = 0; i < n; i++) { let m = 0; for (let k = 0; k < 3; k++) { const d = Math.abs(ours.data[i * 4 + k] - ref.data[i * 4 + k]); sum += d; m = Math.max(m, d); } if (m > 70) bad++; }
    results.push({ mad: +(sum / (n * 3)).toFixed(2), bad: +(bad / n * 100).toFixed(2) });
  }
  // base64 of the zip for Python validation
  let bin = ''; for (let i = 0; i < u8.length; i += 0x8000) bin += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
  return { names, tExport, steps: steps.length, results, zipB64: btoa(bin), glbBytes: glb.byteLength };
});

writeFileSync(OUT + '/test-room.zip', Buffer.from(res.zipB64, 'base64'));
console.log('export took', res.tExport, 'ms,', res.steps, 'progress events; glb', res.glbBytes, 'bytes');
console.log('entries:\n  ' + res.names.join('\n  '));
let failed = 0;
res.results.forEach((r, i) => { const ok = r.mad < 6 && r.bad < 4; if (!ok) failed++; console.log(`${ok ? 'PASS' : 'FAIL'} glb round-trip pose ${i}: mean abs diff ${r.mad}/255, off>70: ${r.bad}%`); });
console.log('browser errors:', errors.length ? errors.join('\n') : 'none');
await browser.close();
if (failed) process.exit(1);
console.log('export.test.mjs: browser part passed; zip at ' + OUT + '/test-room.zip');
