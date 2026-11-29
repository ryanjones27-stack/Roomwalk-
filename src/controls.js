// Touch (and mouse) controls for walking: a floating stick on the left, drag-to-look on the
// right, tap-to-walk, and WASD / arrow keys on a computer.

const STICK_RADIUS = 52;

export class TouchControls {
  /**
   * @param {HTMLElement} el        element that receives pointer events (the canvas)
   * @param {HTMLElement} layer     positioned container where the stick graphic is drawn
   * @param {{onLook, onMove, onTap}} handlers
   */
  constructor(el, layer, handlers) {
    this.el = el;
    this.layer = layer;
    this.h = handlers;
    this.enabled = true;
    this.ptrs = new Map();
    this.stickId = null;
    this.keys = new Set();
    this.stickVec = [0, 0];
    this.base = document.createElement('div');
    this.base.className = 'stick';
    this.knob = document.createElement('div');
    this.knob.className = 'stick-knob';
    this.base.appendChild(this.knob);
    this.base.hidden = true;
    layer.appendChild(this.base);

    el.style.touchAction = 'none';
    this._d = (e) => this.down(e);
    this._m = (e) => this.move(e);
    this._u = (e) => this.up(e);
    this._kd = (e) => this.keyDown(e);
    this._ku = (e) => this.keyUp(e);
    el.addEventListener('pointerdown', this._d);
    el.addEventListener('pointermove', this._m);
    el.addEventListener('pointerup', this._u);
    el.addEventListener('pointercancel', this._u);
    window.addEventListener('keydown', this._kd);
    window.addEventListener('keyup', this._ku);
  }

  dispose() {
    const el = this.el;
    el.removeEventListener('pointerdown', this._d);
    el.removeEventListener('pointermove', this._m);
    el.removeEventListener('pointerup', this._u);
    el.removeEventListener('pointercancel', this._u);
    window.removeEventListener('keydown', this._kd);
    window.removeEventListener('keyup', this._ku);
    this.base.remove();
  }

  setEnabled(on) {
    this.enabled = on;
    if (!on) {
      this.ptrs.clear();
      this.stickId = null;
      this.base.hidden = true;
      this.stickVec = [0, 0];
      this.keys.clear();
    }
  }

  /** Combined movement from stick and keys: [strafe, forward], each -1..1. */
  moveVector() {
    let x = this.stickVec[0], y = this.stickVec[1];
    const k = this.keys;
    if (k.has('w') || k.has('arrowup')) y += 1;
    if (k.has('s') || k.has('arrowdown')) y -= 1;
    if (k.has('d')) x += 1;
    if (k.has('a')) x -= 1;
    const m = Math.hypot(x, y);
    return m > 1 ? [x / m, y / m] : [x, y];
  }

  /** Turn from keys (radians per second multiplier). */
  keyTurn() {
    let t = 0;
    if (this.keys.has('arrowleft') || this.keys.has('q')) t -= 1;
    if (this.keys.has('arrowright') || this.keys.has('e')) t += 1;
    return t;
  }

  down(e) {
    if (!this.enabled) return;
    this.el.setPointerCapture(e.pointerId);
    const rect = this.el.getBoundingClientRect();
    const left = e.clientX - rect.left < rect.width * 0.45;
    const role = left && this.stickId === null ? 'stick' : 'look';
    const p = { id: e.pointerId, role, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, t0: performance.now(), moved: 0 };
    this.ptrs.set(e.pointerId, p);
    if (role === 'stick') {
      this.stickId = e.pointerId;
      this.base.hidden = false;
      this.base.style.left = e.clientX - rect.left + 'px';
      this.base.style.top = e.clientY - rect.top + 'px';
      this.knob.style.transform = 'translate(-50%, -50%)';
    }
  }

  move(e) {
    if (!this.enabled) return;
    const p = this.ptrs.get(e.pointerId);
    if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    p.x = e.clientX; p.y = e.clientY;
    p.moved = Math.max(p.moved, Math.hypot(p.x - p.x0, p.y - p.y0));
    if (p.role === 'stick') {
      let vx = (p.x - p.x0) / STICK_RADIUS, vy = (p.y - p.y0) / STICK_RADIUS;
      const m = Math.hypot(vx, vy);
      if (m > 1) { vx /= m; vy /= m; }
      this.stickVec = [vx, -vy];
      this.knob.style.transform = `translate(calc(-50% + ${vx * STICK_RADIUS}px), calc(-50% + ${vy * STICK_RADIUS}px))`;
    } else {
      this.h.onLook(dx, dy);
    }
  }

  up(e) {
    const p = this.ptrs.get(e.pointerId);
    if (!p) return;
    this.ptrs.delete(e.pointerId);
    if (p.role === 'stick') {
      this.stickId = null;
      this.stickVec = [0, 0];
      this.base.hidden = true;
    } else if (p.moved < 10 && performance.now() - p.t0 < 350) {
      const rect = this.el.getBoundingClientRect();
      this.h.onTap(p.x - rect.left, p.y - rect.top);
    }
  }

  keyDown(e) {
    if (!this.enabled) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    this.keys.add(e.key.toLowerCase());
  }

  keyUp(e) {
    this.keys.delete(e.key.toLowerCase());
  }
}
