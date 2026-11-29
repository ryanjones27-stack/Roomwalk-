// The stitcher against a world where the answer is known: photos of the analytic room taken with a
// camera of unknown field of view, with sensor readings that are noisy, tilted and drifting.
import assert from 'node:assert/strict';
import { stitchFrames, planTargets, quatToMat, expSO3, rotationAngleBetween } from '../src/stitch.js';
import { cameraRotation, renderFrame, castRay } from './synth.js';
import { ShotPlanner } from '../src/plan.js';
import { DEG, dirFromUV } from '../src/geom.js';

// small seeded random numbers so runs are repeatable
let seed = 12345;
const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2 ** 32; };
const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-12)) * Math.cos(2 * Math.PI * rnd());
const mul = (a, b) => { const o = new Float64Array(9); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) o[i * 3 + j] = a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j]; return o; };
const tr = (a) => Float64Array.of(a[0], a[3], a[6], a[1], a[4], a[7], a[2], a[5], a[8]);

// mean rotation of a set (polar decomposition by Newton iteration), to remove the unobservable global turn
function meanRotation(list) {
  const S = new Float64Array(9);
  for (const R of list) for (let i = 0; i < 9; i++) S[i] += R[i];
  let X = S;
  for (let it = 0; it < 40; it++) {
    const [a, b, c, d, e, f, g, h, k] = X;
    const det = a * (e * k - f * h) - b * (d * k - f * g) + c * (d * h - e * g);
    const inv = Float64Array.of((e * k - f * h) / det, (c * h - b * k) / det, (b * f - c * e) / det, (f * g - d * k) / det, (a * k - c * g) / det, (c * d - a * f) / det, (d * h - e * g) / det, (b * g - a * h) / det, (a * e - b * d) / det);
    const invT = tr(inv);
    for (let i = 0; i < 9; i++) X[i] = 0.5 * (X[i] + invT[i]);
  }
  return X;
}

// mean brightness difference (0-255) between a stitched panorama and what a camera at the turning axis would see,
// allowing for the one overall turn the sensors cannot define. With fitGain, also for the overall brightness and colour,
// which nothing can tell the stitcher (every photo may have been exposed differently).
function panoError(res, Em, fitGain = false) {
  const { width: w, height: h, rgba } = res;
  const EmT = tr(Em);
  const pairs = [];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const k = (y * w + x) * 4;
      if (rgba[k + 3] === 0) continue;
      const d = dirFromUV((x + 0.5) / w, (y + 0.5) / h);
      const dt = [EmT[0] * d[0] + EmT[1] * d[1] + EmT[2] * d[2], EmT[3] * d[0] + EmT[4] * d[1] + EmT[5] * d[2], EmT[6] * d[0] + EmT[7] * d[1] + EmT[8] * d[2]];
      const c = castRay([0, 0, 0], dt);
      pairs.push(rgba[k], rgba[k + 1], rgba[k + 2], c[0], c[1], c[2]);
    }
  }
  const g = [1, 1, 1];
  if (fitGain) {
    for (let ch = 0; ch < 3; ch++) { let a = 0, b = 0; for (let i = 0; i < pairs.length; i += 6) { a += pairs[i + ch]; b += pairs[i + 3 + ch]; } g[ch] = b / a; }
  }
  let sum = 0;
  for (let i = 0; i < pairs.length; i += 6) sum += (Math.abs(pairs[i] * g[0] - pairs[i + 3]) + Math.abs(pairs[i + 1] * g[1] - pairs[i + 4]) + Math.abs(pairs[i + 2] * g[2] - pairs[i + 5])) / 3;
  return sum / (pairs.length / 6);
}

function scenario({ name, trueFovDeg, parallaxM, W = 216, H = 384, aimErrDeg = 2.5, noiseDeg = 0.35, driftDegPerShot = 0.1, tiltBiasDeg = 0.4, maxRotRmsDeg, maxFovErrPct, maxPanoErr, compareToSensors = false }) {
  return async () => {
    seed = 12345;
    const fTrue = H / 2 / Math.tan((trueFovDeg * DEG) / 2);
    const targets = planTargets(); // the app's plan, which assumes 70 degrees; the real camera differs
    const frames = [], truth = [];
    targets.forEach((t, i) => {
      const yaw = (t.yaw + gauss() * aimErrDeg * 0.5) * DEG, pitch = Math.max(-89, Math.min(89, t.pitch + gauss() * aimErrDeg * 0.5)) * DEG, roll = gauss() * 2 * DEG;
      const Rt = cameraRotation(yaw, pitch, roll);
      const fwd = [-Rt[2], -Rt[5], -Rt[8]];
      const hx = Math.hypot(fwd[0], fwd[2]) || 1;
      const pos = [(fwd[0] / hx) * parallaxM, 0, (fwd[2] / hx) * parallaxM]; // lens ahead of the turning axis
      const data = renderFrame({ R: Rt, pos, f: fTrue, w: W, h: H });
      // what the phone's sensors would report: truth plus wobble, a slow yaw drift and a small constant tilt
      const wob = expSO3(gauss() * noiseDeg * DEG, gauss() * noiseDeg * DEG, gauss() * noiseDeg * DEG);
      const drift = expSO3(0, -(i * driftDegPerShot) * DEG, 0);
      const bias = expSO3(tiltBiasDeg * DEG, 0, tiltBiasDeg * 0.5 * DEG);
      const Rs = mul(drift, mul(bias, mul(wob, Rt)));
      frames.push({ w: W, h: H, data, R: Rs });
      truth.push(Rt);
    });
    const t0 = Date.now();
    const res = await stitchFrames(frames, { outW: 512, outH: 256, fovGuessDeg: 70, yieldFn: async () => {} });
    const secs = ((Date.now() - t0) / 1000).toFixed(1);

    // how far are the recovered rotations from the truth, ignoring one overall turn?
    const E = res.rotations.map((R, i) => mul(R, tr(truth[i])));
    const Em = meanRotation(E);
    const errs = E.map((e) => rotationAngleBetween(mul(tr(Em), e), Float64Array.of(1, 0, 0, 0, 1, 0, 0, 0, 1)) / DEG);
    const sensorErrs = frames.map((f, i) => rotationAngleBetween(f.R, truth[i]) / DEG);
    const rms = (a) => Math.sqrt(a.reduce((s, v) => s + v * v, 0) / a.length);
    const fovErrPct = (Math.abs(res.fovLongDeg - trueFovDeg) / trueFovDeg) * 100;
    console.log(`${name}: ${frames.length} photos, ${secs}s | sensor error RMS ${rms(sensorErrs).toFixed(2)} deg -> after alignment RMS ${rms(errs).toFixed(2)} deg (max ${Math.max(...errs).toFixed(2)}) | field of view ${res.fovLongDeg.toFixed(1)} vs true ${trueFovDeg} (${fovErrPct.toFixed(1)}%) | pairs ${res.quality.pairs}, residual ${res.quality.medianResidual.toFixed(3)}, coverage ${(res.quality.coverage * 100).toFixed(1)}%`);
    const panoErr = panoError(res, Em);
    let line = `   panorama differs from the ideal view by ${panoErr.toFixed(1)}/255`;
    if (compareToSensors) {
      // baseline: trust the sensors and the true field of view, no alignment at all
      const base = await stitchFrames(frames, { outW: 512, outH: 256, fixedFovDeg: trueFovDeg, align: false, yieldFn: async () => {} });
      const Eb = base.rotations.map((R, i) => mul(R, tr(truth[i])));
      const baseErr = panoError(base, meanRotation(Eb));
      line += ` (sensors only, even with the true field of view: ${baseErr.toFixed(1)})`;
      assert.ok(panoErr <= baseErr * 1.15, `${name}: alignment made the panorama worse than the raw sensors (${panoErr.toFixed(1)} vs ${baseErr.toFixed(1)})`);
    }
    console.log(line);
    if (maxPanoErr) assert.ok(panoErr < maxPanoErr, `${name}: panorama error ${panoErr.toFixed(1)} above ${maxPanoErr}`);
    if (maxRotRmsDeg) assert.ok(rms(errs) < maxRotRmsDeg, `${name}: rotation error RMS ${rms(errs).toFixed(2)} deg is above ${maxRotRmsDeg}`);
    assert.ok(fovErrPct < maxFovErrPct, `${name}: field of view off by ${fovErrPct.toFixed(1)}%`);
    assert.ok(res.quality.coverage > 0.9, `${name}: coverage ${res.quality.coverage}`);
    return { res, rms: rms(errs), sensorRms: rms(sensorErrs) };
  };
}

const t = planTargets();
console.log(`plan: ${t.length} shots (${t.filter((x) => x.row === 0).length} around the horizon)`);
assert.ok(t.length >= 25 && t.length <= 40, 'plan size');
const land = planTargets({ hfovDeg: 70, vfovDeg: 44 });
assert.ok(land.length >= 25 && land.length <= 45, 'landscape plan size ' + land.length);
for (const plan of [t, land]) {
  assert.ok(plan.some((x) => x.pitch === 90) && plan.some((x) => x.pitch === -90), 'plan includes straight up and down');
  const pitches = [...new Set(plan.map((x) => Math.round(x.pitch)))].sort((a, b) => a - b);
  for (let i = 1; i < pitches.length; i++) assert.ok(pitches[i] - pitches[i - 1] <= 54, 'rows are close enough to overlap: ' + pitches.join(','));
}

// 1. pure rotation, camera field of view differs from the guess
const a = await scenario({ name: 'rotation only, 76 deg camera', trueFovDeg: 76, parallaxM: 0, maxRotRmsDeg: 0.15, maxFovErrPct: 1, maxPanoErr: 4, compareToSensors: true })();
assert.ok(a.rms < a.sensorRms * 0.2, 'alignment should beat the raw sensors by a wide margin');
// 2. a different camera
await scenario({ name: 'rotation only, 64 deg camera', trueFovDeg: 64, parallaxM: 0, maxRotRmsDeg: 0.2, maxFovErrPct: 1.5, maxPanoErr: 5 })();
// an ultrawide lens, much wider than the plan assumes
await scenario({ name: 'rotation only, 105 deg ultrawide', trueFovDeg: 105, parallaxM: 0, maxRotRmsDeg: 0.3, maxFovErrPct: 2, maxPanoErr: 8 })();
// 3. realistic: the lens sits 12 cm ahead of the turning axis, so near things shift between shots
await scenario({ name: 'hand-held, 12 cm parallax', trueFovDeg: 72, parallaxM: 0.12, maxFovErrPct: 6, compareToSensors: true })();

// 4. rough hands: the planner asks for shots, they land up to 8 degrees from the dots, the compass error changes with the
// direction the phone points (up to about 7 degrees), and auto exposure and white balance wander from shot to shot
{
  seed = 777;
  const W = 216, H = 384, trueFov = 66;
  const fTrue = H / 2 / Math.tan((trueFov * DEG) / 2);
  const planner = new ShotPlanner({ frameW: W, frameH: H });
  const frames = [], truth = [];
  let aimYaw = 0, aimPitch = 0;
  const phase = rnd() * 2 * Math.PI;
  for (let i = 0; i < 90; i++) {
    const tg = planner.next(aimYaw, aimPitch);
    if (!tg) break;
    const a = rnd() * 2 * Math.PI, rr = 8 * Math.sqrt(0.25 + 0.75 * rnd());
    const yaw = tg.yaw + (Math.cos(a) * rr) / Math.max(0.35, Math.cos(Math.min(80, Math.abs(tg.pitch)) * DEG)), pitch = Math.max(-89.5, Math.min(89.5, tg.pitch + Math.sin(a) * rr));
    const Rt = cameraRotation(yaw * DEG, pitch * DEG, gauss() * 3 * DEG);
    const data = renderFrame({ R: Rt, f: fTrue, w: W, h: H });
    // what a phone camera does: exposure and white balance move, corners get darker
    const ev = Math.exp(gauss() * 0.3), gr = ev * (1 + gauss() * 0.06), gb = ev * (1 + gauss() * 0.06);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const k = (y * W + x) * 4, v = 1 - 0.25 * (((x - W / 2) / (W / 2)) ** 2 + ((y - H / 2) / (H / 2)) ** 2) / 2;
      data[k] = data[k] * v * gr; data[k + 1] = data[k + 1] * v * ev; data[k + 2] = data[k + 2] * v * gb;
    }
    const heading = 5 * Math.sin(yaw * DEG + phase) + 2 * Math.sin(2.3 * yaw * DEG + 2 * phase);
    const Rs = mul(expSO3(0.4 * DEG, (heading - i * 0.1) * DEG, 0.3 * DEG), mul(expSO3(gauss() * 0.5 * DEG, gauss() * 0.5 * DEG, gauss() * 0.5 * DEG), Rt));
    frames.push({ w: W, h: H, data, R: Rs });
    truth.push(Rt);
    planner.addShot(Rs, W, H);
    aimYaw = yaw; aimPitch = pitch;
  }
  const res = await stitchFrames(frames, { outW: 512, outH: 256, fovGuessDeg: 70, yieldFn: async () => {} });
  const E = res.rotations.map((R, i) => mul(R, tr(truth[i])));
  const Em = meanRotation(E);
  const errs = E.map((e) => rotationAngleBetween(mul(tr(Em), e), Float64Array.of(1, 0, 0, 0, 1, 0, 0, 0, 1)) / DEG);
  const sensorErrs = frames.map((f, i) => rotationAngleBetween(f.R, truth[i]) / DEG);
  const rms = (v) => Math.sqrt(v.reduce((q, w) => q + w * w, 0) / v.length);
  const panoErr = panoError(res, Em, true);
  console.log(`rough hands: ${frames.length} photos | sensor error RMS ${rms(sensorErrs).toFixed(2)} deg -> after alignment ${rms(errs).toFixed(2)} deg (max ${Math.max(...errs).toFixed(2)}) | field of view ${res.fovLongDeg.toFixed(1)} vs ${trueFov} | coverage ${(res.quality.coverage * 100).toFixed(2)}% | panorama differs by ${panoErr.toFixed(1)}/255 (${panoError(res, Em).toFixed(1)} before fitting the overall brightness)`);
  assert.ok(planner.coverage > 0.995, 'the planner covered the sphere');
  assert.ok(res.quality.coverage > 0.995, `no gaps in the panorama: ${res.quality.coverage}`);
  assert.ok(rms(errs) < 0.8, `rotation error RMS ${rms(errs).toFixed(2)} deg`);
  assert.ok(rms(errs) < rms(sensorErrs) * 0.35, 'alignment should clearly beat the raw sensors');
  assert.ok(Math.abs(res.fovLongDeg - trueFov) / trueFov < 0.03, `field of view ${res.fovLongDeg}`);
  assert.ok(panoErr < 14, `panorama error ${panoErr.toFixed(1)}`);
}
console.log('stitch.test.mjs: all passed');
