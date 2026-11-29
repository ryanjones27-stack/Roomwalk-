// Stitches photos taken while turning on the spot into one 360° panorama.
//
// Each photo comes with the phone's orientation (from its motion sensors). That orientation is good
// but not perfect: it drifts, wobbles, and can be several degrees off in places, and the camera's field of
// view is not known. So the photos are lined up against each other by comparing overlapping pixels:
//   1. for every pair of overlapping photos, search for the turn that makes them agree (a wide, coarse search),
//      and solve for all the photos' turns together so the whole ring is consistent,
//   2. pick the focal length for which those searches agree best,
//   3. nudge every photo's rotation (and the shared focal length) to make overlaps agree, from coarse to fine,
//   4. even out brightness and colour between photos,
//   5. paint everything onto an equirectangular canvas: smooth blending for light and colour, sharp
//      choice of one photo for fine detail.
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

/* ---------- pairwise search: which turn of photo B makes it agree with photo A? ---------- */

const ROBUST_C = 0.6;
const rho = (r) => { const q = r / ROBUST_C; return ROBUST_C * ROBUST_C * Math.log1p(q * q); };

const LV_CACHE = new WeakMap();
function levelsOf(frame) {
  let l = LV_CACHE.get(frame);
  if (!l) { l = buildLevels(frame); LV_CACHE.set(frame, l); }
  return l;
}

/**
 * Pixels of photo A (from its normalised picture) that land in photo B, or just outside it, when both are turned as the sensors say.
 * Of those, only the ones with the most going on are kept, so a match cannot win by sliding B onto a blank wall.
 * Offsets from A's centre, so the focal length can change without rebuilding them.
 */
function overlapSamples(lvA, lvB, RA, RB, f, target) {
  const wA = lvA.w, hA = lvA.h, wB = lvB.w, hB = lvB.h;
  const M = new Float64Array(9);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) M[r * 3 + c] = RB[0 * 3 + r] * RA[0 * 3 + c] + RB[1 * 3 + r] * RA[1 * 3 + c] + RB[2 * 3 + r] * RA[2 * 3 + c];
  const st = Math.max(1, Math.round(Math.sqrt((wA * hA) / (target * 3))));
  const mx = wA * 0.03, my = hA * 0.03, ox = Math.max(8, wB * 0.3), oy = Math.max(8, hB * 0.3);
  const xs = [], ys = [], a = [];
  for (let v = st / 2; v < hA - my; v += st) {
    if (v < my) continue;
    for (let u = st / 2; u < wA - mx; u += st) {
      if (u < mx) continue;
      const x = u - wA / 2, y = -(v - hA / 2);
      const cz = M[6] * x + M[7] * y - M[8] * f;
      if (cz > -1e-3 * f) continue;
      const ub = wB / 2 + (f * (M[0] * x + M[1] * y - M[2] * f)) / -cz, vb = hB / 2 - (f * (M[3] * x + M[4] * y - M[5] * f)) / -cz;
      if (ub < -ox || ub > wB + ox || vb < -oy || vb > hB + oy) continue;
      xs.push(x); ys.push(y); a.push(bil(lvA.N, wA, hA, u, v));
    }
  }
  const order = Array.from(a.keys()).sort((p, q) => Math.abs(a[q]) - Math.abs(a[p])).slice(0, target);
  return { n: order.length, xs: Float64Array.from(order, (k) => xs[k]), ys: Float64Array.from(order, (k) => ys[k]), a: Float64Array.from(order, (k) => a[k]) };
}

const _E = new Float64Array(9), _RB = new Float64Array(9), _M = new Float64Array(9), _out = new Float64Array(4);
const CLIP = 2.2;
const PRICE = 0.1; // cost of a turn as large as the scale given in the search window
/**
 * How well A lines up with B after turning B by the rotation vector (wx, wy, wz): the correlation of A's samples with what B
 * shows at the same places. Leaves [sum ab, sum aa, sum bb, count] in _out. Correlation (not a plain difference) so that
 * sliding B onto a blank wall earns nothing.
 */
function costOf(S, RA, RB, wx, wy, wz, f, lvB) {
  expSO3(wx, wy, wz, _E);
  mulMat(_E, RB, _RB);
  const M = _M;
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) M[i * 3 + j] = _RB[i] * RA[j] + _RB[3 + i] * RA[3 + j] + _RB[6 + i] * RA[6 + j];
  const wB = lvB.w, hB = lvB.h, NB = lvB.N, mx = wB * 0.03, my = hB * 0.03;
  let sab = 0, saa = 0, sbb = 0, cnt = 0;
  for (let k = 0; k < S.n; k++) {
    const x = S.xs[k], y = S.ys[k];
    const cz = M[6] * x + M[7] * y - M[8] * f;
    if (cz > -1e-3 * f) continue;
    const ub = wB / 2 + (f * (M[0] * x + M[1] * y - M[2] * f)) / -cz, vb = hB / 2 - (f * (M[3] * x + M[4] * y - M[5] * f)) / -cz;
    if (ub < mx || ub > wB - mx || vb < my || vb > hB - my) continue;
    let a = S.a[k], b = bil(NB, wB, hB, ub, vb);
    a = a > CLIP ? CLIP : a < -CLIP ? -CLIP : a; b = b > CLIP ? CLIP : b < -CLIP ? -CLIP : b;
    sab += a * b; saa += a * a; sbb += b * b; cnt++;
  }
  _out[0] = sab; _out[1] = saa; _out[2] = sbb; _out[3] = cnt;
}
/** 1 minus the correlation, shrunk toward "no match" when few samples overlap. */
function costFromSums() {
  const cnt = _out[3];
  if (cnt < 30) return 1;
  const ncc = _out[0] / Math.sqrt(_out[1] * _out[2] + 1e-9);
  return 1 - ncc * (cnt / (cnt + 60));
}

/**
 * Try a grid of turns of B (yaw about the vertical, plus small tilts) and keep the one where A and B agree best, then refine it.
 * win: { yaw, yawStep, tilt, tiltStep } in degrees. Returns null when the photos hardly overlap.
 */
function searchPair(S, RA, RB, f, lvB, win) {
  if (S.n < 40) return null;
  const ny = Math.round(win.yaw / win.yawStep), nt = win.tilt > 0 ? Math.round(win.tilt / win.tiltStep) : 0;
  const offs = [], all = [], cnts = [];
  let iZero = 0;
  // the sensors are usually closer than the edge of the window, so a turn pays a small price for its size
  const price = (wx, wy, wz) => PRICE * ((wy / (win.priceYaw * DEG)) ** 2 + (wx / (win.priceTilt * DEG)) ** 2 + (wz / (win.priceTilt * DEG)) ** 2);
  for (let iy = -ny; iy <= ny; iy++) {
    for (let ix = -nt; ix <= nt; ix++) {
      for (let iz = -nt; iz <= nt; iz++) {
        const wy = iy * win.yawStep * DEG, wx = ix * win.tiltStep * DEG, wz = iz * win.tiltStep * DEG;
        costOf(S, RA, RB, wx, wy, wz, f, lvB);
        if (iy === 0 && ix === 0 && iz === 0) iZero = all.length;
        offs.push([wx, wy, wz]); cnts.push(_out[3]); all.push(costFromSums() + price(wx, wy, wz));
      }
    }
  }
  let best = 0, cBest = Infinity;
  for (let k = 0; k < all.length; k++) if (all[k] < cBest) { cBest = all[k]; best = k; }
  const cZero = all[iZero];
  const sorted = Float64Array.from(all).sort();
  const cMed = sorted[sorted.length >> 1];
  // is there a second, different turn that fits almost as well? (repeating wallpaper, stripes, tiles)
  let c2 = Infinity;
  const sepYaw = Math.max(3 * DEG, 1.5 * win.yawStep * DEG), sepTilt = 1.5 * win.tiltStep * DEG;
  for (let k = 0; k < all.length; k++) {
    if (Math.abs(offs[k][1] - offs[best][1]) < sepYaw && Math.abs(offs[k][0] - offs[best][0]) < sepTilt && Math.abs(offs[k][2] - offs[best][2]) < sepTilt) continue;
    if (all[k] < c2) c2 = all[k];
  }
  let [bx, by, bz] = offs[best], nBest = cnts[best];
  // refine around the best turn at half the grid step
  const hy = (win.yawStep / 2) * DEG, ht = (win.tiltStep / 2) * DEG;
  const cx = bx, cy = by, cz = bz;
  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= (nt ? 1 : -1); dx++) {
      for (let dz = -1; dz <= (nt ? 1 : -1); dz++) {
        if (!dy && !dx && !dz) continue;
        const wx = cx + dx * ht, wy = cy + dy * hy, wz = cz + dz * ht;
        costOf(S, RA, RB, wx, wy, wz, f, lvB);
        const c = costFromSums() + price(wx, wy, wz);
        if (c < cBest) { cBest = c; bx = wx; by = wy; bz = wz; nBest = _out[3]; }
      }
    }
  }
  // q: how good the best match is (0 = nothing lines up better than anything else, 1 = perfect); gap: how much better it is than the runner-up
  return { e: Float64Array.of(bx, by, bz), c: cBest, c0: cZero, cMed, q: Math.max(0, Math.min(1, 1 - cBest)), gap: c2 - cBest, n: nBest };
}

/** Photos that probably overlap, judged from the sensor turns (with some slack for their errors). */
function candidatePairs(R, frames, fovDeg, perFrame, slackDeg) {
  const N = frames.length;
  const axes = R.map((m) => [-m[2], -m[5], -m[8]]);
  const half = frames.map((fr) => Math.atan(Math.hypot(fr.w, fr.h) / 2 / (Math.max(fr.w, fr.h) / 2 / Math.tan((fovDeg * DEG) / 2))));
  const out = [], seen = new Set();
  for (let i = 0; i < N; i++) {
    const cand = [];
    for (let j = 0; j < N; j++) {
      if (j === i) continue;
      const d = axes[i][0] * axes[j][0] + axes[i][1] * axes[j][1] + axes[i][2] * axes[j][2];
      const ang = Math.acos(Math.max(-1, Math.min(1, d)));
      if (ang < 0.92 * (half[i] + half[j]) + slackDeg * DEG) cand.push([j, ang]);
    }
    cand.sort((p, q) => p[1] - q[1]);
    for (const [j] of cand.slice(0, perFrame)) {
      const a = Math.min(i, j), b = Math.max(i, j), key = a * 8192 + b;
      if (!seen.has(key)) { seen.add(key); out.push([a, b]); }
    }
  }
  return out;
}

/** Solve for every photo's turn at once from the pairwise turns, so the whole ring is consistent. */
function solveCorrections(N, edges, prior) {
  const P = 3 * N;
  const w = edges.map((e) => e.w);
  let delta = new Float64Array(P);
  const TAU2 = (1.5 * DEG) ** 2;
  const resid = new Float64Array(edges.length);
  for (let it = 0; it < 7; it++) {
    const H = new Float64Array(P * P), b = new Float64Array(P);
    edges.forEach((e, k) => {
      for (let a = 0; a < 3; a++) {
        const ia = 3 * e.i + a, ja = 3 * e.j + a, wk = w[k];
        H[ia * P + ia] += wk; H[ja * P + ja] += wk; H[ia * P + ja] -= wk; H[ja * P + ia] -= wk;
        b[ja] += wk * e.e[a]; b[ia] -= wk * e.e[a];
      }
    });
    for (let i = 0; i < P; i++) H[i * P + i] += prior;
    const sol = cholSolve(H, b, P);
    if (!sol) break;
    delta = sol;
    edges.forEach((e, k) => {
      let r2 = 0;
      for (let a = 0; a < 3; a++) { const r = delta[3 * e.j + a] - delta[3 * e.i + a] - e.e[a]; r2 += r * r; }
      resid[k] = Math.sqrt(r2);
    });
    // an overlap that disagrees with the rest counts for less, and in the last rounds not at all if it is far off
    const med = Float64Array.from(resid).sort()[resid.length >> 1] || 0;
    const cut = it >= 4 ? Math.max(3 * DEG, 3 * med) : Infinity;
    edges.forEach((e, k) => { w[k] = resid[k] > cut ? 0 : e.w / (1 + (resid[k] * resid[k]) / TAU2); });
  }
  return delta;
}

const edgeWeight = (r) => Math.min(2.5, (r.q / 0.5) ** 2) * Math.min(1.6, Math.max(0.4, Math.sqrt(r.n / 160))) * Math.min(1, Math.max(0.15, r.gap / 0.12));

/** Which focal length makes the best-lined-up overlaps agree best? costs: [[fovDeg, mean cost], ...] */
async function profileFov(lv, R, frames, fovs, pairs, win, level, fLevel, yieldNow) {
  const costs = [];
  for (const fov of fovs) {
    let sum = 0;
    for (let p = 0; p < pairs.length; p++) {
      const [i, j] = pairs[p];
      const f = fLevel(fov, i, level);
      const S = overlapSamples(lv[i][level], lv[j][level], R[i], R[j], f, win.samples);
      const r = searchPair(S, R[i], R[j], f, lv[j][level], win);
      sum += r ? r.c : 1;
    }
    costs.push([fov, pairs.length ? sum / pairs.length : Infinity]);
    await yieldNow();
  }
  return costs;
}

/** Minimum of a cost curve sampled at a uniform step, by a parabola through the lowest point and its neighbours. */
function curveMinimum(costs) {
  let m = 0;
  for (let k = 1; k < costs.length; k++) if (costs[k][1] < costs[m][1]) m = k;
  if (m === 0 || m === costs.length - 1) return costs[m][0];
  const [a, b, c] = [costs[m - 1][1], costs[m][1], costs[m + 1][1]], h = costs[m + 1][0] - costs[m][0];
  const den = a - 2 * b + c;
  return den > 1e-12 ? costs[m][0] + Math.max(-h, Math.min(h, (h / 2) * (a - c) / den)) : costs[m][0];
}

const FOV_WIN = { yaw: 10, yawStep: 2.5, tilt: 2, tiltStep: 2, samples: 420, priceYaw: 7, priceTilt: 3 };

/* ---------- brightness and colour ---------- */

/**
 * Brightness and colour, from how the same things look in overlapping photos.
 * Returns { gains: 3 numbers per photo, vig } where vig is how much darker the corners are than the middle (the lens
 * "vignette": a pixel at relative distance r from the centre is dimmed by exp(-vig * r^2), r = 1 at the corners).
 * It is found from the same spot being seen near the middle of one photo and near the edge of another.
 */
function colourGains(frames, R, fArr, pairs) {
  const N = frames.length;
  const samples = []; // per pair: { i, j, e: [3 arrays of log ratios], dr: r_B^2 - r_A^2 }
  for (const [i, j] of pairs) {
    const fa = frames[i], fb = frames[j], fi = fArr[i], fj = fArr[j];
    const M = new Float64Array(9);
    for (let a = 0; a < 3; a++) for (let c = 0; c < 3; c++) M[a * 3 + c] = R[j][0 * 3 + a] * R[i][0 * 3 + c] + R[j][1 * 3 + a] * R[i][1 * 3 + c] + R[j][2 * 3 + a] * R[i][2 * 3 + c];
    const st = Math.max(2, Math.round(Math.sqrt((fa.w * fa.h) / 900)));
    const e = [[], [], []], dr = [];
    const mx = fb.w * 0.04, my = fb.h * 0.04;
    const dA = (fa.w / 2) ** 2 + (fa.h / 2) ** 2, dB = (fb.w / 2) ** 2 + (fb.h / 2) ** 2;
    for (let v = st / 2; v < fa.h; v += st) {
      for (let u = st / 2; u < fa.w; u += st) {
        const x = u - fa.w / 2, y = -(v - fa.h / 2);
        const cz = M[6] * x + M[7] * y - M[8] * fi;
        if (cz > -1e-3 * fi) continue;
        const bx = (fj * (M[0] * x + M[1] * y - M[2] * fi)) / -cz, by = (fj * (M[3] * x + M[4] * y - M[5] * fi)) / -cz;
        const ub = fb.w / 2 + bx, vb = fb.h / 2 - by;
        if (ub < mx || ub > fb.w - mx || vb < my || vb > fb.h - my) continue;
        const ia = (Math.floor(v) * fa.w + Math.floor(u)) * 4, ib = (Math.floor(vb) * fb.w + Math.floor(ub)) * 4;
        let ok = true;
        for (let c = 0; c < 3; c++) { const pa = fa.data[ia + c], pb = fb.data[ib + c]; if (pa < 14 || pa > 238 || pb < 14 || pb > 238) { ok = false; break; } }
        if (!ok) continue;
        for (let c = 0; c < 3; c++) e[c].push(Math.log(fb.data[ib + c]) - Math.log(fa.data[ia + c]));
        dr.push((bx * bx + by * by) / dB - (x * x + y * y) / dA);
      }
    }
    if (dr.length >= 60) samples.push({ i, j, e, dr });
  }
  const median = (arr) => { const s2 = Float64Array.from(arr).sort(); return s2[s2.length >> 1]; };

  // the vignette that makes each overlap's log-ratio the same all over, whatever the distance from the middle of either photo
  const spread = (a) => {
    let tot = 0, n = 0;
    for (const sp of samples) {
      const t = sp.e[1].map((v, k) => v + a * sp.dr[k]), m = median(t);
      tot += median(t.map((v) => Math.abs(v - m))) * t.length; n += t.length;
    }
    return n ? tot / n : Infinity;
  };
  let vig = 0;
  if (samples.length >= 4) {
    const grid = [];
    for (let a = 0; a <= 0.8 + 1e-9; a += 0.05) grid.push([a, spread(a)]);
    let m = 0;
    for (let k = 1; k < grid.length; k++) if (grid[k][1] < grid[m][1]) m = k;
    vig = grid[m][0];
    if (m > 0 && m < grid.length - 1) {
      const [c0, c1, c2] = [grid[m - 1][1], grid[m][1], grid[m + 1][1]], den = c0 - 2 * c1 + c2;
      if (den > 1e-12) vig += Math.max(-0.05, Math.min(0.05, (0.05 / 2) * (c0 - c2) / den));
    }
    // only believe a clear improvement over no correction at all
    if (grid[0][1] - spread(vig) < 0.004) vig = 0;
  }

  const A = new Float64Array(N * N), b = [new Float64Array(N), new Float64Array(N), new Float64Array(N)];
  for (const sp of samples) {
    const n = sp.dr.length, wgt = Math.min(n, 400);
    const { i, j } = sp;
    A[i * N + i] += wgt; A[j * N + j] += wgt; A[i * N + j] -= wgt; A[j * N + i] -= wgt;
    for (let c = 0; c < 3; c++) {
      const e = median(sp.e[c].map((v, k) => v + vig * sp.dr[k])); // the median ignores things that moved or are misplaced
      b[c][i] += wgt * e; b[c][j] -= wgt * e;
    }
  }
  const g = new Float64Array(3 * N).fill(1);
  if (samples.length) {
    for (let i = 0; i < N; i++) A[i * N + i] += 2;
    for (let c = 0; c < 3; c++) {
      const sol = cholSolve(Float64Array.from(A), b[c], N);
      if (sol) for (let i = 0; i < N; i++) g[3 * i + c] = Math.min(3.3, Math.max(0.3, Math.exp(sol[i])));
    }
  }
  return { gains: g, vig };
}

/** The smooth part of a photo (4x4 blocks averaged), so light and colour can be blended gently and detail chosen sharply. */
function lowBand(fr, k = 4) {
  const lw = Math.ceil(fr.w / k), lh = Math.ceil(fr.h / k), out = new Float32Array(lw * lh * 3), d = fr.data;
  for (let y = 0; y < lh; y++) {
    const y1 = Math.min(fr.h, y * k + k);
    for (let x = 0; x < lw; x++) {
      const x1 = Math.min(fr.w, x * k + k);
      let r = 0, g = 0, b = 0, c = 0;
      for (let yy = y * k; yy < y1; yy++) for (let xx = x * k; xx < x1; xx++) { const i = (yy * fr.w + xx) * 4; r += d[i]; g += d[i + 1]; b += d[i + 2]; c++; }
      const o = (y * lw + x) * 3;
      out[o] = r / c; out[o + 1] = g / c; out[o + 2] = b / c;
    }
  }
  return { w: lw, h: lh, k, data: out };
}


/* ---------- the main routine ---------- */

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
  const { outW = 4096, outH = 2048, fovGuessDeg = 70, onProgress = () => {}, minFovDeg = 45, maxFovDeg = 125 } = opts; // up to an ultrawide lens
  const yieldNow = makeYielder(opts);
  const N = frames.length;
  if (N < 2) throw new Error('Need at least two photos to stitch.');
  const R0 = frames.map((f) => (f.R ? Float64Array.from(f.R) : quatToMat(f.q)));

  onProgress(0.02, 'Preparing photos');
  const lv = [];
  for (let i = 0; i < N; i++) { lv.push(levelsOf(frames[i])); await yieldNow(); }
  const fullLong = frames.map((f) => Math.max(f.w, f.h));
  const fFull = (fov, i) => fullLong[i] / 2 / Math.tan((fov * DEG) / 2);

  // ---- 1. pairwise search: find the focal length and the turn that makes each overlap agree ----
  onProgress(0.08, 'Finding the focal length');
  const delta = new Float64Array(3 * N); // rotation corrections for the refinement below
  let theta = 0; // log focal scale
  const fLevel = (fovDeg, i, level) => fFull(fovDeg, i) * (lv[i][level].long / fullLong[i]);
  const pairsFor = (fovDeg) => candidatePairs(R0, frames, fovDeg, 10, 0);

  let fovBase = opts.fixedFovDeg || fovGuessDeg;
  const alignInfo = { fovCosts: [], passes: [] };
  if (opts.align !== false) {
    if (!opts.fixedFovDeg) {
      let sub = candidatePairs(R0, frames, fovGuessDeg, 2, 6);
      if (sub.length > 40) { const k = sub.length / 40; sub = Array.from({ length: 40 }, (_, n) => sub[Math.floor(n * k)]); }
      const fovs = [];
      for (let d = minFovDeg; d <= maxFovDeg + 1e-9; d += 5) fovs.push(d);
      const coarse = sub.length ? await profileFov(lv, R0, frames, fovs, sub, FOV_WIN, 0, fLevel, yieldNow) : [];
      if (coarse.length) {
        const c0 = curveMinimum(coarse), fine = [];
        for (let d = c0 - 4; d <= c0 + 4 + 1e-9; d += 2) if (d >= minFovDeg && d <= maxFovDeg) fine.push(d);
        const refined = await profileFov(lv, R0, frames, fine, sub, FOV_WIN, 0, fLevel, yieldNow);
        fovBase = curveMinimum(refined);
        alignInfo.fovCosts = coarse;
      }
    }
    onProgress(0.2, 'Lining up the photos');
    // wide and coarse first, then narrower and finer; each pass finds the turn of every overlapping pair, then solves for all photos together
    const passes = [
      { level: 0, win: { yaw: 12, yawStep: 2, tilt: 2, tiltStep: 2, samples: 560, priceYaw: 7, priceTilt: 3 }, per: 8, slack: 8 },
      { level: 0, win: { yaw: 3, yawStep: 1, tilt: 1.5, tiltStep: 1.5, samples: 560, priceYaw: 4, priceTilt: 2 }, per: 8, slack: 4 },
      { level: 1, win: { yaw: 1.5, yawStep: 0.75, tilt: 0.75, tiltStep: 0.75, samples: 900, priceYaw: 3, priceTilt: 2 }, per: 8, slack: 2 },
    ];
    const E2 = new Float64Array(9);
    for (let pi = 0; pi < passes.length; pi++) {
      const ps = passes[pi];
      const pairs = candidatePairs(R0, frames, fovBase, ps.per, ps.slack);
      const edges = [];
      for (const [i, j] of pairs) {
        const fl = fLevel(fovBase, i, ps.level);
        const S = overlapSamples(lv[i][ps.level], lv[j][ps.level], R0[i], R0[j], fl, ps.win.samples);
        const r = searchPair(S, R0[i], R0[j], fl, lv[j][ps.level], ps.win);
        if (r && r.q > 0.3 && r.n >= 50) edges.push({ i, j, e: r.e, w: edgeWeight(r) });
        await yieldNow();
      }
      const d = solveCorrections(N, edges, 0.05);
      for (let i = 0; i < N; i++) { expSO3(d[3 * i], d[3 * i + 1], d[3 * i + 2], E2); R0[i] = mulMat(E2, R0[i]); }
      alignInfo.passes.push({ pairs: pairs.length, edges: edges.length });
      onProgress(0.2 + 0.15 * ((pi + 1) / passes.length), 'Lining up the photos');
    }
  }
  if (opts.debug) Object.assign(opts.debug, { fovBase, ...alignInfo });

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

  // ---- 3. brightness and colour, from how the same things look in overlapping photos ----
  onProgress(0.72, 'Matching brightness and colour');
  const { gains, vig } = colourGains(frames, Rfinal, fPix, candidatePairs(Rfinal, frames, fovLongDeg, 8, 0));

  // ---- 4. paint onto the equirectangular canvas, a strip of rows at a time ----
  // Two bands: the smooth part (light and colour) is blended gently across the whole overlap, so exposure differences
  // fade away; the detail is taken almost entirely from the one photo that sees that spot best, so nothing is smeared.
  const rgba = new Uint8ClampedArray(outW * outH * 4);
  const cosLon = new Float64Array(outW), sinLon = new Float64Array(outW);
  for (let x = 0; x < outW; x++) { const lon = ((x + 0.5) / outW - 0.5) * TAU; sinLon[x] = Math.sin(lon); cosLon[x] = Math.cos(lon); }
  const info = frames.map((fr, i) => {
    const R = Rfinal[i], f = fPix[i];
    const axis = [-R[2], -R[5], -R[8]];
    const alpha = Math.atan(Math.hypot(fr.w, fr.h) / 2 / f) * 1.04;
    const lat = Math.asin(Math.max(-1, Math.min(1, axis[1]))), lon = Math.atan2(axis[0], -axis[2]);
    return { R, f, w: fr.w, h: fr.h, data: fr.data, gr: gains[3 * i], gg: gains[3 * i + 1], gb: gains[3 * i + 2], low: lowBand(fr), lat, lon, alpha, invD: 1 / ((fr.w / 2) ** 2 + (fr.h / 2) ** 2) };
  });
  let coveredPx = 0;
  const STRIP = 64;
  for (let y0 = 0; y0 < outH; y0 += STRIP) {
    const y1 = Math.min(outH, y0 + STRIP), rows = y1 - y0;
    const acc = new Float32Array(outW * rows * 8); // per pixel: smooth r g b, detail r g b, smooth weight, detail weight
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
      const hw = fr.w / 2, hh = fr.h / 2, W = fr.w, H = fr.h, f = fr.f, data = fr.data, gr = fr.gr, gg = fr.gg, gb = fr.gb, invD = fr.invD;
      const L = fr.low, lk = L.k, lw = L.w, lh = L.h, ld = L.data;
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
          const om = 1 - t, om2 = om * om, om4 = om2 * om2;
          let wS = om2 + 0.002, wD = om4 * om4 + 1e-4;
          const px = iu + hw - 0.5, py = hh - iv - 0.5;
          const x0 = Math.floor(px), y0f = Math.floor(py), fx = px - x0, fy = py - y0f;
          const i00 = (y0f * W + x0) * 4, i10 = i00 + 4, i01 = i00 + W * 4, i11 = i01 + 4;
          // the smooth picture at the same place
          let lx = (px + 0.5) / lk - 0.5, ly = (py + 0.5) / lk - 0.5;
          lx = lx < 0 ? 0 : lx > lw - 1 ? lw - 1 : lx; ly = ly < 0 ? 0 : ly > lh - 1 ? lh - 1 : ly;
          const lx0 = Math.floor(lx), ly0 = Math.floor(ly), lfx = lx - lx0, lfy = ly - ly0;
          const lx1 = lx0 + 1 < lw ? lx0 + 1 : lx0, ly1 = ly0 + 1 < lh ? ly0 + 1 : ly0;
          const l00 = (ly0 * lw + lx0) * 3, l10 = (ly0 * lw + lx1) * 3, l01 = (ly1 * lw + lx0) * 3, l11 = (ly1 * lw + lx1) * 3;
          const unvig = vig ? Math.exp(vig * (iu * iu + iv * iv) * invD) : 1; // undo the darkening toward the corners
          let vr = 0, vg = 0, vb = 0, lr = 0, lg = 0, lb = 0;
          for (let k = 0; k < 3; k++) {
            const top = data[i00 + k] * (1 - fx) + data[i10 + k] * fx, bot = data[i01 + k] * (1 - fx) + data[i11 + k] * fx;
            const v = top * (1 - fy) + bot * fy;
            const lt = ld[l00 + k] * (1 - lfx) + ld[l10 + k] * lfx, lbt = ld[l01 + k] * (1 - lfx) + ld[l11 + k] * lfx;
            const lo = lt * (1 - lfy) + lbt * lfy;
            if (k === 0) { vr = v; lr = lo; } else if (k === 1) { vg = v; lg = lo; } else { vb = v; lb = lo; }
          }
          // washed-out (clipped) pixels carry no real colour: when another photo sees the same spot, prefer that one
          const peak = vr > vg ? (vr > vb ? vr : vb) : (vg > vb ? vg : vb);
          if (peak > 236) { const keep = Math.max(0.03, (255 - peak) / 19); wS *= keep; wD *= keep; }
          const o = (yy * outW + x) * 8;
          const g0 = gr * unvig, g1 = gg * unvig, g2 = gb * unvig;
          acc[o] += wS * g0 * lr; acc[o + 1] += wS * g1 * lg; acc[o + 2] += wS * g2 * lb;
          acc[o + 3] += wD * g0 * (vr - lr); acc[o + 4] += wD * g1 * (vg - lg); acc[o + 5] += wD * g2 * (vb - lb);
          acc[o + 6] += wS;
          acc[o + 7] += wD;
        }
      }
      await yieldNow();
    }
    for (let yy = 0; yy < rows; yy++) {
      for (let x = 0; x < outW; x++) {
        const o = (yy * outW + x) * 8, ws = acc[o + 6], q = ((y0 + yy) * outW + x) * 4;
        if (ws > 1e-3) {
          const wd = acc[o + 7];
          rgba[q] = acc[o] / ws + acc[o + 3] / wd;
          rgba[q + 1] = acc[o + 1] / ws + acc[o + 4] / wd;
          rgba[q + 2] = acc[o + 2] / ws + acc[o + 5] / wd;
          rgba[q + 3] = 255;
          coveredPx++;
        }
      }
    }
    onProgress(0.75 + 0.25 * (y1 / outH), 'Blending');
  }

  return {
    rgba, width: outW, height: outH, fovLongDeg, rotations: Rfinal, gains, vignette: vig,
    quality: { medianResidual, pairs: finalPairs.length, coverage: coveredPx / (outW * outH), frames: N },
  };
}

// exposed so tests and experiments can look inside
export const _internals = { levelsOf, overlapSamples, searchPair, candidatePairs, solveCorrections, profileFov, curveMinimum, edgeWeight, FOV_WIN };
