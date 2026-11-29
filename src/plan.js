// Where to point the phone next, so that the shots cover the whole sphere with room to spare.
//
// A fixed ring of dots breaks down in real hands: people stop a few degrees short of a dot, the camera's field of
// view is not what was assumed, and the gaps this leaves become blurry smears in the panorama. So instead the planner
// keeps a map of what the photos taken so far really cover (counting only the middle of each photo, so there is margin),
// and always asks for the next shot where something is still missing. It works around the horizon first, then up,
// then down, and finishes off whatever is left (the ceiling and floor caps, or a spot that was missed).
import { DEG, dirFromYawPitch } from './geom.js';

const CELL = 2; // degrees per cell of the coverage map
const NLON = 360 / CELL, NLAT = 180 / CELL;
const N_CELLS = NLON * NLAT;

const mod360 = (a) => ((a % 360) + 360) % 360;
const norm3 = (v) => { const n = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / n, v[1] / n, v[2] / n]; };

/** Camera-to-scene rotation (row-major) for a camera aimed at yaw/pitch (radians) with the phone held level. */
export function levelRotation(yaw, pitch) {
  const f = dirFromYawPitch(yaw, pitch);
  const r = [Math.cos(yaw), 0, Math.sin(yaw)];
  const u = [r[1] * f[2] - r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1] - r[1] * f[0]];
  return Float64Array.of(r[0], u[0], -f[0], r[1], u[1], -f[1], r[2], u[2], -f[2]);
}

export class ShotPlanner {
  /**
   * @param {object} o
   *  longFovDeg  the field of view along the camera's long side that the plan assumes (default 64: a little narrower than most phones)
   *  frameW, frameH  the shape of the picture as the phone is held (portrait 9 x 16 by default)
   *  margin  how much of each photo counts as certainly there (0.8 = the middle 80%)
   *  overlap  how much neighbouring middles overlap (fraction of their width)
   *  sliverDeg  a gap at most this wide (degrees) is left for the edges of the photos around it to cover
   */
  constructor({ longFovDeg = 64, frameW = 9, frameH = 16, margin = 0.8, overlap = 0.2, sliverDeg = 2 } = {}) {
    this.longFovDeg = longFovDeg;
    this.sliverDeg = sliverDeg;
    this.frameW = frameW;
    this.frameH = frameH;
    this.margin = margin;
    this.overlap = overlap;
    this.shots = []; // { R, w, h }
    this.covered = new Uint8Array(N_CELLS);
    this.ignored = new Uint8Array(N_CELLS); // slivers too small to be worth a shot
    this.dirs = new Float32Array(N_CELLS * 3);
    this.wts = new Float32Array(N_CELLS);
    this.lat = new Float32Array(N_CELLS);
    let total = 0;
    for (let j = 0; j < NLAT; j++) {
      const lat = (-90 + (j + 0.5) * CELL) * DEG;
      for (let i = 0; i < NLON; i++) {
        const k = j * NLON + i, lon = (i + 0.5) * CELL * DEG;
        this.dirs[3 * k] = Math.sin(lon) * Math.cos(lat); this.dirs[3 * k + 1] = Math.sin(lat); this.dirs[3 * k + 2] = -Math.cos(lon) * Math.cos(lat);
        this.wts[k] = Math.cos(lat); this.lat[k] = lat / DEG;
        total += this.wts[k];
      }
    }
    this.totalWeight = total;
    this._halfYawCache = new Map();
  }

  clone() {
    const c = new ShotPlanner({ longFovDeg: this.longFovDeg, frameW: this.frameW, frameH: this.frameH, margin: this.margin, overlap: this.overlap, sliverDeg: this.sliverDeg });
    c.shots = this.shots.slice();
    c.covered = Uint8Array.from(this.covered);
    c.ignored = Uint8Array.from(this.ignored);
    return c;
  }

  /** Half-extents (as tangents) of the middle of a photo of the given shape. */
  _tangents(w, h) {
    const t = Math.tan((this.longFovDeg * this.margin * DEG) / 2) / Math.max(w, h);
    return [t * w, t * h];
  }

  _mark(R, w, h) {
    const [tx, ty] = this._tangents(w, h);
    const d = this.dirs, cov = this.covered;
    for (let k = 0; k < N_CELLS; k++) {
      if (cov[k]) continue;
      const x = d[3 * k], y = d[3 * k + 1], z = d[3 * k + 2];
      const cz = R[2] * x + R[5] * y + R[8] * z;
      if (cz > -1e-3) continue;
      const cx = R[0] * x + R[3] * y + R[6] * z, cy = R[1] * x + R[4] * y + R[7] * z;
      if (Math.abs(cx) <= tx * -cz && Math.abs(cy) <= ty * -cz) cov[k] = 1;
    }
  }

  /** Record a shot (R: camera-to-scene rotation, w and h: the size of the picture that was taken). */
  addShot(R, w = this.frameW, h = this.frameH) {
    this.shots.push({ R: Float64Array.from(R), w, h });
    this._mark(R, w, h);
  }

  /** Change the assumed field of view (for instance once the stitcher has measured it) and redo the map. */
  setFov(longFovDeg) {
    this.longFovDeg = longFovDeg;
    this.covered.fill(0);
    this._halfYawCache.clear();
    for (const s of this.shots) this._mark(s.R, s.w, s.h);
  }

  /** Share of the sphere that is covered (0..1). */
  get coverage() {
    let c = 0;
    for (let k = 0; k < N_CELLS; k++) if (this.covered[k] || this.ignored[k]) c += this.wts[k];
    return c / this.totalWeight;
  }

  _cellAt(yawDeg, pitchDeg) {
    const i = Math.min(NLON - 1, Math.floor(mod360(yawDeg) / CELL));
    const j = Math.min(NLAT - 1, Math.max(0, Math.floor((pitchDeg + 90) / CELL)));
    return j * NLON + i;
  }
  _isCovered(k) { return this.covered[k] === 1 || this.ignored[k] === 1; }

  /** How far (degrees) to each side of its centre the middle of a level photo reaches along the line at this pitch. */
  _halfYaw(pitchDeg) {
    const key = Math.round(pitchDeg);
    if (this._halfYawCache.has(key)) return this._halfYawCache.get(key);
    const R = levelRotation(0, pitchDeg * DEG), [tx, ty] = this._tangents(this.frameW, this.frameH);
    let reach = 0;
    for (let a = 0; a < 180; a += 0.5) {
      const d = dirFromYawPitch(a * DEG, pitchDeg * DEG);
      const cz = R[2] * d[0] + R[5] * d[1] + R[8] * d[2];
      const cx = R[0] * d[0] + R[3] * d[1] + R[6] * d[2], cy = R[1] * d[0] + R[4] * d[1] + R[7] * d[2];
      if (cz > -1e-3 || Math.abs(cx) > tx * -cz || Math.abs(cy) > ty * -cz) break;
      reach = a;
    }
    this._halfYawCache.set(key, reach);
    return reach;
  }

  /**
   * Where the next row up (dir = 1) or down (dir = -1) goes: just beyond the weakest part of what is covered so far,
   * so rows follow the shots that were really taken rather than where they were meant to be. Returns a pitch in degrees,
   * or null when only the cap (straight up or down) is left.
   */
  _nextRowPitch(dir) {
    const [tx, ty] = this._tangents(this.frameW, this.frameH);
    const halfV = Math.atan(ty) / DEG, capReach = Math.atan(tx) / DEG * 1.2;
    const reach = new Float64Array(NLON);
    const j0 = NLAT / 2;
    for (let i = 0; i < NLON; i++) {
      let n = 0;
      for (let j = dir > 0 ? j0 : j0 - 1; j >= 0 && j < NLAT; j += dir) { if (!this._isCovered(j * NLON + i)) break; n++; }
      reach[i] = n * CELL;
    }
    const sorted = Float64Array.from(reach).sort();
    const edge = sorted[Math.floor(NLON * 0.03)]; // the weakest few percent are slivers the neighbouring photos will cover
    if (90 - edge <= capReach) return null;
    const pitch = Math.min(88, edge + halfV * (1 - 2 * 0.15));
    return dir * Math.max(pitch, edge + 8);
  }

  /** Whether the ring at this pitch is covered all the way round (slivers too small to matter do not count). */
  isRowComplete(pitch = 0) {
    const half = this._halfYaw(pitch);
    if (half < 2) return true;
    const n = 180;
    let run = 0, longest = 0, first = -1;
    for (let s = 0; s < n * 2; s++) { // twice round, so a stretch across the starting point is not cut in two
      const k = s % n;
      if (this._isCovered(this._cellAt(k * 2 + 1, pitch))) { run = 0; if (first < 0) first = s; } else { run++; if (s >= first && first >= 0 && run > longest) longest = run; }
    }
    return first >= 0 && longest * 2 <= this.sliverDeg;
  }

  /** The next shot along one row, working in the direction of turning right from where the phone points now. */
  _nextOnRow(pitch, aimYaw) {
    const half = this._halfYaw(pitch);
    if (half < 2) return null;
    const n = Math.round(360 / 2), cov = new Uint8Array(n);
    let nCov = 0;
    for (let s = 0; s < n; s++) { cov[s] = this._isCovered(this._cellAt(s * 2 + 1, pitch)) ? 1 : 0; nCov += cov[s]; }
    if (nCov === n) return null;
    if (nCov === 0) return { yaw: mod360(aimYaw), pitch };
    // the first stretch with nothing, turning right from where the phone points now
    const start = Math.floor(mod360(aimYaw) / 2);
    let s0 = -1;
    for (let s = 0; s < n; s++) { if (!cov[(start + s) % n]) { s0 = (start + s) % n; break; } }
    let b = s0, len = 0;
    while (!cov[(b - 1 + n) % n] && len < n) { b = (b - 1 + n) % n; len++; } // back to where that stretch begins
    let e = s0, len2 = 0;
    while (!cov[(e + 1) % n] && len2 < n) { e = (e + 1) % n; len2++; }
    const runLen = (len + len2 + 1) * 2;
    if (runLen <= this.sliverDeg) { // a sliver: the edges of the photos around it will cover it
      for (let s = 0, k = b; s < len + len2 + 1; s++, k = (k + 1) % n) this.ignored[this._cellAt(k * 2 + 1, pitch)] = 1;
      return this._nextOnRow(pitch, aimYaw);
    }
    const L = b * 2;
    const yaw = runLen <= 2 * half * (1 - this.overlap) ? L + runLen / 2 : L + half * (1 - 2 * this.overlap);
    return { yaw: mod360(yaw), pitch };
  }

  /** The next shot for whatever is left uncovered in the cells that pass `keep` (caps, gaps). */
  _nextGap(keep, aimYaw, aimPitch) {
    const a = dirFromYawPitch(mod360(aimYaw) * DEG, aimPitch * DEG);
    for (let guard = 0; guard < 40; guard++) {
      let best = -1, bestDot = -2;
      for (let k = 0; k < N_CELLS; k++) {
        if (this._isCovered(k) || !keep(this.lat[k])) continue;
        const dd = this.dirs[3 * k] * a[0] + this.dirs[3 * k + 1] * a[1] + this.dirs[3 * k + 2] * a[2];
        if (dd > bestDot) { bestDot = dd; best = k; }
      }
      if (best < 0) return null;
      let c = [this.dirs[3 * best], this.dirs[3 * best + 1], this.dirs[3 * best + 2]];
      let count = 0, area = 0;
      for (let it = 0; it < 3; it++) {
        const yaw = Math.atan2(c[0], -c[2]), pitch = Math.asin(Math.max(-1, Math.min(1, c[1])));
        const R = levelRotation(yaw, pitch), [tx, ty] = this._tangents(this.frameW, this.frameH);
        let sx = 0, sy = 0, sz = 0, wsum = 0;
        count = 0;
        for (let k = 0; k < N_CELLS; k++) {
          if (this._isCovered(k) || !keep(this.lat[k])) continue;
          const x = this.dirs[3 * k], y = this.dirs[3 * k + 1], z = this.dirs[3 * k + 2];
          const cz = R[2] * x + R[5] * y + R[8] * z;
          if (cz > -1e-3) continue;
          const cx = R[0] * x + R[3] * y + R[6] * z, cy = R[1] * x + R[4] * y + R[7] * z;
          if (Math.abs(cx) <= tx * -cz && Math.abs(cy) <= ty * -cz) { sx += x * this.wts[k]; sy += y * this.wts[k]; sz += z * this.wts[k]; wsum += this.wts[k]; count++; }
        }
        area = wsum;
        if (wsum > 0) c = norm3([sx, sy, sz]);
      }
      if (count === 0 || area * CELL * CELL < this.sliverDeg * this.sliverDeg) { // a sliver of a cell or two: the edges of the photos around it will cover it
        const R = levelRotation(Math.atan2(c[0], -c[2]), Math.asin(c[1])), [tx, ty] = this._tangents(this.frameW, this.frameH);
        for (let k = 0; k < N_CELLS; k++) {
          const x = this.dirs[3 * k], y = this.dirs[3 * k + 1], z = this.dirs[3 * k + 2];
          const cz = R[2] * x + R[5] * y + R[8] * z;
          if (cz > -1e-3) continue;
          if (Math.abs(R[0] * x + R[3] * y + R[6] * z) <= tx * -cz && Math.abs(R[1] * x + R[4] * y + R[7] * z) <= ty * -cz) this.ignored[k] = 1;
        }
        this.ignored[best] = 1;
        continue;
      }
      let pitch = Math.asin(Math.max(-1, Math.min(1, c[1]))) / DEG, yaw = Math.atan2(c[0], -c[2]) / DEG;
      if (Math.abs(pitch) > 80) { pitch = Math.sign(pitch) * 90; yaw = aimYaw; } // straight up or down: the heading is wherever the phone points
      return { yaw: mod360(yaw), pitch };
    }
    return null;
  }

  /**
   * Where to point next, given where the phone points now (degrees). Returns { yaw, pitch, kind } or null when
   * everything is covered. kind is 'row' (continuing a ring), 'cap' (straight up or down) or 'gap'.
   */
  next(aimYaw = 0, aimPitch = 0) {
    const tag = (t, kind) => (t ? { ...t, kind: Math.abs(t.pitch) === 90 ? 'cap' : kind } : null);
    let t = tag(this._nextOnRow(0, aimYaw), 'row');
    if (t) return t;
    const up = this._nextRowPitch(1);
    if (up !== null) { t = tag(this._nextOnRow(up, aimYaw), 'row'); if (t) return t; }
    t = tag(this._nextGap((lat) => lat > 5, aimYaw, aimPitch), 'gap');
    if (t) return t;
    const down = this._nextRowPitch(-1);
    if (down !== null) { t = tag(this._nextOnRow(down, aimYaw), 'row'); if (t) return t; }
    t = tag(this._nextGap((lat) => lat < -5, aimYaw, aimPitch), 'gap');
    if (t) return t;
    return tag(this._nextGap(() => true, aimYaw, aimPitch), 'gap');
  }

  /** The shots still to come if every one were taken exactly where asked (for drawing the dots ahead). */
  preview(aimYaw = 0, aimPitch = 0, max = 90) {
    const c = this.clone(), out = [];
    let yaw = aimYaw, pitch = aimPitch;
    for (let n = 0; n < max; n++) {
      const t = c.next(yaw, pitch);
      if (!t) break;
      out.push(t);
      c.addShot(levelRotation(t.yaw * DEG, t.pitch * DEG), this.frameW, this.frameH);
      yaw = t.yaw; pitch = t.pitch;
    }
    return out;
  }
}
