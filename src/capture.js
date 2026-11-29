// Live capture of a 360° photo: the camera preview, the phone's motion sensors, a planner that keeps track of what the
// shots cover and asks for the next one where something is still missing, and automatic shots when the phone is aimed
// at the amber dot and held still. The shots are then stitched (see stitch.js) into one panorama.
import * as THREE from 'three';
import { DEG, clamp, dirFromYawPitch, yawPitchFromDir } from './geom.js';
import { MotionLook, headingOf } from './motion.js';
import { stitchFrames, quatToMat } from './stitch.js';
import { ShotPlanner } from './plan.js';

const CAP_LONG = 1024; // long side, in pixels, of each stored shot (the panorama has about 11 pixels per degree, so this loses nothing and keeps 50 shots light)
const AIM_TOL_DEG = 6; // how close to a dot counts as aimed at it
const DWELL_S = 0.45; // how long aimed and steady before the shot is taken
const STEADY_DEG_PER_S = 5; // slower than this counts as holding still
const ASSUMED_LONG_FOV = 70; // typical phone camera, used only to place the dots on screen and as the stitcher's first guess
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
    this.planner = null;
    this.target = null; // the dot to aim at: { yaw, pitch, kind, dir }
    this.upcoming = []; // the dots after it, if every shot went exactly where asked
    this.frames = [];
    this.shotDirs = []; // where each shot really pointed, for drawing the green dots
    this.cameraInfo = null;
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
    try { // what the camera reports about itself, kept for troubleshooting
      const tr = this.stream.getVideoTracks()[0], st = tr.getSettings ? tr.getSettings() : {}, caps = tr.getCapabilities ? tr.getCapabilities() : {};
      this.cameraInfo = { settings: { width: st.width, height: st.height, frameRate: st.frameRate, facingMode: st.facingMode, zoom: st.zoom, aspectRatio: st.aspectRatio }, capabilities: { zoom: caps.zoom, width: caps.width, height: caps.height } };
    } catch (e) { this.cameraInfo = null; }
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

    // heading 0 is wherever the phone points now; the planner is built for the shape of the picture the camera gives
    this.planner = new ShotPlanner({ frameW: this.video.videoWidth, frameH: this.video.videoHeight });
    this.qOff.setFromAxisAngle(AXIS_Y, headingOf(this.motion.smooth));
    this.q.copy(this.qOff).multiply(this.motion.smooth);
    this._planNext(0, 0);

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
  /** How many shots there will be if the rest go as asked (an estimate that firms up as the capture goes). */
  get total() { return this.frames.length + (this.target ? 1 + this.upcoming.length : 0); }
  /** Share of the sphere the shots cover so far (0..1). */
  get coverage() { return this.planner ? this.planner.coverage : 0; }
  /** Enough to stitch something good: the whole ring around the horizon and most of the rest. */
  get canFinish() {
    return this.frames.length >= 12 && (this.allDone || (this.planner.isRowComplete(0) && this.planner.coverage >= 0.8));
  }
  get allDone() { return !!this.planner && this.frames.length > 0 && !this.target; }

  forward(out = new THREE.Vector3()) { return out.set(0, 0, -1).applyQuaternion(this.q); }

  /** One line telling the person what to do next. */
  hint() {
    if (this.allDone) return 'All shots taken. Tap Finish.';
    if (this.speed > STEADY_DEG_PER_S * 2.5) return 'Slow down a little.';
    if (this.target && this.aimDeg < AIM_TOL_DEG) return 'Hold still…';
    if (this.target && this.target.kind === 'cap') return this.target.pitch > 0 ? 'Point the phone straight up at the ceiling.' : 'Point the phone straight down at the floor.';
    if (this.target && this.target.kind === 'gap') return 'Aim at the amber dot to fill a gap.';
    return 'Aim at the amber dot and hold still.';
  }

  /** Work out the next dot, from what the shots cover so far. */
  _planNext(aimYawDeg, aimPitchDeg) {
    const t = this.planner.next(aimYawDeg, aimPitchDeg);
    this.target = t ? { ...t, dir: new THREE.Vector3(...dirFromYawPitch(t.yaw * DEG, t.pitch * DEG)) } : null;
    this.upcoming = [];
    clearTimeout(this._previewTimer);
    if (t) {
      // the dots further ahead are only a guide; work them out a moment later so the shot itself is not held up
      this._previewTimer = setTimeout(() => {
        if (!this.running && this.frames.length) return;
        const list = this.planner.preview(aimYawDeg, aimPitchDeg, 70).slice(1);
        this.upcoming = list.map((u) => ({ ...u, dir: new THREE.Vector3(...dirFromYawPitch(u.yaw * DEG, u.pitch * DEG)) }));
      }, 30);
    }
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

    // how far is the phone from the dot?
    const fwd = this.forward(this._v);
    this.aimDeg = this.target ? Math.acos(clamp(fwd.dot(this.target.dir), -1, 1)) / DEG : 180;
    const ready = !!this.target && this.aimDeg < AIM_TOL_DEG && this.speed < STEADY_DEG_PER_S;
    this.dwell = ready ? this.dwell + dt : 0;
    if (ready && this.dwell >= DWELL_S) this._shoot();
    if (this.flash > 0) this.flash = Math.max(0, this.flash - dt * 5);
    this._draw(now);
    if (this.hooks.onUpdate) this.hooks.onUpdate(this);
  }

  _shoot() {
    const vw = this.video.videoWidth, vh = this.video.videoHeight;
    if (!vw || !vh) return;
    const s = Math.min(1, CAP_LONG / Math.max(vw, vh));
    const w = Math.round(vw * s), h = Math.round(vh * s);
    this._grab.width = w;
    this._grab.height = h;
    const g = this._grab.getContext('2d', { willReadFrequently: true });
    g.imageSmoothingQuality = 'high';
    g.drawImage(this.video, 0, 0, w, h);
    const img = g.getImageData(0, 0, w, h);
    const q = this.q;
    const target = this.target;
    this.frames.push({ w, h, data: img.data, q: [q.x, q.y, q.z, q.w], meta: { target: target && { yaw: target.yaw, pitch: target.pitch, kind: target.kind }, t: Date.now() } });
    const fwd = this.forward(new THREE.Vector3());
    this.shotDirs.push(fwd);
    this.planner.addShot(quatToMat([q.x, q.y, q.z, q.w]), w, h);
    const aim = yawPitchFromDir([fwd.x, fwd.y, fwd.z]);
    this._planNext(aim.yaw / DEG, aim.pitch / DEG);
    this.dwell = 0;
    this.flash = 1;
    try { if (navigator.vibrate) navigator.vibrate(25); } catch (e) { /* optional */ }
    if (this.hooks.onShot) this.hooks.onShot(this, this.frames.length - 1);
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
    // where the shots really pointed, then the dots ahead, then the one to aim at on top
    for (const d of this.shotDirs) {
      const p = place({ dir: d });
      if (!p.vis) continue;
      ctx.beginPath(); ctx.arc(p.x, p.y, 8, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(94, 214, 130, 0.9)'; ctx.fill();
      ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.stroke();
    }
    for (const u of this.upcoming) {
      const p = place(u);
      if (!p.vis) continue;
      ctx.beginPath(); ctx.arc(p.x, p.y, 9, 0, Math.PI * 2);
      ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.stroke();
      ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(233,241,250,0.9)'; ctx.stroke();
    }
    if (this.target) {
      const p = place(this.target);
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
