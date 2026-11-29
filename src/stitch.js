// Stitches photos taken while turning on the spot into one 360° panorama.
//
// Each photo comes with the phone's orientation (from its motion sensors). That orientation is good
// but not perfect: it drifts and wobbles by a degree or so, and the camera's field of view is not
// known. So the photos are lined up against each other by comparing overlapping pixels:
//   1. try a range of focal lengths and keep the one where overlaps agree best,
//   2. nudge every photo's rotation (and the shared focal length) to make overlaps agree, from coarse to fine,
//   3. even out brightness between photos,
//   4. paint everything onto an equirectangular canvas with soft blending.
// Everything here works on plain typed arrays, so it runs the same in Node tests and in the browser.

import { DEG, TAU } from './geom.js';

const EPS_FD = 0.0015; // rotation step for finite-difference derivatives, in radians
const LEVELS = [96, 192, 384]; // long side, in pixels, of the pictures used for alignment

/* ---------- small rotation helpers (row-major 3x3 in Float64Array) ---------- */

export function quatToMat(q) {
  const [x, y, z, w] = q;
  const xx = x * x, yy = y * y, zz = z * z, xy = x * y, xz = x * z, yz = y * z, wx = w * x, wy = w * y, wz = w * z;
  return Float64Array.of(
    1 - 2 * (yy + zz), 2 * (xy - wz), 2 * (xz + wy),
    2 * (xy + wz), 1 - 2 * (xx + zz), 2 * (yz - wx),
    2 * (xz - wy), 2 * (yz + wx), 1 - 2 * (xx + yy),
  );
}

/** exp of the rotation vector (wx, wy, wz) into out. */
export function expSO3(wx, wy, wz, out = new Float64Array(9)) {
  const t2 = wx * wx + wy * wy + wz * wz;
  let a, b;
  if (t2 < 1e-12) { a = 1 - t2 / 6; b = 0.5 - t2 / 24; } else { const t = Math.sqrt(t2); a = Math.sin(t) / t; b = (1 - Math.cos(t)) / t2; }
  out[0] = 1 + b * (-wz * wz - wy * wy); out[1] = -a * wz + b * wx * wy; out[2] = a * wy + b * wx * wz;
  out[3] = a * wz + b * wx * wy; out[4] = 1 + b * (-wz * wz - wx * wx); out[5] = -a * wx + b * wy * wz;
  out[6] = -a * wy + b * wx * wz; out[7] = a * wx + b * wy * wz; out[8] = 1 + b * (-wy * wy - wx * wx);
  return out;
}

function mulMat(a, b, out = new Float64Array(9)) {
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) out[i * 3 + j] = a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j];
  return out;
}

/** angle in radians of the rotation a * b^T */
export function rotationAngleBetween(a, b) {
  let tr = 0;
  for (let i = 0; i < 3; i++) for (let k = 0; k < 3; k++) tr += a[i * 3 + k] * b[i * 3 + k];
  return Math.acos(Math.max(-1, Math.min(1, (tr - 1) / 2)));
}

/* ---------- planning the shots (also used to draw the aiming dots) ---------- */

/**
 * Directions to point the phone at so the shots overlap and cover the whole sphere.
 * hfovDeg / vfovDeg: the field of view across the short and long sides of a portrait photo.
 * Returns [{ yaw, pitch }] in degrees, in a sensible order to visit them (rows around the horizon, then up, then down).
 */
export function planTargets({ hfovDeg = 44, vfovDeg = 70, overlap = 0.24 } = {}) {
  const rowStep = vfovDeg * 0.6;
  const K = Math.max(1, Math.round((75 - vfovDeg / 2) / rowStep)); // rows above and below the horizon
  const rowPitches = [0];
  for (let k = 1; k <= K; k++) rowPitches.push(k * rowStep);
  for (let k = K; k >= 1; k--) rowPitches.push(-k * rowStep);
  const out = [];
  rowPitches.forEach((p, ri) => {
    const step = (hfovDeg * (1 - overlap)) / Math.cos(Math.min(Math.abs(p), 75) * DEG);
    const n = Math.max(3, Math.ceil(360 / step));
    const list = [];
    for (let k = 0; k < n; k++) list.push({ yaw: (k * 360) / n, pitch: p, row: p === 0 ? 0 : p > 0 ? 1 : 2 });
    if (p < 0 && ri % 2 === 0) list.reverse(); // snake back and forth to keep each move short
    out.push(...list);
    if (p === K * rowStep) out.push({ yaw: 0, pitch: 90, row: 3 }); // straight up after the highest row
  });
  out.push({ yaw: 0, pitch: -90, row: 4 }); // straight down at the end
  return out;
}

/* ---------- images for alignment ---------- */

function grayAt(frame, w, h) {
  const { w: W, h: H, data } = frame;
  const sx = W / w, sy = H / h;
  const out = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    const y0 = Math.floor(y * sy), y1 = Math.max(y0 + 1, Math.min(H, Math.round((y + 1) * sy)));
    for (let x = 0; x < w; x++) {
      const x0 = Math.floor(x * sx), x1 = Math.max(x0 + 1, Math.min(W, Math.round((x + 1) * sx)));
      let s = 0, c = 0;
      for (let yy = y0; yy < y1; yy++) for (let xx = x0; xx < x1; xx++) { const i = (yy * W + xx) * 4; s += 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]; c++; }
      out[y * w + x] = s / c;
    }
  }
  return out;
}

function halve(src, w, h) {
  const w2 = w >> 1, h2 = h >> 1;
  const out = new Float32Array(w2 * h2);
  for (let y = 0; y < h2; y++) for (let x = 0; x < w2; x++) out[y * w2 + x] = (src[2 * y * w + 2 * x] + src[2 * y * w + 2 * x + 1] + src[(2 * y + 1) * w + 2 * x] + src[(2 * y + 1) * w + 2 * x + 1]) / 4;
  return out;
}

function boxBlur(src, w, h, r) {
  const tmp = new Float32Array(w * h), out = new Float32Array(w * h);
  const d = 2 * r + 1;
  for (let y = 0; y < h; y++) {
    let s = 0;
    for (let k = -r; k <= r; k++) s += src[y * w + Math.min(w - 1, Math.max(0, k))];
    for (let x = 0; x < w; x++) {
      tmp[y * w + x] = s / d;
      s += src[y * w + Math.min(w - 1, x + r + 1)] - src[y * w + Math.max(0, x - r)];
    }
  }
  for (let x = 0; x < w; x++) {
    let s = 0;
    for (let k = -r; k <= r; k++) s += tmp[Math.min(h - 1, Math.max(0, k)) * w + x];
    for (let y = 0; y < h; y++) {
      out[y * w + x] = s / d;
      s += tmp[Math.min(h - 1, y + r + 1) * w + x] - tmp[Math.max(0, y - r) * w + x];
    }
  }
  return out;
}

/** Local-contrast normalised copy: exposure changes and slow shading drop out, edges and texture stay. */
function normalise(G, w, h, sigma) {
  const r = Math.max(1, Math.round(sigma));
  const B = boxBlur(boxBlur(G, w, h, r), w, h, r);
  const D = new Float32Array(w * h), D2 = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) { D[i] = G[i] - B[i]; D2[i] = D[i] * D[i]; }
  const V = boxBlur(boxBlur(D2, w, h, r), w, h, r);
  const N = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) N[i] = D[i] / (Math.sqrt(Math.max(0, V[i])) + 6); // rounding can leave V a hair below zero
  return boxBlur(N, w, h, 1);
}

function buildLevels(frame) {
  const long = Math.max(frame.w, frame.h);
  const top = LEVELS[LEVELS.length - 1];
  const sc = top / long;
  const w2 = Math.max(8, Math.round(frame.w * sc)), h2 = Math.max(8, Math.round(frame.h * sc));
  let g = grayAt(frame, w2, h2), w = w2, h = h2;
  const out = [];
  for (let li = LEVELS.length - 1; li >= 0; li--) {
    out[li] = { w, h, G: g, N: normalise(g, w, h, 0.045 * Math.max(w, h)), long: Math.max(w, h) };
    if (li > 0) { g = halve(g, w, h); w >>= 1; h >>= 1; }
  }
  return out;
}

function bil(img, w, h, u, v) {
  const x = u - 0.5, y = v - 0.5;
  const x0 = Math.floor(x), y0 = Math.floor(y);
  const fx = x - x0, fy = y - y0;
  const xa = x0 < 0 ? 0 : x0 >= w ? w - 1 : x0, xb = x0 + 1 < 0 ? 0 : x0 + 1 >= w ? w - 1 : x0 + 1;
  const ya = y0 < 0 ? 0 : y0 >= h ? h - 1 : y0, yb = y0 + 1 < 0 ? 0 : y0 + 1 >= h ? h - 1 : y0 + 1;
  return (img[ya * w + xa] * (1 - fx) + img[ya * w + xb] * fx) * (1 - fy) + (img[yb * w + xa] * (1 - fx) + img[yb * w + xb] * fx) * fy;
}

/* ---------- overlap samples between two photos ---------- */

/**
 * Pixels of photo A that land inside photo B, given both rotations. Stored as offsets from A's centre so the
 * focal length can change without rebuilding them.
 */
function buildSamples(lvA, lvB, RA, RB, f, maxN) {
  const wA = lvA.w, hA = lvA.h, wB = lvB.w, hB = lvB.h;
  const M = new Float64Array(9);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) M[r * 3 + c] = RB[0 * 3 + r] * RA[0 * 3 + c] + RB[1 * 3 + r] * RA[1 * 3 + c] + RB[2 * 3 + r] * RA[2 * 3 + c];
  const st = Math.max(1, Math.round(Math.sqrt((wA * hA) / (maxN * 2.2))));
  const mx = wB * 0.04, my = hB * 0.04;
  const xs = [], ys = [], a = [], ga = [];
  for (let v = st / 2; v < hA; v += st) {
    for (let u = st / 2; u < wA; u += st) {
      const x = u - wA / 2, y = -(v - hA / 2);
      const cz = M[6] * x + M[7] * y - M[8] * f;
      if (cz > -1e-3 * f) continue;
      const cx = M[0] * x + M[1] * y - M[2] * f, cy = M[3] * x + M[4] * y - M[5] * f;
      const ub = wB / 2 + (f * cx) / -cz, vb = hB / 2 - (f * cy) / -cz;
      if (ub < mx || ub > wB - mx || vb < my || vb > hB - my) continue;
      xs.push(x); ys.push(y); a.push(bil(lvA.N, wA, hA, u, v)); ga.push(bil(lvA.G, wA, hA, u, v));
    }
  }
  let n = xs.length;
  if (n > maxN) {
    const k = n / maxN;
    const xs2 = [], ys2 = [], a2 = [], ga2 = [];
    for (let i = 0; i < maxN; i++) { const j = Math.floor(i * k); xs2.push(xs[j]); ys2.push(ys[j]); a2.push(a[j]); ga2.push(ga[j]); }
    return { n: maxN, xs: Float64Array.from(xs2), ys: Float64Array.from(ys2), a: Float64Array.from(a2), ga: Float64Array.from(ga2) };
  }
  return { n, xs: Float64Array.from(xs), ys: Float64Array.from(ys), a: Float64Array.from(a), ga: Float64Array.from(ga) };
}

/** Residuals a_k - N_B(project(sample k)). valid[k] = 0 when the sample leaves photo B. */
function residuals(S, RA, RB, f, lvB, r, valid) {
  const wB = lvB.w, hB = lvB.h, NB = lvB.N;
  const M = new Float64Array(9);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) M[i * 3 + j] = RB[i] * RA[j] + RB[3 + i] * RA[3 + j] + RB[6 + i] * RA[6 + j];
  const mx = wB * 0.02, my = hB * 0.02;
  for (let k = 0; k < S.n; k++) {
    const x = S.xs[k], y = S.ys[k];
    const cz = M[6] * x + M[7] * y - M[8] * f;
    if (cz > -1e-3 * f) { r[k] = 0; if (valid) valid[k] = 0; continue; }
    const cx = M[0] * x + M[1] * y - M[2] * f, cy = M[3] * x + M[4] * y - M[5] * f;
    const ub = wB / 2 + (f * cx) / -cz, vb = hB / 2 - (f * cy) / -cz;
    if (ub < mx || ub > wB - mx || vb < my || vb > hB - my) { r[k] = 0; if (valid) valid[k] = 0; continue; }
    r[k] = S.a[k] - bil(NB, wB, hB, ub, vb);
    if (valid) valid[k] = 1;
  }
}

/* ---------- dense Cholesky solve for the small normal equations ---------- */

function cholSolve(H, b, P) {
  const L = new Float64Array(P * P);
  for (let i = 0; i < P; i++) {
    for (let j = 0; j <= i; j++) {
      let s = H[i * P + j];
      for (let k = 0; k < j; k++) s -= L[i * P + k] * L[j * P + k];
      if (i === j) { if (s <= 1e-12) return null; L[i * P + i] = Math.sqrt(s); } else L[i * P + j] = s / L[j * P + j];
    }
  }
  const y = new Float64Array(P);
  for (let i = 0; i < P; i++) { let s = b[i]; for (let k = 0; k < i; k++) s -= L[i * P + k] * y[k]; y[i] = s / L[i * P + i]; }
  const x = new Float64Array(P);
  for (let i = P - 1; i >= 0; i--) { let s = y[i]; for (let k = i + 1; k < P; k++) s -= L[k * P + i] * x[k]; x[i] = s / L[i * P + i]; }
  return x;
}

/* ---------- the main routine ---------- */

const ROBUST_C = 0.6;
const rho = (r) => { const q = r / ROBUST_C; return ROBUST_C * ROBUST_C * Math.log1p(q * q); };

function makeYielder(opts) {
  let last = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const tick = opts.yieldFn || (() => new Promise((r) => setTimeout(r, 0)));
  return async () => {
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (now - last > 40) { await tick(); last = typeof performance !== 'undefined' ? performance.now() : Date.now(); }
  };
}

/**
 * frames: [{ w, h, data: Uint8ClampedArray RGBA, R: Float64Array(9) or q: [x, y, z, w] }]  (camera to scene rotation, camera looks along -z)
 * Returns { rgba, width, height, fovLongDeg, rotations, gains, quality } where holes have alpha 0.
 */
export async function stitchFrames(frames, opts = {}) {
  const { outW = 4096, outH = 2048, fovGuessDeg = 70, onProgress = () => {}, minFovDeg = 50, maxFovDeg = 125 } = opts; // up to an ultrawide lens
  const yieldNow = makeYielder(opts);
  const N = frames.length;
  if (N < 2) throw new Error('Need at least two photos to stitch.');
  const R0 = frames.map((f) => (f.R ? Float64Array.from(f.R) : quatToMat(f.q)));

  onProgress(0.02, 'Preparing photos');
  const lv = [];
  for (let i = 0; i < N; i++) { lv.push(buildLevels(frames[i])); await yieldNow(); }
  const fullLong = frames.map((f) => Math.max(f.w, f.h));
  const fFull = (fov, i) => fullLong[i] / 2 / Math.tan((fov * DEG) / 2);

  // ---- 1. focal length search with the sensor rotations as they are ----
  onProgress(0.1, 'Finding the focal length');
  const delta = new Float64Array(3 * N); // rotation corrections
  let theta = 0; // log focal scale

  const fLevel = (fovDeg, i, level) => fFull(fovDeg, i) * (lv[i][level].long / fullLong[i]);
  // all frames share one physical camera, so one focal length in "long side" units
  const pairsFor = (fovDeg) => {
    const out = [];
    const axes = R0.map((R) => [-R[2], -R[5], -R[8]]);
    for (let i = 0; i < N; i++) {
      const cand = [];
      for (let j = i + 1; j < N; j++) {
        const ang = Math.acos(Math.max(-1, Math.min(1, axes[i][0] * axes[j][0] + axes[i][1] * axes[j][1] + axes[i][2] * axes[j][2])));
        const ai = Math.atan(Math.hypot(frames[i].w, frames[i].h) / 2 / fFull(fovDeg, i)), aj = Math.atan(Math.hypot(frames[j].w, frames[j].h) / 2 / fFull(fovDeg, j));
        if (ang < 0.92 * (ai + aj)) cand.push([j, ang]);
      }
      cand.sort((p, q) => p[1] - q[1]);
      for (const [j] of cand.slice(0, 10)) out.push([i, j]);
    }
    return out;
  };

  const costAtFov = (fovDeg, level, maxN) => {
    const pairs = pairsFor(fovDeg);
    let sum = 0, cnt = 0;
    const r = new Float64Array(maxN), valid = new Uint8Array(maxN);
    for (const [i, j] of pairs) {
      const f = fLevel(fovDeg, i, level);
      const S = buildSamples(lv[i][level], lv[j][level], R0[i], R0[j], f, maxN);
      if (S.n < 40) continue;
      residuals(S, R0[i], R0[j], f, lv[j][level], r, valid);
      for (let k = 0; k < S.n; k++) if (valid[k]) { sum += rho(r[k]); cnt++; }
    }
    return cnt > 200 ? sum / cnt : Infinity;
  };

  let bestFov = opts.fixedFovDeg || fovGuessDeg, bestCost = Infinity;
  const fovs = [];
  if (!opts.fixedFovDeg) for (let d = minFovDeg; d <= maxFovDeg + 1e-9; d += 2) fovs.push(d);
  const fovCosts = [];
  for (let fi = 0; fi < fovs.length; fi++) {
    const c = costAtFov(fovs[fi], 0, 220);
    fovCosts.push([fovs[fi], c]);
    if (c < bestCost) { bestCost = c; bestFov = fovs[fi]; }
    onProgress(0.1 + 0.1 * ((fi + 1) / fovs.length), 'Finding the focal length');
    await yieldNow();
  }
  if (opts.debug) opts.debug.fovCosts = fovCosts;
  if (!isFinite(bestCost)) bestFov = opts.fixedFovDeg || fovGuessDeg;
  // refine around the best value
  for (const step of opts.fixedFovDeg ? [] : [1, 0.5]) {
    const cands = [bestFov - step, bestFov + step].filter((d) => d >= minFovDeg && d <= maxFovDeg);
    for (const d of cands) { const c = costAtFov(d, 0, 220); if (c < bestCost) { bestCost = c; bestFov = d; } }
  }
  const fovBase = bestFov;

  // ---- 2. alignment, coarse to fine ----
  const P = 3 * N + 1;
  const priorRot = 120, priorTheta = 60;
  const Rcur = R0.map((R) => Float64Array.from(R));
  const tmpE = new Float64Array(9);
  const setRot = (i, d) => { expSO3(d[3 * i], d[3 * i + 1], d[3 * i + 2], tmpE); return mulMat(tmpE, R0[i], new Float64Array(9)); };
  let finalPairs = [], finalSets = [], finalLevel = LEVELS.length - 1;
  const iters = [7, 6, 5];
  for (let level = 0; level < LEVELS.length; level++) {
    if (opts.align === false && level < LEVELS.length - 1) continue;
    const maxN = [260, 360, 460][level];
    const fOf = (th, i) => fLevel(fovBase, i, level) * Math.exp(th);
    for (let i = 0; i < N; i++) Rcur[i] = setRot(i, delta);
    const pairs = pairsFor(fovBase * 1); // geometry only needs to be roughly right
    const sets = [];
    const usedPairs = [];
    for (const [i, j] of pairs) {
      const S = buildSamples(lv[i][level], lv[j][level], Rcur[i], Rcur[j], fOf(theta, i), maxN);
      if (S.n >= 50) { usedPairs.push([i, j]); sets.push(S); }
    }
    finalPairs = usedPairs; finalSets = sets; finalLevel = level;
    const nP = usedPairs.length;
    if (nP === 0) continue;
    let mu = 1e-3;
    const levelIters = opts.align === false ? 0 : iters[level];
    const buf = sets.map((S) => ({ r: new Float64Array(S.n), valid: new Uint8Array(S.n) }));
    const evalCost = (d, th) => {
      let c = 0;
      const Rt = [];
      for (let i = 0; i < N; i++) Rt.push(setRot(i, d));
      for (let p = 0; p < nP; p++) {
        const [i, j] = usedPairs[p];
        residuals(sets[p], Rt[i], Rt[j], fOf(th, i), lv[j][level], buf[p].r, buf[p].valid);
        for (let k = 0; k < sets[p].n; k++) if (buf[p].valid[k]) c += rho(buf[p].r[k]);
      }
      for (let i = 0; i < 3 * N; i++) c += 0.5 * priorRot * d[i] * d[i];
      c += 0.5 * priorTheta * th * th;
      return c;
    };
    let cost = evalCost(delta, theta);
    for (let it = 0; it < levelIters; it++) {
      const H = new Float64Array(P * P), g = new Float64Array(P);
      const Rt = [];
      for (let i = 0; i < N; i++) Rt.push(setRot(i, delta));
      for (let p = 0; p < nP; p++) {
        const [i, j] = usedPairs[p];
        const S = sets[p], n = S.n;
        const f0 = fOf(theta, i);
        const r0 = new Float64Array(n), v0 = new Uint8Array(n);
        residuals(S, Rt[i], Rt[j], f0, lv[j][level], r0, v0);
        // derivatives by central differences: 3 for photo i, 3 for photo j, 1 for the shared focal length
        const J = new Array(7);
        const rp = new Float64Array(n), rm = new Float64Array(n);
        for (let q = 0; q < 7; q++) {
          const col = new Float64Array(n);
          let Ri_p = Rt[i], Rj_p = Rt[j], Ri_m = Rt[i], Rj_m = Rt[j], fp = f0, fm = f0;
          if (q < 6) {
            const who = q < 3 ? i : j, ax = q % 3;
            const dp = Float64Array.from(delta.subarray(3 * who, 3 * who + 3)), dm = Float64Array.from(dp);
            dp[ax] += EPS_FD; dm[ax] -= EPS_FD;
            const Rp = mulMat(expSO3(dp[0], dp[1], dp[2], tmpE), R0[who], new Float64Array(9));
            const Rm = mulMat(expSO3(dm[0], dm[1], dm[2], tmpE), R0[who], new Float64Array(9));
            if (q < 3) { Ri_p = Rp; Ri_m = Rm; } else { Rj_p = Rp; Rj_m = Rm; }
          } else { fp = f0 * Math.exp(EPS_FD); fm = f0 * Math.exp(-EPS_FD); }
          residuals(S, Ri_p, Rj_p, fp, lv[j][level], rp, null);
          residuals(S, Ri_m, Rj_m, fm, lv[j][level], rm, null);
          for (let k = 0; k < n; k++) col[k] = (rp[k] - rm[k]) / (2 * EPS_FD);
          J[q] = col;
        }
        const idx = [3 * i, 3 * i + 1, 3 * i + 2, 3 * j, 3 * j + 1, 3 * j + 2, 3 * N];
        for (let k = 0; k < n; k++) {
          if (!v0[k]) continue;
          const w = 1 / (1 + (r0[k] / ROBUST_C) ** 2);
          for (let a = 0; a < 7; a++) {
            const ja = J[a][k];
            if (ja === 0) continue;
            g[idx[a]] += w * ja * r0[k];
            for (let b = 0; b < 7; b++) H[idx[a] * P + idx[b]] += w * ja * J[b][k];
          }
        }
      }
      for (let i = 0; i < 3 * N; i++) { H[i * P + i] += priorRot; g[i] += priorRot * delta[i]; }
      H[(P - 1) * P + (P - 1)] += priorTheta; g[P - 1] += priorTheta * theta;

      let accepted = false;
      for (let tries = 0; tries < 6; tries++) {
        const Hd = Float64Array.from(H);
        for (let i = 0; i < P; i++) Hd[i * P + i] += mu * (H[i * P + i] + 1e-6);
        const neg = Float64Array.from(g, (v) => -v);
        const step = cholSolve(Hd, neg, P);
        if (!step) { mu *= 10; continue; }
        const d2 = Float64Array.from(delta);
        for (let i = 0; i < 3 * N; i++) d2[i] += step[i];
        const th2 = theta + step[P - 1];
        const c2 = evalCost(d2, th2);
        if (c2 < cost) { delta.set(d2); theta = th2; cost = c2; mu = Math.max(1e-6, mu / 3); accepted = true; break; }
        mu *= 5;
      }
      onProgress(0.2 + 0.5 * ((level + (it + 1) / levelIters) / LEVELS.length), 'Lining up the photos');
      await yieldNow();
      if (!accepted) break;
    }
  }
  const Rfinal = [];
  for (let i = 0; i < N; i++) Rfinal.push(setRot(i, delta));
  const fovLongDeg = 2 * Math.atan(Math.tan((fovBase * DEG) / 2) / Math.exp(theta)) / DEG; // f scaled by exp(theta)
  const fPix = frames.map((f, i) => fFull(fovBase, i) * Math.exp(theta));

  // quality: median absolute residual at the finest level, and how many overlaps there are
  const med = [];
  if (finalPairs.length) {
    const lvl = finalLevel;
    for (let p = 0; p < finalPairs.length; p++) {
      const [i, j] = finalPairs[p];
      const r = new Float64Array(finalSets[p].n), v = new Uint8Array(finalSets[p].n);
      residuals(finalSets[p], Rfinal[i], Rfinal[j], fLevel(fovBase, i, lvl) * Math.exp(theta), lv[j][lvl], r, v);
      for (let k = 0; k < r.length; k++) if (v[k]) med.push(Math.abs(r[k]));
    }
  }
  med.sort((a, b) => a - b);
  const medianResidual = med.length ? med[Math.floor(med.length / 2)] : NaN;

  // ---- 3. brightness gains from the overlaps ----
  onProgress(0.72, 'Matching brightness');
  const gains = new Float64Array(N).fill(1);
  {
    const A = new Float64Array(N * N), bvec = new Float64Array(N);
    let used = 0;
    for (let p = 0; p < finalPairs.length; p++) {
      const [i, j] = finalPairs[p];
      const S = finalSets[p];
      const lvl = finalLevel;
      const r = new Float64Array(S.n), v = new Uint8Array(S.n);
      residuals(S, Rfinal[i], Rfinal[j], fLevel(fovBase, i, lvl) * Math.exp(theta), lv[j][lvl], r, v);
      // mean raw brightness of the same points in each photo
      let mi = 0, mj = 0, c = 0;
      const M = new Float64Array(9);
      for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) M[a * 3 + b] = Rfinal[j][0 * 3 + a] * Rfinal[i][0 * 3 + b] + Rfinal[j][1 * 3 + a] * Rfinal[i][1 * 3 + b] + Rfinal[j][2 * 3 + a] * Rfinal[i][2 * 3 + b];
      const f = fLevel(fovBase, i, lvl) * Math.exp(theta);
      const wB = lv[j][lvl].w, hB = lv[j][lvl].h;
      for (let k = 0; k < S.n; k++) {
        if (!v[k]) continue;
        const x = S.xs[k], y = S.ys[k];
        const cz = M[6] * x + M[7] * y - M[8] * f, cx = M[0] * x + M[1] * y - M[2] * f, cy = M[3] * x + M[4] * y - M[5] * f;
        mi += S.ga[k];
        mj += bil(lv[j][lvl].G, wB, hB, wB / 2 + (f * cx) / -cz, hB / 2 - (f * cy) / -cz);
        c++;
      }
      if (c < 30 || mi < 1 || mj < 1) continue;
      const wgt = c, e = Math.log(mj / c) - Math.log(mi / c); // want log g_i - log g_j = e
      A[i * N + i] += wgt; A[j * N + j] += wgt; A[i * N + j] -= wgt; A[j * N + i] -= wgt;
      bvec[i] += wgt * e; bvec[j] -= wgt * e;
      used++;
    }
    for (let i = 0; i < N; i++) A[i * N + i] += 1.0; // keep gains near 1
    if (used) {
      const sol = cholSolve(A, bvec, N);
      if (sol) for (let i = 0; i < N; i++) gains[i] = Math.min(1.6, Math.max(0.6, Math.exp(sol[i])));
    }
  }

  // ---- 4. paint onto the equirectangular canvas, a strip of rows at a time ----
  const rgba = new Uint8ClampedArray(outW * outH * 4);
  const cosLon = new Float64Array(outW), sinLon = new Float64Array(outW);
  for (let x = 0; x < outW; x++) { const lon = ((x + 0.5) / outW - 0.5) * TAU; sinLon[x] = Math.sin(lon); cosLon[x] = Math.cos(lon); }
  const info = frames.map((fr, i) => {
    const R = Rfinal[i], f = fPix[i];
    const axis = [-R[2], -R[5], -R[8]];
    const alpha = Math.atan(Math.hypot(fr.w, fr.h) / 2 / f) * 1.04;
    const lat = Math.asin(Math.max(-1, Math.min(1, axis[1]))), lon = Math.atan2(axis[0], -axis[2]);
    return { R, f, w: fr.w, h: fr.h, data: fr.data, g: gains[i], lat, lon, alpha, cosA: Math.cos(alpha) };
  });
  let coveredPx = 0;
  const STRIP = 64;
  for (let y0 = 0; y0 < outH; y0 += STRIP) {
    const y1 = Math.min(outH, y0 + STRIP), rows = y1 - y0;
    const acc = new Float32Array(outW * rows * 4);
    const rowLat = [];
    for (let y = y0; y < y1; y++) rowLat.push((0.5 - (y + 0.5) / outH) * Math.PI);
    const latLo = rowLat[rows - 1], latHi = rowLat[0];
    for (const fr of info) {
      if (fr.lat + fr.alpha < latLo || fr.lat - fr.alpha > latHi) continue;
      const poleIn = Math.abs(fr.lat) + fr.alpha >= Math.PI / 2 - 1e-6;
      let xs0 = 0, xs1 = outW - 1, wrap = false;
      if (!poleIn) {
        const dl = Math.asin(Math.min(1, Math.sin(fr.alpha) / Math.max(1e-6, Math.cos(fr.lat))));
        const u0 = (fr.lon - dl) / TAU + 0.5, u1 = (fr.lon + dl) / TAU + 0.5;
        xs0 = Math.floor(u0 * outW) - 1; xs1 = Math.ceil(u1 * outW) + 1;
        if (xs1 - xs0 >= outW) { xs0 = 0; xs1 = outW - 1; } else wrap = true;
      }
      const R = fr.R;
      const r00 = R[0], r10 = R[3], r20 = R[6], r01 = R[1], r11 = R[4], r21 = R[7], r02 = R[2], r12 = R[5], r22 = R[8];
      const hw = fr.w / 2, hh = fr.h / 2, W = fr.w, H = fr.h, f = fr.f, data = fr.data, g = fr.g;
      for (let yy = 0; yy < rows; yy++) {
        const lat = rowLat[yy];
        if (lat > fr.lat + fr.alpha || lat < fr.lat - fr.alpha) continue;
        const cl = Math.cos(lat), sl = Math.sin(lat);
        const dy = sl;
        for (let xi = xs0; xi <= xs1; xi++) {
          const x = wrap ? ((xi % outW) + outW) % outW : xi;
          const dx = cl * sinLon[x], dz = -cl * cosLon[x];
          // scene direction to camera coordinates (R transposed)
          const cz = r02 * dx + r12 * dy + r22 * dz;
          if (cz > -0.01) continue;
          const cx = r00 * dx + r10 * dy + r20 * dz, cy = r01 * dx + r11 * dy + r21 * dz;
          const iu = (f * cx) / -cz, iv = (f * cy) / -cz;
          if (iu <= -hw + 1 || iu >= hw - 1 || iv <= -hh + 1 || iv >= hh - 1) continue;
          const t = Math.max(Math.abs(iu) / hw, Math.abs(iv) / hh);
          const wgt = (1 - t) * (1 - t) * (1 - t) + 0.002;
          const px = iu + hw - 0.5, py = hh - iv - 0.5;
          const x0 = Math.floor(px), y0f = Math.floor(py), fx = px - x0, fy = py - y0f;
          const i00 = (y0f * W + x0) * 4, i10 = i00 + 4, i01 = i00 + W * 4, i11 = i01 + 4;
          const a = acc, o = (yy * outW + x) * 4;
          for (let k = 0; k < 3; k++) {
            const top = data[i00 + k] * (1 - fx) + data[i10 + k] * fx, bot = data[i01 + k] * (1 - fx) + data[i11 + k] * fx;
            a[o + k] += wgt * g * (top * (1 - fy) + bot * fy);
          }
          a[o + 3] += wgt;
        }
      }
      await yieldNow();
    }
    for (let yy = 0; yy < rows; yy++) {
      for (let x = 0; x < outW; x++) {
        const o = (yy * outW + x) * 4, wsum = acc[o + 3], q = ((y0 + yy) * outW + x) * 4;
        if (wsum > 1e-3) { rgba[q] = acc[o] / wsum; rgba[q + 1] = acc[o + 1] / wsum; rgba[q + 2] = acc[o + 2] / wsum; rgba[q + 3] = 255; coveredPx++; }
      }
    }
    onProgress(0.75 + 0.25 * (y1 / outH), 'Blending');
  }

  return {
    rgba, width: outW, height: outH, fovLongDeg, rotations: Rfinal, gains,
    quality: { medianResidual, pairs: finalPairs.length, coverage: coveredPx / (outW * outH), frames: N },
  };
}
