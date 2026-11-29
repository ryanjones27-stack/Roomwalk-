// Look around by moving the phone. The browser's DeviceOrientation angles are turned into a
// camera orientation with the W3C definition (see deviceToSceneMatrix), so no axis is guessed.
import * as THREE from 'three';
import { DEG, deviceToSceneMatrix } from './geom.js';

const Z = new THREE.Vector3(0, 0, 1);

export function quaternionFromMatrix3(m, out = new THREE.Quaternion()) {
  const m4 = new THREE.Matrix4().set(m[0], m[1], m[2], 0, m[3], m[4], m[5], 0, m[6], m[7], m[8], 0, 0, 0, 0, 1);
  return out.setFromRotationMatrix(m4);
}

/** Camera orientation for given angles and screen rotation (0, 90, 180, 270). */
export function cameraQuaternion(alpha, beta, gamma, screenAngle = 0, out = new THREE.Quaternion()) {
  quaternionFromMatrix3(deviceToSceneMatrix(alpha, beta, gamma), out);
  return out.multiply(new THREE.Quaternion().setFromAxisAngle(Z, -screenAngle * DEG));
}

/** Heading of a camera orientation, in radians, turning right = positive. Stable even when looking up or down. */
export function headingOf(q) {
  const f = new THREE.Vector3(0, 0, -1).applyQuaternion(q);
  if (Math.hypot(f.x, f.z) > 0.35) return Math.atan2(f.x, -f.z);
  const u = new THREE.Vector3(0, 1, 0).applyQuaternion(q);
  const s = f.y < 0 ? 1 : -1; // looking down: the top of the phone points ahead; looking up: behind
  return Math.atan2(s * u.x, -s * u.z);
}

export class MotionLook {
  static supported() {
    return typeof window !== 'undefined' && 'DeviceOrientationEvent' in window;
  }

  constructor() {
    this.active = false;
    this.have = false;
    this.target = new THREE.Quaternion();
    this.smooth = new THREE.Quaternion();
    this._h = null;
  }

  /** Resolves once the first reading arrives. Rejects with 'denied' or 'no-data'. */
  async start() {
    // iPhones must be asked, from a tap. Some other browsers define the same call without needing it,
    // so a refusal is not trusted on its own: listen anyway and decide from whether readings arrive.
    let permission = 'granted';
    const D = window.DeviceOrientationEvent;
    if (D && typeof D.requestPermission === 'function') {
      try { permission = await D.requestPermission(); } catch (e) { permission = 'error'; }
    }
    return new Promise((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        this.stop();
        reject(new Error(permission === 'denied' ? 'denied' : 'no-data'));
      }, 1800);
      this._h = (e) => {
        if (e.beta == null || e.gamma == null) return;
        const angle = screen.orientation && typeof screen.orientation.angle === 'number' ? screen.orientation.angle : window.orientation || 0;
        cameraQuaternion(e.alpha == null ? 0 : e.alpha, e.beta, e.gamma, angle, this.target);
        if (!this.have) { this.have = true; this.smooth.copy(this.target); }
        if (!settled) { settled = true; clearTimeout(timer); this.active = true; resolve(); }
      };
      window.addEventListener('deviceorientation', this._h);
    });
  }

  stop() {
    if (this._h) window.removeEventListener('deviceorientation', this._h);
    this._h = null;
    this.active = false;
    this.have = false;
  }

  /** Follow the latest reading with a little smoothing. */
  step(dt) {
    this.smooth.slerp(this.target, 1 - Math.exp(-dt * 30));
    return this.smooth;
  }
}
