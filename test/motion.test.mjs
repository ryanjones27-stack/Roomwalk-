// Checks the phone-orientation math against the W3C definition and against the formula three.js has
// used for years (DeviceOrientationControls), which are derived independently.
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { deviceToSceneMatrix, DEG } from '../src/geom.js';
import { cameraQuaternion, headingOf } from '../src/motion.js';

const close = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} vs ${b}`);
const fwd = (q) => new THREE.Vector3(0, 0, -1).applyQuaternion(q);
const up = (q) => new THREE.Vector3(0, 1, 0).applyQuaternion(q);
const right = (q) => new THREE.Vector3(1, 0, 0).applyQuaternion(q);

// three.js's own recipe (r1xx DeviceOrientationControls), used here only as a second opinion
function threeRecipe(alpha, beta, gamma, orient = 0) {
  const q = new THREE.Quaternion();
  q.setFromEuler(new THREE.Euler(beta * DEG, alpha * DEG, -gamma * DEG, 'YXZ'));
  q.multiply(new THREE.Quaternion(-Math.sqrt(0.5), 0, 0, Math.sqrt(0.5)));
  q.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), -orient * DEG));
  return q;
}

// 1. Spot checks that follow directly from the definition
{
  let f = fwd(cameraQuaternion(0, 90, 0));
  close(f.x, 0, 1e-9, 'upright, alpha 0: x'); close(f.y, 0, 1e-9, 'y'); close(f.z, -1, 1e-9, 'looks along -z (north)');
  f = fwd(cameraQuaternion(0, 120, 0));
  close(f.y, Math.sin(30 * DEG), 1e-9, 'tilting the top back by 30 deg looks up 30 deg'); close(f.z, -Math.cos(30 * DEG), 1e-9, 'and still forward');
  f = fwd(cameraQuaternion(0, 60, 0));
  close(f.y, -Math.sin(30 * DEG), 1e-9, 'tilting the top forward looks down');
  f = fwd(cameraQuaternion(90, 90, 0));
  close(f.x, -1, 1e-9, 'alpha +90 (turning the phone left, counter-clockwise from above) looks left (-x)');
  f = fwd(cameraQuaternion(0, 0, 0)); // flat on a table, screen up: the back camera looks straight down
  close(f.y, -1, 1e-9, 'flat on a table the camera looks down');
  const u = up(cameraQuaternion(0, 0, 0));
  close(u.z, -1, 1e-9, 'and the top of the screen points north (-z)');
  const r = right(cameraQuaternion(0, 90, 0));
  close(r.x, 1, 1e-9, 'the right edge of the phone is east (+x)');
}

// 2. Agreement with the independent recipe over many random poses and screen rotations
{
  let worst = 0;
  for (let i = 0; i < 5000; i++) {
    const a = Math.random() * 360, b = Math.random() * 360 - 180, g = Math.random() * 180 - 90;
    const orient = [0, 90, 180, 270][i % 4];
    const q1 = cameraQuaternion(a, b, g, orient), q2 = threeRecipe(a, b, g, orient);
    for (const fn of [fwd, up, right]) worst = Math.max(worst, fn(q1).distanceTo(fn(q2)));
  }
  console.log('worst axis disagreement between the two derivations:', worst.toExponential(2));
  assert.ok(worst < 1e-9, 'the two derivations disagree');
}

// 3. Heading helper: matches the forward direction, and stays sensible looking straight down or up
{
  close(headingOf(cameraQuaternion(0, 90, 0)), 0, 1e-9, 'heading north');
  close(headingOf(cameraQuaternion(90, 90, 0)), -Math.PI / 2, 1e-9, 'heading west is -90 deg (turn right is positive)');
  close(headingOf(cameraQuaternion(-90, 90, 0)), Math.PI / 2, 1e-9, 'heading east is +90 deg');
  close(headingOf(cameraQuaternion(40, 0, 0)), -40 * DEG, 1e-9, 'flat on the table, top of the phone turned 40 deg left');
  close(headingOf(cameraQuaternion(40, 180, 0)), -40 * DEG, 1e-6, 'tipped right back (screen facing down): same heading by the same rule');
}

// 4. Rotation matrix is a proper rotation
{
  const m = deviceToSceneMatrix(33, 77, -12);
  const det = m[0] * (m[4] * m[8] - m[5] * m[7]) - m[1] * (m[3] * m[8] - m[5] * m[6]) + m[2] * (m[3] * m[7] - m[4] * m[6]);
  close(det, 1, 1e-12, 'determinant');
}
console.log('motion.test.mjs: all passed');
