// Live capture of a 360° photo: the camera preview, the phone's motion sensors, a ring of aiming dots,
// and automatic shots when the phone is aimed at a dot and held still. The shots are then stitched
// (see stitch.js) into one panorama.
import * as THREE from 'three';
import { DEG, clamp, dirFromYawPitch } from './geom.js';
import { MotionLook, headingOf } from './motion.js';
import { planTargets, stitchFrames } from './stitch.js';

const CAP_LONG = 1280; // long side, in pixels, of each stored shot
const AIM_TOL_DEG = 7; // how close to a dot counts as aimed at it
const DWELL_S = 0.45; // how long aimed and steady before the shot is taken
const STEADY_DEG_PER_S = 5; // slower than this counts as holding still
const ASSUMED_LONG_FOV = 70; // typical phone camera, used only to place the dots on screen and plan overlap
const ASSUMED_SHORT_FOV = 44;
const AXIS_Y = new THREE.Vector3(0, 1, 0);

export class Capture {
  /** Camera and motion sensors are both needed. */
  static supported() {
    return typeof navigator !== 'undefined' && !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia) && MotionLook.supported();
  }

  /**
   * @param {HTMLVideoElement} video  shows the camera
   * @param {HTMLCanvasElement} overlay  drawn over the video: dots, reticle, arrows
   * @param {{onUpdate?: Function, onShot?: Function}} hooks
   */
  constructor(video, overlay, hooks = {}) {
    this.video = video;
    this.overlay = overlay;
    this.ctx = overlay.getContext('2d');
    this.hooks = hooks;
    this.targets = [];
    this.frames = [];
    this.q = new THREE.Quaternion(); // camera orientation in the capture frame (heading 0 = where you started)
    this.qOff = new THREE.Quaternion();
    this.history = [];
    this.dwell = 0;
    this.flash = 0;
    this.running = false;
    this.motion = null;
    this.stream = null;
    this.wakeLock = null;
    this.speed = 0;
    this.aimDeg = 180;
    this.nextIndex = -1;
    this._raf = 0;
    this._last = 0;
    this._grab = document.createElement('canvas');
    this._v = new THREE.Vector3();
    this._qi = new THREE.Quaternion();
  }

  /** Ask for the sensors and the camera. Rejects with an Error whose message is 'denied', 'no-data', 'camera-denied' or 'no-camera'. */
  async start() {
    this.motion = new MotionLook();
    await this.motion.start(); // 'denied' or 'no-data'
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 }, frameRate: { ideal: 30 } },
      });
    } catch (e) {
      this.motion.stop();
      throw new Error(e && (e.name === 'NotAllowedError' || e.name === 'SecurityError') ? 'camera-denied' : 'no-camera');
    }
    this.video.srcObject = this.stream;
    this.video.muted = true;
    this.video.playsInline = true;
    try { await this.video.play(); } catch (e) { /* autoplay can still show frames */ }
    // a camera that opens but gives no picture (in use elsewhere, or blocked) should be reported, not left black
    const t0 = performance.now();
    while (!(this.video.videoWidth > 0 && this.video.readyState >= 2)) {
      if (performance.now() - t0 > 4000) { this.stop(); throw new Error('no-camera'); }
      await new Promise((r) => setTimeout(r, 50));
    }

    // heading 0 is wherever the phone points now; the plan is built for the phone's current way up
    const portrait = (window.innerHeight || 1) >= (window.innerWidth || 1);
    const plan = planTargets(portrait ? { hfovDeg: ASSUMED_SHORT_FOV, vfovDeg: ASSUMED_LONG_FOV } : { hfovDeg: ASSUMED_LONG_FOV, vfovDeg: ASSUMED_SHORT_FOV });
    this.targets = plan.map((t) => ({ ...t, dir: new THREE.Vector3(...dirFromYawPitch(t.yaw * DEG, t.pitch * DEG)), done: false }));
    this.qOff.setFromAxisAngle(AXIS_Y, headingOf(this.motion.smooth));
    this.q.copy(this.qOff).multiply(this.motion.smooth);

    try { if (navigator.wakeLock) this.wakeLock = await navigator.wakeLock.request('screen'); } catch (e) { /* optional */ }
    this.resize();
    this.running = true;
    this._last = performance.now();
    this._raf = requestAnimationFrame((t) => this._tick(t));
    // If the page goes to the background (a call, another app, the screen locking) the phone stops the camera and may
    // restart its compass reference, so shots taken afterwards would not line up with the ones before. The owner decides what to do.
    this._onHide = () => { if (document.hidden && this.running && this.hooks.onInterrupted) this.hooks.onInterrupted(this); };
    document.addEventListener('visibilitychange', this._onHide);
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this._raf);
    if (this._onHide) { document.removeEventListener('visibilitychange', this._onHide); this._onHide = null; }
    if (this.stream) this.stream.getTracks().forEach((t) => t.stop());
    this.stream = null;
    if (this.video) this.video.srcObject = null;
    if (this.motion) this.motion.stop();
    if (this.wakeLock) { try { this.wakeLock.release(); } catch (e) { /* ignore */ } this.wakeLock = null; }
    this.ctx.clearRect(0, 0, this.overlay.width, this.overlay.height);
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = this.overlay.clientWidth || window.innerWidth, h = this.overlay.clientHeight || window.innerHeight;
    this.overlay.width = Math.round(w * dpr);
    this.overlay.height = Math.round(h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.W = w;
    this.H = h;
  }

  get count() { return this.frames.length; }
  get total() { return this.targets.length; }
  /** Enough to stitch something good: the whole ring around the horizon and a fair share of the rest. */
  get canFinish() {
    return this.frames.length >= 12 && this.targets.filter((t) => t.row === 0).every((t) => t.done);
  }
  get allDone() { return this.targets.length > 0 && this.targets.every((t) => t.done); }

  forward(out = new THREE.Vector3()) { return out.set(0, 0, -1).applyQuaternion(this.q); }

  /** One line telling the person what to do next. */
  hint() {
    if (this.allDone) return 'All shots taken. Tap Finish.';
    if (this.speed > STEADY_DEG_PER_S * 2.5) return 'Slow down a little.';
    if (this.nextIndex >= 0 && this.aimDeg < AIM_TOL_DEG) return 'Hold still…';
    return 'Aim at the amber dot and hold still.';
  }

  _tick(now) {
    if (!this.running) return;
    this._raf = requestAnimationFrame((t) => this._tick(t));
    const dt = Math.min(0.1, (now - this._last) / 1000 || 0);
    this._last = now;
    this.q.copy(this.qOff).multiply(this.motion.step(dt));

    // how fast is the phone turning, over the last quarter second?
    this.history.push({ t: now, q: this.q.clone() });
    while (this.history.length && now - this.history[0].t > 700) this.history.shift();
    const ref = this.history.find((h) => now - h.t <= 300 && now - h.t >= 200) || this.history[0];
    this.speed = ref && now - ref.t > 100 ? (ref.q.angleTo(this.q) / DEG) / ((now - ref.t) / 1000) : 99;

    // nearest dot still to do
    const fwd = this.forward(this._v);
    let best = -1, bestAng = 1e9;
    this.targets.forEach((t, i) => {
      if (t.done) return;
      const a = Math.acos(clamp(fwd.dot(t.dir), -1, 1));
      if (a < bestAng) { bestAng = a; best = i; }
    });
    this.nextIndex = best;
    this.aimDeg = best >= 0 ? bestAng / DEG : 180;

    const ready = best >= 0 && this.aimDeg < AIM_TOL_DEG && this.speed < STEADY_DEG_PER_S;
    this.dwell = ready ? this.dwell + dt : 0;
    if (ready && this.dwell >= DWELL_S) this._shoot(best);
    if (this.flash > 0) this.flash = Math.max(0, this.flash - dt * 5);
    this._draw(now);
    if (this.hooks.onUpdate) this.hooks.onUpdate(this);
  }

  _shoot(index) {
    const vw = this.video.videoWidth, vh = this.video.videoHeight;
    if (!vw || !vh) return;
    const s = Math.min(1, CAP_LONG / Math.max(vw, vh));
    const w = Math.round(vw * s), h = Math.round(vh * s);
    this._grab.width = w;
    this._grab.height = h;
    const g = this._grab.getContext('2d', { willReadFrequently: true });
    g.drawImage(this.video, 0, 0, w, h);
    const img = g.getImageData(0, 0, w, h);
    const q = this.q;
    this.frames.push({ w, h, data: img.data, q: [q.x, q.y, q.z, q.w] });
    this.targets[index].done = true;
    this.dwell = 0;
    this.flash = 1;
    try { if (navigator.vibrate) navigator.vibrate(25); } catch (e) { /* optional */ }
    if (this.hooks.onShot) this.hooks.onShot(this, index);
  }

  _draw(now) {
    const ctx = this.ctx, W = this.W, H = this.H;
    ctx.clearRect(0, 0, W, H);
    const f = (Math.max(W, H) / 2) / Math.tan((ASSUMED_LONG_FOV * DEG) / 2);
    const qi = this._qi.copy(this.q).invert();
    const v = this._v;
    const pulse = 1 + 0.12 * Math.sin(now / 180);
    const place = (t) => {
      v.copy(t.dir).applyQuaternion(qi);
      if (v.z > -0.05) return { vis: false, v: v.clone() };
      const x = W / 2 + (f * v.x) / -v.z, y = H / 2 - (f * v.y) / -v.z;
      return { vis: x > -20 && x < W + 20 && y > -20 && y < H + 20, x, y, v: v.clone() };
    };
    // finished dots first, then pending, then the next one on top
    this.targets.forEach((t, i) => {
      if (i === this.nextIndex) return;
      const p = place(t);
      if (!p.vis) return;
      if (t.done) {
        ctx.beginPath(); ctx.arc(p.x, p.y, 9, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(94, 214, 130, 0.9)'; ctx.fill();
        ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.stroke();
      } else {
        ctx.beginPath(); ctx.arc(p.x, p.y, 10, 0, Math.PI * 2);
        ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.stroke();
        ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(233,241,250,0.9)'; ctx.stroke();
      }
    });
    if (this.nextIndex >= 0) {
      const p = place(this.targets[this.nextIndex]);
      if (p.vis) {
        const r = 15 * pulse;
        ctx.beginPath(); ctx.arc(p.x, p.y, r + 3, 0, Math.PI * 2); ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fill();
        ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fillStyle = '#ffb74d'; ctx.fill();
      } else {
        // an arrow at the edge of the screen pointing toward the dot
        let ax = p.v.x, ay = p.v.y;
        if (Math.hypot(ax, ay) < 1e-3) ax = 1;
        const ang = Math.atan2(-ay, ax); // screen y points down
        const R = Math.min(W, H) * 0.38;
        const cx = W / 2 + Math.cos(ang) * R, cy = H / 2 + Math.sin(ang) * R;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(ang);
        ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(-10, -13); ctx.lineTo(-10, 13); ctx.closePath();
        ctx.fillStyle = '#ffb74d'; ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 3; ctx.stroke(); ctx.fill();
        ctx.restore();
      }
    }
    // reticle with a ring that fills while you hold still
    const cx = W / 2, cy = H / 2;
    ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,0,0,0.5)';
    ctx.beginPath(); ctx.arc(cx, cy, 22, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.9)';
    ctx.beginPath(); ctx.arc(cx, cy, 22, 0, Math.PI * 2); ctx.stroke();
    if (this.dwell > 0) {
      ctx.lineWidth = 5; ctx.strokeStyle = '#ffb74d';
      ctx.beginPath(); ctx.arc(cx, cy, 22, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(this.dwell / DWELL_S, 0, 1)); ctx.stroke();
    }
    if (this.flash > 0) { ctx.fillStyle = `rgba(255,255,255,${0.35 * this.flash})`; ctx.fillRect(0, 0, W, H); }
  }

  /** Stitch the shots into a panorama. Call after stop() so the phone is free to do the work. */
  async stitch(onProgress, opts = {}) {
    const frames = this.frames.map((f) => ({ w: f.w, h: f.h, data: f.data, q: f.q }));
    return stitchFrames(frames, { outW: 4096, outH: 2048, fovGuessDeg: ASSUMED_LONG_FOV, onProgress, ...opts });
  }
}
