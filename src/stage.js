// Owns the single WebGL renderer, the shared panorama texture and the render loop.
import * as THREE from 'three';
import { PANO_VERT, PANO_FRAG } from './shaders.js';
import { tiltMatrix } from './geom.js';

export class Stage {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
    this.renderer.setClearColor(0x0b0d10, 1);
    this.dprCap = 2;
    this.view = null;
    this.running = false;
    this.last = 0;
    this.width = 0;
    this.height = 0;
    this.texture = null;
    this.uniforms = { uPano: { value: null }, uTilt: { value: new THREE.Matrix3() }, uWarp: { value: new THREE.Matrix3() } };
    this.setTilt(0, 0);
    this.onFrame = null;
    this.needsRender = true;

    canvas.addEventListener('webglcontextlost', (e) => e.preventDefault());
    canvas.addEventListener('webglcontextrestored', () => this.invalidate());
    this._loop = (t) => {
      if (!this.running) return;
      requestAnimationFrame(this._loop);
      const dt = Math.min(0.1, (t - this.last) / 1000 || 0);
      this.last = t;
      if (this.view) {
        this.view.update(dt);
        if (this.needsRender) {
          this.needsRender = false;
          this.view.render(this.renderer);
        }
      }
      if (this.onFrame) this.onFrame(dt);
    };
  }

  /** Ask for one more redraw. The loop draws only when something changed, to save battery. */
  invalidate() {
    this.needsRender = true;
  }

  makeMaterial(side = THREE.FrontSide) {
    return new THREE.ShaderMaterial({ vertexShader: PANO_VERT, fragmentShader: PANO_FRAG, uniforms: this.uniforms, side });
  }

  setPano(sourceCanvas) {
    if (this.texture) this.texture.dispose();
    const tex = new THREE.CanvasTexture(sourceCanvas);
    tex.flipY = false; // row 0 of the canvas is the top of the photo (v = 0)
    tex.colorSpace = THREE.NoColorSpace; // values pass straight through, as in the photo
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = true;
    tex.anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
    tex.needsUpdate = true;
    this.texture = tex;
    this.uniforms.uPano.value = tex;
    this.invalidate();
  }

  /** The floor-plan stretch to undo when looking up the photo: [a, b, c, d] with x' = a x + b z, z' = c x + d z. */
  setUnwarp(u = [1, 0, 0, 1]) {
    this.uniforms.uWarp.value.set(u[0], 0, u[1], 0, 1, 0, u[2], 0, u[3]);
    this.invalidate();
  }

  setTilt(pitchDeg, rollDeg) {
    this.uniforms.uTilt.value.set(...tiltMatrix(pitchDeg, rollDeg));
    this.invalidate();
  }

  setView(view) {
    if (this.view && this.view.detach) this.view.detach();
    this.view = view;
    if (view && view.attach) view.attach(this);
    this.invalidate();
    this.resize();
  }

  resize() {
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight;
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, this.dprCap);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    this.width = w;
    this.height = h;
    this.invalidate();
    if (this.view && this.view.resize) this.view.resize(w, h);
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.last = performance.now();
    requestAnimationFrame(this._loop);
  }

  stop() {
    this.running = false;
  }
}
