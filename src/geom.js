// Pure math helpers. No dependencies, so they run in Node tests and in the browser.
//
// Conventions used everywhere in Roomwalk:
//  - World frame: Y is up, the camera that took the 360 photo sits at the origin,
//    and yaw 0 looks along -Z. Positive yaw turns toward +X (to the right).
//  - Equirectangular image: u runs 0..1 left to right, v runs 0..1 top to bottom.
//    u = 0.5 is yaw 0, v = 0.5 is the horizon.
//  - 3x3 matrices are row-major arrays of 9 numbers.

export const DEG = Math.PI / 180;
export const TAU = Math.PI * 2;

export function dirFromUV(u, v) {
  const lon = (u - 0.5) * TAU;
  const lat = (0.5 - v) * Math.PI;
  const cl = Math.cos(lat);
  return [cl * Math.sin(lon), Math.sin(lat), -cl * Math.cos(lon)];
}

export function uvFromDir(x, y, z) {
  const n = Math.hypot(x, y, z) || 1;
  const lon = Math.atan2(x, -z);
  const lat = Math.asin(Math.max(-1, Math.min(1, y / n)));
  return [lon / TAU + 0.5, 0.5 - lat / Math.PI];
}

export function dirFromYawPitch(yaw, pitch) {
  const cp = Math.cos(pitch);
  return [cp * Math.sin(yaw), Math.sin(pitch), -cp * Math.cos(yaw)];
}

export function yawPitchFromDir(d) {
  const n = Math.hypot(d[0], d[1], d[2]) || 1;
  return { yaw: Math.atan2(d[0], -d[2]), pitch: Math.asin(Math.max(-1, Math.min(1, d[1] / n))) };
}

export function normalize3(v) {
  const n = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / n, v[1] / n, v[2] / n];
}

export function mul3(a, b) {
  const r = new Array(9);
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      r[i * 3 + j] = a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j];
    }
  }
  return r;
}

export function mulV3(m, v) {
  return [
    m[0] * v[0] + m[1] * v[1] + m[2] * v[2],
    m[3] * v[0] + m[4] * v[1] + m[5] * v[2],
    m[6] * v[0] + m[7] * v[1] + m[8] * v[2],
  ];
}

export function transpose3(m) {
  return [m[0], m[3], m[6], m[1], m[4], m[7], m[2], m[5], m[8]];
}

export function rotX(a) {
  const c = Math.cos(a), s = Math.sin(a);
  return [1, 0, 0, 0, c, -s, 0, s, c];
}

export function rotY(a) {
  const c = Math.cos(a), s = Math.sin(a);
  return [c, 0, s, 0, 1, 0, -s, 0, c];
}

export function rotZ(a) {
  const c = Math.cos(a), s = Math.sin(a);
  return [c, -s, 0, s, c, 0, 0, 0, 1];
}

/**
 * Horizon correction. Maps a world (gravity-aligned) direction to the direction
 * in the photo's own frame: dirImage = R * dirWorld.
 * pitch: lean toward/away from the yaw-0 direction. roll: lean sideways.
 */
export function tiltMatrix(pitchDeg = 0, rollDeg = 0) {
  return mul3(rotZ(rollDeg * DEG), rotX(pitchDeg * DEG));
}

export const IDENTITY3 = [1, 0, 0, 0, 1, 0, 0, 0, 1];

export function clamp(x, lo, hi) {
  return Math.min(hi, Math.max(lo, x));
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

// Earth frame (east, north, up) to the scene frame (x right, y up, north is -z).
const EARTH_TO_SCENE = [1, 0, 0, 0, 0, 1, 0, -1, 0];

/**
 * Camera orientation from a phone's DeviceOrientation angles, in degrees, following the W3C
 * definition: the device-to-Earth rotation is R = Rz(alpha) Rx(beta) Ry(gamma), where the device's
 * x axis points right along the screen, y up along the screen and z out of the screen. The back
 * camera looks along the device's -z, so the camera frame is the device frame.
 * Returns a row-major 3x3 whose columns are the camera's right, up and backward axes in the scene.
 */
export function deviceToSceneMatrix(alphaDeg, betaDeg, gammaDeg) {
  const R = mul3(rotZ(alphaDeg * DEG), mul3(rotX(betaDeg * DEG), rotY(gammaDeg * DEG)));
  return mul3(EARTH_TO_SCENE, R);
}
