// Walk-through and dollhouse views of the finished room.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { DEG, clamp } from './geom.js';
import { signedArea, pointInPolygon } from './room.js';
import { TouchControls } from './controls.js';
import { MotionLook, headingOf } from './motion.js';

const WALK_SPEED = 1.35; // metres per second
const WALL_RADIUS = 0.28; // how close you can get to a wall, in metres
const AXIS_Y = new THREE.Vector3(0, 1, 0);

function orientTri(p, a, b, c, wantY) {
  // returns indices ordered so the triangle's normal has the sign of wantY on the Y axis
  const ux = p[b * 3] - p[a * 3], uz = p[b * 3 + 2] - p[a * 3 + 2];
  const vx = p[c * 3] - p[a * 3], vz = p[c * 3 + 2] - p[a * 3 + 2];
  const ny = uz * vx - ux * vz;
  return ny * wantY >= 0 ? [a, b, c] : [a, c, b];
}

/** Walls, floor and ceiling as three meshes that all face into the room. */
export function buildRoomMeshes(geom, material) {
  const { pts, yFloor, yCeil } = geom;
  const n = pts.length;
  const s = Math.sign(signedArea(pts)) || 1;

  const wp = [], wi = [];
  for (let i = 0; i < n; i++) {
    const a = pts[i], b = pts[(i + 1) % n];
    const base = wp.length / 3;
    wp.push(a[0], yFloor, a[1], b[0], yFloor, b[1], b[0], yCeil, b[1], a[0], yCeil, a[1]);
    // triangle (0,1,2) has its normal along (-ez, 0, ex); that points into the room for counter-clockwise outlines
    if (s > 0) wi.push(base, base + 1, base + 2, base, base + 2, base + 3);
    else wi.push(base, base + 2, base + 1, base, base + 3, base + 2);
  }
  const wallGeo = new THREE.BufferGeometry();
  wallGeo.setAttribute('position', new THREE.Float32BufferAttribute(wp, 3));
  wallGeo.setIndex(wi);

  const tri = THREE.ShapeUtils.triangulateShape(pts.map((p) => new THREE.Vector2(p[0], p[1])), []);
  const flat = (y, wantY) => {
    const pos = [];
    for (const p of pts) pos.push(p[0], y, p[1]);
    const idx = [];
    for (const t of tri) idx.push(...orientTri(pos, t[0], t[1], t[2], wantY));
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    return g;
  };

  const walls = new THREE.Mesh(wallGeo, material);
  const floor = new THREE.Mesh(flat(yFloor, 1), material);
  const ceiling = new THREE.Mesh(flat(yCeil, -1), material);
  const group = new THREE.Group();
  group.add(walls, floor, ceiling);
  return { group, walls, floor, ceiling };
}

/** Keep a point at least r from every wall; returns null if it ended up outside. */
export function constrainToRoom(x, z, pts, r) {
  for (let it = 0; it < 4; it++) {
    let moved = false;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      const abx = b[0] - a[0], abz = b[1] - a[1];
      const len2 = abx * abx + abz * abz;
      const t = len2 > 0 ? clamp(((x - a[0]) * abx + (z - a[1]) * abz) / len2, 0, 1) : 0;
      const qx = a[0] + abx * t, qz = a[1] + abz * t;
      const dx = x - qx, dz = z - qz;
      const d = Math.hypot(dx, dz);
      if (d < r && d > 1e-6) {
        x = qx + (dx / d) * r;
        z = qz + (dz / d) * r;
        moved = true;
      }
    }
    if (!moved) break;
  }
  return pointInPolygon([x, z], pts) ? [x, z] : null;
}

export class WalkView {
  /**
   * @param {object} geom   result of buildGeometry()
   * @param {HTMLElement} stickLayer  container for the on-screen stick
   */
  constructor(geom, stickLayer) {
    this.geom = geom;
    this.stickLayer = stickLayer;
    this.mode = 'walk';
    this.x = 0;
    this.z = 0;
    this.yaw = 0;
    this.pitch = 0;
    this.target = null;
    this.camera = new THREE.PerspectiveCamera(80, 1, 0.05, 200);
    this.camera.rotation.order = 'YXZ';
    this.scene = new THREE.Scene();
    this.walkFov = 80;
    // look-around by moving the phone
    this.motion = null;
    this.motionOn = false;
    this.offsetYaw = 0; // turn added on top of the phone's own heading (drag to adjust)
    this.onMotion = null;
    this._qOff = new THREE.Quaternion();
  }

  attach(stage) {
    this.stage = stage;
    const mat = stage.makeMaterial(THREE.FrontSide);
    this.material = mat;
    this.meshes = buildRoomMeshes(this.geom, mat);
    this.scene.add(this.meshes.group);

    // "you are here" marker for the dollhouse
    const marker = new THREE.Group();
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.38, 20), new THREE.MeshBasicMaterial({ color: 0xffc857 }));
    cone.rotation.x = -Math.PI / 2; // tip points along -Z
    cone.position.z = -0.1;
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.26, 32), new THREE.MeshBasicMaterial({ color: 0xffc857, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = -0.15;
    marker.add(cone, ring);
    marker.visible = false;
    this.marker = marker;
    this.scene.add(marker);

    this.touch = new TouchControls(stage.canvas, this.stickLayer, {
      onLook: (dx, dy) => this.look(dx, dy),
      onMove: () => {},
      onTap: (x, y) => this.tapAt(x, y),
    });
    this.orbit = new OrbitControls(this.camera, stage.canvas);
    this.orbit.enabled = false;
    this.orbit.enableDamping = true;
    this.orbit.dampingFactor = 0.1;
    this.orbit.screenSpacePanning = true;
    this.orbit.maxPolarAngle = Math.PI * 0.495;
    this.reset();
  }

  detach() {
    this._leaveMotion();
    if (this.touch) this.touch.dispose();
    if (this.orbit) this.orbit.dispose();
    this.meshes.walls.geometry.dispose();
    this.meshes.floor.geometry.dispose();
    this.meshes.ceiling.geometry.dispose();
    this.material.dispose();
  }

  resize(w, h) {
    if (this.stage) this.stage.invalidate();
    this.camera.aspect = w / h;
    if (this.mode === 'walk') {
      this.walkFov = w / h < 1 ? 88 : 72;
      this.camera.fov = this.walkFov;
    }
    this.camera.updateProjectionMatrix();
  }

  reset() {
    this.x = 0; this.z = 0; this.target = null;
    if (this.motionOn) this.offsetYaw = -headingOf(this.motion.smooth); // face "forward" again, wherever the phone points
    else { this.yaw = 0; this.pitch = 0; }
    if (this.mode === 'walk') this._applyWalkCamera();
    if (this.stage) this.stage.invalidate();
  }

  setMode(mode) {
    if (mode === this.mode) return;
    this.mode = mode;
    this.stage.invalidate();
    const g = this.geom;
    if (mode === 'dollhouse') {
      if (this.motionOn) { this._leaveMotion(); if (this.onMotion) this.onMotion(false); }
      this.touch.setEnabled(false);
      this.orbit.enabled = true;
      this.meshes.ceiling.visible = false;
      this.marker.visible = true;
      this._fitDollhouse();
    } else {
      this.orbit.enabled = false;
      this.touch.setEnabled(true);
      this.meshes.ceiling.visible = true;
      this.marker.visible = false;
      this.camera.fov = this.walkFov;
      this.camera.updateProjectionMatrix();
      this._applyWalkCamera();
    }
  }

  /**
   * Frame the whole room from above. The camera looks along the room's long axis on a tall screen
   * (so the long side runs up the screen) and along the short axis on a wide one, then backs away
   * until all eight corners of the room's bounding box fit.
   */
  _fitDollhouse() {
    const g = this.geom;
    const n = g.pts.length;
    let mx = 0, mz = 0;
    for (const p of g.pts) { mx += p[0] / n; mz += p[1] / n; }
    let sxx = 0, szz = 0, sxz = 0;
    for (const p of g.pts) { sxx += (p[0] - mx) ** 2; szz += (p[1] - mz) ** 2; sxz += (p[0] - mx) * (p[1] - mz); }
    const theta = 0.5 * Math.atan2(2 * sxz, sxx - szz);
    const long = [Math.cos(theta), Math.sin(theta)];
    const short = [-long[1], long[0]];
    // centre of the room measured along its own axes, so a room at a diagonal is centred properly
    let smin = Infinity, smax = -Infinity, tmin = Infinity, tmax = -Infinity;
    for (const p of g.pts) {
      const s = (p[0] - mx) * long[0] + (p[1] - mz) * long[1], t = (p[0] - mx) * short[0] + (p[1] - mz) * short[1];
      smin = Math.min(smin, s); smax = Math.max(smax, s); tmin = Math.min(tmin, t); tmax = Math.max(tmax, t);
    }
    const sc = (smin + smax) / 2, tc = (tmin + tmax) / 2;
    const cx = mx + long[0] * sc + short[0] * tc, cz = mz + long[1] * sc + short[1] * tc;
    let along = this.camera.aspect < 1 ? long : short;
    if (along[1] < 0) along = [-along[0], -along[1]];
    const elev = 54 * DEG;
    const dir = new THREE.Vector3(along[0] * Math.cos(elev), Math.sin(elev), along[1] * Math.cos(elev));
    const target = new THREE.Vector3(cx, g.yFloor + (g.yCeil - g.yFloor) * 0.28, cz);
    this.camera.fov = 50;
    this.camera.updateProjectionMatrix();
    const fit = [];
    for (const p of g.pts) {
      fit.push(new THREE.Vector3(p[0], g.yFloor, p[1]));
      // the near walls are see-through from outside, so only the far wall tops need to fit on screen
      if ((p[0] - cx) * along[0] + (p[1] - cz) * along[1] <= 0.15) fit.push(new THREE.Vector3(p[0], g.yCeil, p[1]));
    }
    let dist = Math.max(smax - smin, tmax - tmin, 2) * 1.6;
    const v = new THREE.Vector3();
    for (let i = 0; i < 12; i++) {
      this.camera.position.copy(target).addScaledVector(dir, dist);
      this.camera.lookAt(target);
      this.camera.updateMatrixWorld(true);
      let m = 0;
      for (const c of fit) { v.copy(c).project(this.camera); m = Math.max(m, Math.abs(v.x), Math.abs(v.y)); }
      dist *= clamp(m / 0.84, 0.6, 1.6);
    }
    this.camera.position.copy(target).addScaledVector(dir, dist);
    this.camera.lookAt(target);
    this.orbit.target.copy(target);
    this.orbit.minDistance = dist * 0.35;
    this.orbit.maxDistance = dist * 2.2;
    this.marker.scale.setScalar(clamp(dist / 7, 0.8, 2.4));
    this.orbit.update();
  }

  look(dx, dy) {
    const k = ((this.camera.fov * DEG) / (this.stage.height || 600)) * 1.6;
    if (this.motionOn) {
      this.offsetYaw -= dx * k; // the phone sets up and down; dragging only turns
    } else {
      this.yaw -= dx * k;
      this.pitch = clamp(this.pitch + dy * k, -85 * DEG, 85 * DEG);
    }
    this.stage.invalidate();
  }

  /** Turn look-around-by-moving-the-phone on or off. Rejects with 'denied' or 'no-data' if the sensors are unusable. */
  async setMotion(on) {
    if (on === this.motionOn) return this.motionOn;
    if (on) {
      if (this.mode !== 'walk') throw new Error('not-walking');
      const m = new MotionLook();
      await m.start();
      this.motion = m;
      this.offsetYaw = this.yaw - headingOf(m.smooth); // keep facing the way you were facing
      this.motionOn = true;
    } else {
      this._leaveMotion();
    }
    this.stage.invalidate();
    if (this.onMotion) this.onMotion(this.motionOn);
    return this.motionOn;
  }

  _leaveMotion() {
    if (this.motion) this.motion.stop();
    this.motion = null;
    this.motionOn = false;
  }

  /** Walk toward the floor point under a screen position. */
  tapAt(px, py) {
    if (this.mode !== 'walk') return;
    this._applyWalkCamera();
    this.camera.updateMatrixWorld(true); // matrices otherwise refresh only when a frame is drawn
    const ndc = new THREE.Vector3((px / this.stage.width) * 2 - 1, -(py / this.stage.height) * 2 + 1, 0.5);
    ndc.unproject(this.camera);
    const origin = this.camera.position;
    const dir = ndc.sub(origin).normalize();
    if (dir.y > -0.02) return; // pointing at a wall, ceiling or the horizon
    const t = (this.geom.yFloor - origin.y) / dir.y;
    const hx = origin.x + dir.x * t, hz = origin.z + dir.z * t;
    const ok = constrainToRoom(hx, hz, this.geom.pts, WALL_RADIUS);
    if (ok) this.target = ok;
  }

  _applyWalkCamera() {
    this.camera.position.set(this.x, 0, this.z);
    if (!this.motionOn) this.camera.rotation.set(this.pitch, -this.yaw, 0);
  }

  update(dt) {
    if (this.mode === 'dollhouse') {
      if (this.orbit.update()) this.stage.invalidate();
      this.marker.position.set(this.x, this.geom.yFloor + 0.2, this.z);
      this.marker.rotation.set(0, -this.yaw, 0);
      return;
    }
    if (this.motionOn) {
      // the camera follows the phone; yaw and pitch are read back so walking goes where you look
      this._qOff.setFromAxisAngle(AXIS_Y, -this.offsetYaw);
      this.camera.quaternion.copy(this._qOff).multiply(this.motion.step(dt));
      this.yaw = headingOf(this.camera.quaternion);
      this.pitch = Math.asin(clamp(new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion).y, -1, 1));
      this.stage.invalidate();
    }
    const [mx, my] = this.touch.moveVector();
    const turn = this.touch.keyTurn();
    if (turn) {
      if (this.motionOn) this.offsetYaw += turn * 1.6 * dt;
      else this.yaw += turn * 1.6 * dt;
      this.stage.invalidate();
    }

    let vx = 0, vz = 0;
    if (mx || my) {
      this.target = null;
      const fx = Math.sin(this.yaw), fz = -Math.cos(this.yaw);
      const rx = Math.cos(this.yaw), rz = Math.sin(this.yaw);
      vx = (rx * mx + fx * my) * WALK_SPEED;
      vz = (rz * mx + fz * my) * WALK_SPEED;
    } else if (this.target) {
      const dx = this.target[0] - this.x, dz = this.target[1] - this.z;
      const d = Math.hypot(dx, dz);
      if (d < 0.06) this.target = null;
      else {
        const sp = Math.min(WALK_SPEED * 1.3, d / Math.max(dt, 1e-3));
        vx = (dx / d) * sp;
        vz = (dz / d) * sp;
      }
    }
    if (vx || vz) {
      this.stage.invalidate();
      const nx = this.x + vx * dt, nz = this.z + vz * dt;
      const ok = constrainToRoom(nx, nz, this.geom.pts, WALL_RADIUS);
      if (ok) { this.x = ok[0]; this.z = ok[1]; } else this.target = null;
    }
    this._applyWalkCamera();
  }

  render(renderer) {
    renderer.render(this.scene, this.camera);
  }
}
