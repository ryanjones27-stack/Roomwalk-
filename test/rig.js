// A virtual phone for tests: a camera that looks at a real panorama and motion-sensor readings that
// go with it, with the faults real sensors have (wobble, drift, a small tilt) and a camera whose field
// of view the app does not know. It is injected into the page, where it replaces getUserMedia.
import { cameraRotation } from './synth.js';
import { expSO3 } from '../src/stitch.js';
import { DEG } from '../src/geom.js';

const E2S_T = [1, 0, 0, 0, 0, -1, 0, 1, 0]; // transpose of the Earth-to-scene matrix
const mul = (a, b) => { const o = new Float64Array(9); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) o[i * 3 + j] = a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j]; return o; };

let seed = 99;
const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2 ** 32; };
const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-12)) * Math.cos(2 * Math.PI * rnd());

/** W3C alpha, beta, gamma (degrees) for a camera-to-scene rotation. */
export function anglesFor(C) {
  const R = mul(E2S_T, C);
  const sb = Math.max(-1, Math.min(1, R[7]));
  const cb = Math.sqrt(1 - sb * sb);
  let a, g;
  if (cb > 1e-4) { a = Math.atan2(-R[1], R[4]); g = Math.atan2(-R[6], R[8]); } else { g = 0; a = Math.atan2(R[3], R[0]); }
  return [a / DEG, Math.asin(sb) / DEG, g / DEG];
}

const rig = {
  world: null,
  cam: { w: 360, h: 640, fovLongDeg: 74 },
  pose: { yaw: 0, pitch: 0, roll: 0 },
  // the sensors: wobble, a slow drift, a small tilt, and a heading error that depends on where the phone points
  noise: { wobbleDeg: 0.3, driftDegPerS: 0.03, biasDeg: [0.4, 0.3], headingDeg: 4 },
  // the camera: auto exposure and white balance that follow what it looks at, and vignetting
  look: { exposure: 0.35, wb: 0.07, vignette: 0.25 },
  canvas: null,
  events: 0,
  timers: [],

  async loadWorld(url) {
    const bmp = await createImageBitmap(await (await fetch(url)).blob());
    const c = document.createElement('canvas'); c.width = bmp.width; c.height = bmp.height;
    const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(bmp, 0, 0);
    this.world = { w: c.width, h: c.height, data: x.getImageData(0, 0, c.width, c.height).data };
  },

  /** draw what the camera sees at the current pose into the stream's canvas */
  renderCamera() {
    if (!this.canvas || !this.world) return;
    const { w, h, fovLongDeg } = this.cam;
    const f = Math.max(w, h) / 2 / Math.tan((fovLongDeg * DEG) / 2);
    const C = cameraRotation(this.pose.yaw, this.pose.pitch, this.pose.roll);
    // exposure and white balance wander with where the camera points, as a phone's automatic ones do
    const yaw = this.pose.yaw, pitch = this.pose.pitch, L = this.look;
    const ev = Math.exp(L.exposure * (Math.sin(yaw * 1.7 + 0.6) * 0.8 + Math.sin(pitch * 2.1) * 0.5));
    const gr = ev * (1 + L.wb * Math.sin(yaw * 1.1 + 1.0)), gb = ev * (1 - L.wb * Math.sin(yaw * 1.3 + 2.0));
    const ctx = this.canvas.getContext('2d');
    const img = ctx.createImageData(w, h);
    const W = this.world.w, H = this.world.h, D = this.world.data;
    const rmax2 = (w / 2) ** 2 + (h / 2) ** 2;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const cx = (x + 0.5 - w / 2) / f, cy = -(y + 0.5 - h / 2) / f;
        const dx = C[0] * cx + C[1] * cy - C[2], dy = C[3] * cx + C[4] * cy - C[5], dz = C[6] * cx + C[7] * cy - C[8];
        const n = Math.hypot(dx, dy, dz);
        const u = Math.atan2(dx, -dz) / (2 * Math.PI) + 0.5, v = 0.5 - Math.asin(dy / n) / Math.PI;
        let px = u * W - 0.5, py = v * H - 0.5;
        py = Math.max(0, Math.min(H - 1.001, py));
        const x0 = Math.floor(px), y0 = Math.floor(py), fx = px - x0, fy = py - y0;
        const xa = ((x0 % W) + W) % W, xb = (xa + 1) % W, ya = y0, yb = Math.min(H - 1, y0 + 1);
        const o = (y * w + x) * 4;
        const vf = 1 - L.vignette * (((x + 0.5 - w / 2) ** 2 + (y + 0.5 - h / 2) ** 2) / rmax2);
        for (let k = 0; k < 3; k++) {
          const top = D[(ya * W + xa) * 4 + k] * (1 - fx) + D[(ya * W + xb) * 4 + k] * fx;
          const bot = D[(yb * W + xa) * 4 + k] * (1 - fx) + D[(yb * W + xb) * 4 + k] * fx;
          img.data[o + k] = (top * (1 - fy) + bot * fy) * vf * (k === 0 ? gr : k === 2 ? gb : ev);
        }
        img.data[o + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  },

  /** the stream the page's getUserMedia hands back */
  makeStream() {
    this.canvas = document.createElement('canvas');
    this.canvas.width = this.cam.w; this.canvas.height = this.cam.h;
    this.renderCamera();
    return this.canvas.captureStream(30);
  },

  /** what the phone's sensors report for the true pose */
  readSensors() {
    const t = (performance.now() - this.t0) / 1000;
    const C = cameraRotation(this.pose.yaw, this.pose.pitch, this.pose.roll);
    const wob = expSO3(gauss() * this.noise.wobbleDeg * DEG, gauss() * this.noise.wobbleDeg * DEG, gauss() * this.noise.wobbleDeg * DEG);
    // heading error that changes smoothly with where the phone points (a nearby radiator, say), plus a slow drift
    const hb = this.noise.headingDeg * (Math.sin(this.pose.yaw + 0.8) + 0.4 * Math.sin(2.3 * this.pose.yaw + 1.6));
    const drift = expSO3(0, (hb - this.noise.driftDegPerS * t) * DEG, 0);
    const bias = expSO3(this.noise.biasDeg[0] * DEG, 0, this.noise.biasDeg[1] * DEG);
    return anglesFor(mul(drift, mul(bias, mul(wob, C))));
  },

  start() {
    this.t0 = performance.now();
    this.timers.push(setInterval(() => {
      const [alpha, beta, gamma] = this.readSensors();
      this.events++;
      window.dispatchEvent(new DeviceOrientationEvent('deviceorientation', { alpha, beta, gamma, absolute: false }));
    }, 16));
    this.timers.push(setInterval(() => this.renderCamera(), 90));
  },

  stop() { this.timers.forEach(clearInterval); this.timers = []; },

  /** turn smoothly to a new pose (degrees in, milliseconds to take) */
  moveTo(yawDeg, pitchDeg, rollDeg, ms) {
    return new Promise((resolve) => {
      const from = { ...this.pose }, to = { yaw: yawDeg * DEG, pitch: pitchDeg * DEG, roll: rollDeg * DEG };
      let dy = to.yaw - from.yaw; while (dy > Math.PI) dy -= 2 * Math.PI; while (dy < -Math.PI) dy += 2 * Math.PI;
      const t0 = performance.now();
      const step = () => {
        const k = Math.min(1, (performance.now() - t0) / ms), e = k * k * (3 - 2 * k);
        this.pose = { yaw: from.yaw + dy * e, pitch: from.pitch + (to.pitch - from.pitch) * e, roll: from.roll + (to.roll - from.roll) * e };
        if (k < 1) setTimeout(step, 16); else resolve();
      };
      step();
    });
  },
};

window.__rig = rig;
