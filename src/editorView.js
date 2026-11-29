// The panorama as seen from the inside, with a centre crosshair and an overlay for the room outline.
import * as THREE from 'three';
import { DEG, clamp, dirFromYawPitch } from './geom.js';

const FOV_MIN = 18;
const FOV_MAX = 110;

export class EditorView {
  constructor(overlayCanvas) {
    this.overlay = overlayCanvas;
    this.octx = overlayCanvas.getContext('2d');
    this.yaw = 0;
    this.pitch = -0.45;
    this.fov = 72; // vertical field of view in degrees
    this.camera = new THREE.PerspectiveCamera(this.fov, 1, 0.1, 100);
    this.camera.rotation.order = 'YXZ';
    this.scene = new THREE.Scene();
    this.items = { lines: [], points: [] };
    this.crosshair = true;
    this._touch();
    this.onView = null;
    this.onTap = null;
    this.ptrs = new Map();
    this.lastDist = 0;
    this.multi = false;
    this._v = new THREE.Vector3();
  }

  attach(stage) {
    this.stage = stage;
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(10, 48, 32), stage.makeMaterial(THREE.BackSide));
    this.scene.add(this.mesh);
    const c = stage.canvas;
    c.style.touchAction = 'none';
    this._h = {
      down: (e) => this._down(e),
      move: (e) => this._move(e),
      up: (e) => this._up(e),
      wheel: (e) => this._wheel(e),
      key: (e) => this._key(e),
    };
    c.addEventListener('pointerdown', this._h.down);
    c.addEventListener('pointermove', this._h.move);
    c.addEventListener('pointerup', this._h.up);
    c.addEventListener('pointercancel', this._h.up);
    c.addEventListener('wheel', this._h.wheel, { passive: false });
    window.addEventListener('keydown', this._h.key);
    this._touch();
  }

  detach() {
    const c = this.stage.canvas;
    c.removeEventListener('pointerdown', this._h.down);
    c.removeEventListener('pointermove', this._h.move);
    c.removeEventListener('pointerup', this._h.up);
    c.removeEventListener('pointercancel', this._h.up);
    c.removeEventListener('wheel', this._h.wheel);
    window.removeEventListener('keydown', this._h.key);
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
    this.octx.clearRect(0, 0, this.overlay.width, this.overlay.height);
  }

  resize(w, h) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.overlay.width = Math.round(w * dpr);
    this.overlay.height = Math.round(h * dpr);
    this.octx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.camera.aspect = w / h;
    this._touch();
  }

  /* ---- public API ---- */
  centerDir() { return dirFromYawPitch(this.yaw, this.pitch); }

  lookAt(dir) {
    this.yaw = Math.atan2(dir[0], -dir[2]);
    this.pitch = Math.asin(clamp(dir[1], -1, 1));
    this._clampPitch();
    this._touch();
    this._notify();
  }

  setItems(items) {
    this.items = { lines: items.lines || [], points: items.points || [] };
    this._touch();
  }

  requestDraw() { this._touch(); }

  /** Direction under a screen position (CSS px relative to the canvas). */
  rayDirAt(x, y) {
    this._sync();
    const ndc = new THREE.Vector3((x / this.stage.width) * 2 - 1, -(y / this.stage.height) * 2 + 1, 0.5);
    ndc.unproject(this.camera).normalize();
    return [ndc.x, ndc.y, ndc.z];
  }

  project(d) {
    const v = this._v.set(d[0], d[1], d[2]).multiplyScalar(10).applyMatrix4(this.camera.matrixWorldInverse);
    if (v.z > -0.01) return null; // behind the camera
    v.applyMatrix4(this.camera.projectionMatrix);
    return [(v.x * 0.5 + 0.5) * this.stage.width, (-v.y * 0.5 + 0.5) * this.stage.height];
  }

  /* ---- input ---- */
  _down(e) {
    this.stage.canvas.setPointerCapture(e.pointerId);
    this.ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t0: performance.now(), moved: 0 });
    this.multi = this.ptrs.size > 1 || this.multi;
    if (this.ptrs.size === 2) this.lastDist = this._dist();
  }

  _move(e) {
    const p = this.ptrs.get(e.pointerId);
    if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    p.x = e.clientX; p.y = e.clientY;
    p.moved = Math.max(p.moved, Math.hypot(p.x - p.x0, p.y - p.y0));
    if (this.ptrs.size === 1) {
      const k = (this.fov * DEG) / this.stage.height;
      this.yaw -= dx * k;
      this.pitch += dy * k;
      this._clampPitch();
      this._touch();
      this._notify();
    } else if (this.ptrs.size === 2) {
      const d = this._dist();
      if (this.lastDist > 0 && d > 0) {
        this.fov = clamp(this.fov / (d / this.lastDist), FOV_MIN, FOV_MAX);
        this._touch();
      }
      this.lastDist = d;
    }
  }

  _up(e) {
    const p = this.ptrs.get(e.pointerId);
    this.ptrs.delete(e.pointerId);
    this.lastDist = 0;
    if (p && !this.multi && p.moved < 8 && performance.now() - p.t0 < 350 && this.onTap) {
      const r = this.stage.canvas.getBoundingClientRect();
      this.onTap(p.x - r.left, p.y - r.top);
    }
    if (this.ptrs.size === 0) this.multi = false;
  }

  _wheel(e) {
    e.preventDefault();
    this.fov = clamp(this.fov * Math.exp(e.deltaY * 0.0012), FOV_MIN, FOV_MAX);
    this._touch();
  }

  _key(e) {
    const step = (this.fov * DEG) * 0.08;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (e.key === 'ArrowLeft') this.yaw -= step;
    else if (e.key === 'ArrowRight') this.yaw += step;
    else if (e.key === 'ArrowUp') this.pitch += step;
    else if (e.key === 'ArrowDown') this.pitch -= step;
    else return;
    this._clampPitch();
    this._touch();
    this._notify();
  }

  _dist() {
    const a = [...this.ptrs.values()];
    return a.length < 2 ? 0 : Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y);
  }

  _clampPitch() {
    this.pitch = clamp(this.pitch, -89 * DEG, 89 * DEG);
    if (this.yaw > Math.PI) this.yaw -= 2 * Math.PI;
    if (this.yaw < -Math.PI) this.yaw += 2 * Math.PI;
  }

  _touch() {
    this.dirty = true;
    if (this.stage) this.stage.invalidate();
  }

  _notify() { if (this.onView) this.onView(this.centerDir()); }

  /* ---- frame ---- */
  _sync() {
    this.camera.rotation.set(this.pitch, -this.yaw, 0);
    this.camera.fov = this.fov;
    this.camera.updateProjectionMatrix();
    this.camera.updateMatrixWorld(true);
  }

  update() {}

  render(renderer) {
    this._sync();
    renderer.render(this.scene, this.camera);
    if (this.dirty) {
      this.dirty = false;
      this._drawOverlay();
    }
  }

  _drawOverlay() {
    const ctx = this.octx;
    const W = this.stage.width, H = this.stage.height;
    ctx.clearRect(0, 0, W, H);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    for (const ln of this.items.lines) {
      const paths = [];
      let cur = null;
      for (const d of ln.pts) {
        const p = d ? this.project(d) : null;
        if (!p) { cur = null; continue; }
        if (!cur) { cur = []; paths.push(cur); }
        cur.push(p);
      }
      const stroke = (width, color, dash) => {
        ctx.lineWidth = width;
        ctx.strokeStyle = color;
        ctx.setLineDash(dash || []);
        for (const path of paths) {
          if (path.length < 2) continue;
          ctx.beginPath();
          ctx.moveTo(path[0][0], path[0][1]);
          for (let i = 1; i < path.length; i++) ctx.lineTo(path[i][0], path[i][1]);
          ctx.stroke();
        }
      };
      stroke((ln.width || 2) + 2.5, 'rgba(0,0,0,0.55)', ln.dash);
      stroke(ln.width || 2, ln.color, ln.dash);
    }
    ctx.setLineDash([]);

    for (const pt of this.items.points) {
      const p = this.project(pt.dir);
      if (!p || p[0] < -30 || p[0] > W + 30 || p[1] < -30 || p[1] > H + 30) continue;
      const r = pt.selected ? 14 : 11;
      ctx.beginPath();
      ctx.arc(p[0], p[1], r + 2, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0,0,0,0.55)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(p[0], p[1], r, 0, Math.PI * 2);
      ctx.fillStyle = pt.color || '#ffc857';
      ctx.fill();
      if (pt.selected) {
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = '#fff';
        ctx.stroke();
      }
      if (pt.label) {
        ctx.fillStyle = '#10130f';
        ctx.font = '700 12px "Space Grotesk", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pt.label, p[0], p[1] + 0.5);
      }
    }

    if (this.crosshair) {
      const cx = W / 2, cy = H / 2;
      const draw = (w, color) => {
        ctx.lineWidth = w;
        ctx.strokeStyle = color;
        ctx.beginPath();
        ctx.arc(cx, cy, 15, 0, Math.PI * 2);
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          ctx.moveTo(cx + dx * 8, cy + dy * 8);
          ctx.lineTo(cx + dx * 26, cy + dy * 26);
        }
        ctx.stroke();
      };
      draw(4, 'rgba(0,0,0,0.6)');
      draw(1.75, '#ffffff');
    }
  }
}
