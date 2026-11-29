// An independent, analytic reference room used only by tests.
// It renders a 360 photo of a box-shaped room and perspective views of the same room,
// without using any Roomwalk code except the shared direction convention.
import { dirFromUV, dirFromYawPitch } from '../src/geom.js';

// Room box in camera-relative metres. The camera is at the origin, 1.5 m above the floor.
export const ROOM = { xmin: -2.9, xmax: 2.1, zmin: -1.5, zmax: 2.1, ymin: -1.5, ymax: 1.1 };

const mod = (a, m) => ((a % m) + m) % m;
const inRect = (u, v, u0, u1, v0, v1) => u >= u0 && u <= u1 && v >= v0 && v <= v1;

function grid(u, v, c, step = 0.5, w = 0.012) {
  if (mod(u, step) < w || mod(v, step) < w) return [c[0] * 0.75, c[1] * 0.75, c[2] * 0.75];
  return c;
}

function shade(face, p) {
  if (face === 'px') {
    const u = p[2], h = p[1] - ROOM.ymin;
    if (h < 0.12) return [70, 50, 35];
    if (inRect(u, h, -0.4, 0.9, 0.9, 2.0)) return Math.abs(u - 0.25) < 0.025 || Math.abs(h - 1.45) < 0.025 ? [250, 250, 250] : [225, 240, 255];
    return grid(u, h, [120, 170, 210]);
  }
  if (face === 'nx') {
    const u = p[2], h = p[1] - ROOM.ymin;
    if (h < 0.12) return [70, 50, 35];
    if (inRect(u, h, 0.3, 1.2, 0, 2.05)) return Math.hypot(u - 1.05, h - 1.0) < 0.05 ? [230, 200, 80] : [90, 60, 40];
    if (inRect(u, h, -1.2, -0.4, 1.2, 1.9)) return inRect(u, h, -1.15, -0.45, 1.25, 1.85) ? [200, 60, 60] : [250, 250, 250];
    return grid(u, h, [230, 215, 170]);
  }
  if (face === 'nz') {
    const u = p[0], h = p[1] - ROOM.ymin;
    if (h < 0.12) return [70, 50, 35];
    if (inRect(u, h, -1.2, 0.2, 1.0, 2.0)) return mod(u + h, 0.24) < 0.12 ? [40, 60, 160] : [245, 245, 245];
    return grid(u, h, [170, 210, 170]);
  }
  if (face === 'pz') {
    const u = p[0], h = p[1] - ROOM.ymin;
    if (h < 0.12) return [70, 50, 35];
    if (inRect(u, h, -2.4, -1.4, 1.0, 2.0) || inRect(u, h, 0.4, 1.4, 1.0, 2.0)) return [225, 240, 255];
    return grid(u, h, [225, 170, 150]);
  }
  if (face === 'floor') {
    const x = p[0], z = p[2];
    if (inRect(x, z, -1.5, 0.5, -0.5, 1.2)) return inRect(x, z, -1.4, 0.4, -0.4, 1.1) ? [150, 40, 60] : [240, 220, 180];
    const plank = Math.floor(z / 0.15);
    const joint = mod(z, 0.15) < 0.006 || mod(x + (plank % 2) * 0.6, 1.2) < 0.006;
    const t = 0.92 + 0.08 * (plank % 3);
    return joint ? [60, 40, 25] : [150 * t, 110 * t, 70 * t];
  }
  // ceiling
  const x = p[0], z = p[2];
  if (inRect(x, z, -0.5, 0.5, 0, 0.8)) return [255, 255, 220];
  return grid(x, z, [240, 240, 235], 0.6, 0.01);
}

/** Cast a ray from `o` along `d` inside the box; returns [r, g, b]. */
export function castRay(o, d) {
  let t = Infinity, face = '';
  const test = (tt, f) => { if (tt > 1e-9 && tt < t) { t = tt; face = f; } };
  if (d[0] > 1e-12) test((ROOM.xmax - o[0]) / d[0], 'px'); else if (d[0] < -1e-12) test((ROOM.xmin - o[0]) / d[0], 'nx');
  if (d[1] > 1e-12) test((ROOM.ymax - o[1]) / d[1], 'ceil'); else if (d[1] < -1e-12) test((ROOM.ymin - o[1]) / d[1], 'floor');
  if (d[2] > 1e-12) test((ROOM.zmax - o[2]) / d[2], 'pz'); else if (d[2] < -1e-12) test((ROOM.zmin - o[2]) / d[2], 'nz');
  const p = [o[0] + d[0] * t, o[1] + d[1] * t, o[2] + d[2] * t];
  return shade(face, p);
}

/** A full 360 photo taken from the origin, as a canvas. ss = samples per axis per pixel. */
export function renderPano(w, h, ss = 1) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(w, h);
  const o = [0, 0, 0];
  for (let j = 0; j < h; j++) {
    for (let i = 0; i < w; i++) {
      let r = 0, g = 0, b = 0;
      for (let sj = 0; sj < ss; sj++) {
        for (let si = 0; si < ss; si++) {
          const col = castRay(o, dirFromUV((i + (si + 0.5) / ss) / w, (j + (sj + 0.5) / ss) / h));
          r += col[0]; g += col[1]; b += col[2];
        }
      }
      const k = (j * w + i) * 4, n = ss * ss;
      img.data[k] = r / n; img.data[k + 1] = g / n; img.data[k + 2] = b / n; img.data[k + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

/** A perspective view from any spot inside the room: the ground truth to compare renders against. */
export function renderView({ pos = [0, 0, 0], yaw = 0, pitch = 0, fovV = 80, w = 200, h = 350, ss = 2 }) {
  const f = dirFromYawPitch(yaw, pitch);
  const right = [Math.cos(yaw), 0, Math.sin(yaw)];
  const up = [right[1] * f[2] - right[2] * f[1], right[2] * f[0] - right[0] * f[2], right[0] * f[1] - right[1] * f[0]];
  const th = Math.tan((fovV * Math.PI) / 360), aspect = w / h;
  const out = new Uint8ClampedArray(w * h * 4);
  for (let j = 0; j < h; j++) {
    for (let i = 0; i < w; i++) {
      let r = 0, g = 0, b = 0;
      for (let sj = 0; sj < ss; sj++) {
        for (let si = 0; si < ss; si++) {
          const sx = (2 * (i + (si + 0.5) / ss) / w - 1) * th * aspect;
          const sy = (1 - 2 * (j + (sj + 0.5) / ss) / h) * th;
          const d = [f[0] + right[0] * sx + up[0] * sy, f[1] + right[1] * sx + up[1] * sy, f[2] + right[2] * sx + up[2] * sy];
          const n = Math.hypot(d[0], d[1], d[2]);
          const col = castRay(pos, [d[0] / n, d[1] / n, d[2] / n]);
          r += col[0]; g += col[1]; b += col[2];
        }
      }
      const k = (j * w + i) * 4, n = ss * ss;
      out[k] = r / n; out[k + 1] = g / n; out[k + 2] = b / n; out[k + 3] = 255;
    }
  }
  return { data: out, width: w, height: h };
}

export function trueCorners() {
  const y = ROOM.ymin;
  return [[ROOM.xmin, ROOM.zmin], [ROOM.xmax, ROOM.zmin], [ROOM.xmax, ROOM.zmax], [ROOM.xmin, ROOM.zmax]].map(([x, z]) => {
    const n = Math.hypot(x, y, z);
    return [x / n, y / n, z / n];
  });
}

/** Camera-to-scene rotation (row-major) for a camera turned to yaw/pitch and rolled by `roll`, all in radians. */
export function cameraRotation(yaw, pitch, roll = 0) {
  const f = dirFromYawPitch(yaw, pitch);
  const right0 = [Math.cos(yaw), 0, Math.sin(yaw)];
  const up0 = [right0[1] * f[2] - right0[2] * f[1], right0[2] * f[0] - right0[0] * f[2], right0[0] * f[1] - right0[1] * f[0]];
  const c = Math.cos(roll), s = Math.sin(roll);
  const right = right0.map((v, i) => c * v + s * up0[i]);
  const up = up0.map((v, i) => -s * right0[i] + c * v);
  // columns are the camera's right, up and backward axes in the scene
  return Float64Array.of(right[0], up[0], -f[0], right[1], up[1], -f[1], right[2], up[2], -f[2]);
}

/** A photo from camera rotation R at position `pos` inside the analytic room. f is the focal length in pixels. */
export function renderFrame({ R, pos = [0, 0, 0], f, w, h }) {
  const out = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const cx = (x + 0.5 - w / 2) / f, cy = -(y + 0.5 - h / 2) / f;
      const d = [R[0] * cx + R[1] * cy - R[2], R[3] * cx + R[4] * cy - R[5], R[6] * cx + R[7] * cy - R[8]];
      const col = castRay(pos, d);
      const k = (y * w + x) * 4;
      out[k] = col[0]; out[k + 1] = col[1]; out[k + 2] = col[2]; out[k + 3] = 255;
    }
  }
  return out;
}
