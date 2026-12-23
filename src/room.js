// Room model: turns the corners a person marks on a 360 photo into real geometry.
//
// A "room" record stores only scale-free things so it can be rescaled later:
//   corners:   unit directions (world frame) from the camera to each floor corner, in walking order
//   ceilRatio: ceiling height above the camera, divided by camera height above the floor
//   camH:      camera height above the floor in metres (the one number that sets scale)
//   tilt:      {pitch, roll} horizon correction in degrees

import { normalize3 } from './geom.js';

export const DEFAULT_CAM_H = 1.5;
export const DEFAULT_CEIL_RATIO = 0.7;
const MIN_BELOW_HORIZON = 0.02; // sin(1.15 deg): a floor corner must be below the horizon

/** Where a ray from the camera hits the floor. Returns [x, z] or null if it points at or above the horizon. */
export function floorPointFromDir(d, camH = 1) {
  const n = normalize3(d);
  if (n[1] > -MIN_BELOW_HORIZON) return null;
  const t = camH / -n[1];
  return [n[0] * t, n[2] * t];
}

/**
 * Ceiling height (above the camera, as a multiple of camera height) from one aim at the
 * ceiling edge directly above a known floor corner. Only the aim's pitch is used, so a small
 * sideways error does not matter.
 */
export function ceilRatioFromAim(floorDir, aimDir) {
  const f = normalize3(floorDir);
  if (f[1] > -MIN_BELOW_HORIZON) return null;
  const a = normalize3(aimDir);
  const horiz = Math.hypot(a[0], a[2]);
  if (a[1] <= MIN_BELOW_HORIZON || horiz < 1e-6) return null;
  const r = Math.hypot(f[0], f[2]) / -f[1]; // horizontal distance to that corner when camH = 1
  return (r * a[1]) / horiz;
}

export function signedArea(pts) {
  let s = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x1, z1] = pts[i];
    const [x2, z2] = pts[(i + 1) % pts.length];
    s += x1 * z2 - x2 * z1;
  }
  return s / 2;
}

export function pointInPolygon(p, pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, zi] = pts[i];
    const [xj, zj] = pts[j];
    if (zi > p[1] !== zj > p[1] && p[0] < ((xj - xi) * (p[1] - zi)) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}

function segIntersect(a, b, c, d) {
  const o = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
  const o1 = o(a, b, c), o2 = o(a, b, d), o3 = o(c, d, a), o4 = o(c, d, b);
  return o1 * o2 < 0 && o3 * o4 < 0;
}

export function selfIntersects(pts) {
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const a = pts[i], b = pts[(i + 1) % n];
    for (let j = i + 1; j < n; j++) {
      if (j === i || (j + 1) % n === i || (i + 1) % n === j) continue; // neighbours share a corner
      const c = pts[j], d = pts[(j + 1) % n];
      if (segIntersect(a, b, c, d)) return true;
    }
  }
  return false;
}

export function wallLabel(i) {
  let s = '';
  let n = i;
  do {
    s = String.fromCharCode(65 + (n % 26)) + s;
    n = Math.floor(n / 26) - 1;
  } while (n >= 0);
  return s;
}

/**
 * The room's two main directions and how far apart its opposite walls are along each, for floor corners pts.
 * The main direction is the one most walls line up with (or square to). The distance along a direction is taken
 * between the middles of the walls that face along it, as a laser measure would read it, so a slightly skewed
 * wall or a cut corner does not inflate it. Returns { axes: [[ux, uz], [vx, vz]], spans: [su, sv] }.
 */
export function roomAxes(pts) {
  const n = pts.length;
  let c4 = 0, s4 = 0;
  for (let i = 0; i < n; i++) {
    const a = pts[i], b = pts[(i + 1) % n];
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    c4 += L * Math.cos(4 * ang); s4 += L * Math.sin(4 * ang);
  }
  const th = Math.atan2(s4, c4) / 4;
  const axes = [[Math.cos(th), Math.sin(th)], [-Math.sin(th), Math.cos(th)]];
  const spans = axes.map((u) => {
    let lo = Infinity, hi = -Infinity, plo = Infinity, phi = -Infinity;
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i + 1) % n];
      const pa = a[0] * u[0] + a[1] * u[1], pb = b[0] * u[0] + b[1] * u[1];
      plo = Math.min(plo, pa); phi = Math.max(phi, pa);
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (L < 1e-6) continue;
      // a wall faces along u when it runs within 30 degrees of square to it
      if (Math.abs((b[0] - a[0]) * u[0] + (b[1] - a[1]) * u[1]) / L > 0.5) continue;
      const m = (pa + pb) / 2;
      lo = Math.min(lo, m); hi = Math.max(hi, m);
    }
    return hi - lo > 0.3 ? hi - lo : phi - plo;
  });
  return { axes, spans };
}

/**
 * Build the room's real geometry from a room record.
 * Returns { ok, issues, pts, yFloor, yCeil, height, area, perimeter, edges, measured, warp, unwarp }.
 * pts are [x, z] floor corners in metres relative to the camera; yFloor/yCeil are world heights.
 * When room.measure holds the lengths of the longer and shorter sides ({ long, short } in metres), the floor plan is
 * stretched along the room's main directions to match them. warp is that 2 x 2 stretch [a, b, c, d] (x' = a x + b z,
 * z' = c x + d z) and unwarp its inverse, which takes a point of the room back to where it is in the photo.
 */
export function buildGeometry(room) {
  const camH = room.camH ?? DEFAULT_CAM_H;
  const ceilRatio = room.ceilRatio ?? DEFAULT_CEIL_RATIO;
  const issues = [];
  const out = { ok: false, issues, pts: [], yFloor: -camH, yCeil: ceilRatio * camH, height: camH * (1 + ceilRatio), area: 0, perimeter: 0, edges: [] };

  const corners = room.corners || [];
  if (corners.length < 3) {
    issues.push('Mark at least 3 floor corners.');
    return out;
  }

  const pts = [];
  for (const d of corners) {
    const p = floorPointFromDir(d, camH);
    if (!p) {
      issues.push('A corner is at or above the horizon. Floor corners must be below it.');
      return out;
    }
    pts.push(p);
  }

  // Drop a corner that sits almost on top of the previous one.
  const clean = [];
  for (const p of pts) {
    const q = clean[clean.length - 1];
    if (!q || Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.05) clean.push(p);
  }
  if (clean.length > 1 && Math.hypot(clean[0][0] - clean[clean.length - 1][0], clean[0][1] - clean[clean.length - 1][1]) <= 0.05) clean.pop();
  if (clean.length < 3) {
    issues.push('Some corners are on top of each other. Mark at least 3 separate corners.');
    return out;
  }

  if (selfIntersects(clean)) {
    issues.push('Two walls cross each other. Mark the corners in order around the room.');
    return out;
  }
  if (Math.abs(signedArea(clean)) < 0.5) {
    issues.push('The outline is almost flat. Check the corners.');
    return out;
  }
  if (!pointInPolygon([0, 0], clean)) {
    issues.push('The spot where the photo was taken has to be inside the outline.');
    return out;
  }

  out.warp = [1, 0, 0, 1];
  out.unwarp = [1, 0, 0, 1];
  out.measured = null;
  const m = room.measure;
  if (m && (m.long > 0 || m.short > 0)) {
    const { axes, spans } = roomAxes(clean);
    const longIdx = spans[0] >= spans[1] ? 0 : 1;
    const f = [1, 1];
    if (m.long > 0) f[longIdx] = m.long / spans[longIdx];
    if (m.short > 0) f[1 - longIdx] = m.short / spans[1 - longIdx];
    if (f.every((k) => isFinite(k) && k > 0.2 && k < 5)) {
      const [u, v] = axes;
      // warp = f0 u u^T + f1 v v^T (a stretch along u and v)
      const W = [f[0] * u[0] * u[0] + f[1] * v[0] * v[0], f[0] * u[0] * u[1] + f[1] * v[0] * v[1], 0, 0];
      W[2] = W[1]; W[3] = f[0] * u[1] * u[1] + f[1] * v[1] * v[1];
      out.warp = W;
      out.unwarp = [
        u[0] * u[0] / f[0] + v[0] * v[0] / f[1], u[0] * u[1] / f[0] + v[0] * v[1] / f[1],
        u[0] * u[1] / f[0] + v[0] * v[1] / f[1], u[1] * u[1] / f[0] + v[1] * v[1] / f[1],
      ];
      for (let i = 0; i < clean.length; i++) {
        const [x, z] = clean[i];
        clean[i] = [W[0] * x + W[1] * z, W[2] * x + W[3] * z];
      }
      out.measured = { long: spans[longIdx] * f[longIdx], short: spans[1 - longIdx] * f[1 - longIdx], axes, longIdx };
    } else {
      issues.push('The measured lengths are too far from the room as marked. Check them in Room settings.');
    }
  }

  out.pts = clean;
  out.area = Math.abs(signedArea(clean));
  out.edges = clean.map((a, i) => {
    const b = clean[(i + 1) % clean.length];
    return { label: wallLabel(i), a, b, length: Math.hypot(b[0] - a[0], b[1] - a[1]) };
  });
  out.perimeter = out.edges.reduce((s, e) => s + e.length, 0);
  out.ok = true;
  return out;
}

/** Set the scale so the room is `total` metres from floor to ceiling. Returns a new camH. */
export function camHForCeiling(ceilRatio, total) {
  return total / (1 + (ceilRatio ?? DEFAULT_CEIL_RATIO));
}

/** Points along the room outline as unit directions, for drawing over the photo. */
export function outlineDirs(geom, perEdge = 14) {
  if (!geom.pts.length) return { floor: [], ceil: [], verticals: [] };
  const n = geom.pts.length;
  const U = geom.unwarp || [1, 0, 0, 1]; // back to where the point is in the photo
  const dir = (x, y, z) => normalize3([U[0] * x + U[1] * z, y, U[2] * x + U[3] * z]);
  const ring = (y) => {
    const poly = [];
    for (let i = 0; i < n; i++) {
      const a = geom.pts[i], b = geom.pts[(i + 1) % n];
      for (let k = 0; k < perEdge; k++) {
        const t = k / perEdge;
        poly.push(dir(a[0] + (b[0] - a[0]) * t, y, a[1] + (b[1] - a[1]) * t));
      }
    }
    poly.push(poly[0]);
    return poly;
  };
  const verticals = geom.pts.map((p) => {
    const line = [];
    for (let k = 0; k <= 10; k++) {
      const t = k / 10;
      line.push(dir(p[0], geom.yFloor + (geom.yCeil - geom.yFloor) * t, p[1]));
    }
    return line;
  });
  return { floor: ring(geom.yFloor), ceil: ring(geom.yCeil), verticals };
}

/** Floor outline as an open polyline of directions while corners are still being placed. */
export function partialFloorDirs(corners, camH, perEdge = 14, close = false) {
  const pts = [];
  for (const d of corners) {
    const p = floorPointFromDir(d, camH);
    if (p) pts.push(p);
  }
  const out = [];
  const m = close ? pts.length : pts.length - 1;
  for (let i = 0; i < m; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    for (let k = 0; k <= perEdge; k++) {
      const t = k / perEdge;
      out.push(normalize3([a[0] + (b[0] - a[0]) * t, -camH, a[1] + (b[1] - a[1]) * t]));
    }
    out.push(null); // gap marker between segments
  }
  return out;
}
