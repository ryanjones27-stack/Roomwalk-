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
 * Build the room's real geometry from a room record.
 * Returns { ok, issues, pts, yFloor, yCeil, height, area, perimeter, edges }.
 * pts are [x, z] floor corners in metres relative to the camera; yFloor/yCeil are world heights.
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
  const dir = (x, y, z) => normalize3([x, y, z]);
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
