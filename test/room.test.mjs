import assert from 'node:assert/strict';
import { dirFromUV, uvFromDir, dirFromYawPitch, yawPitchFromDir, tiltMatrix, mulV3, transpose3, normalize3 } from '../src/geom.js';
import { buildGeometry, ceilRatioFromAim, floorPointFromDir, camHForCeiling, outlineDirs, wallLabel, roomAxes } from '../src/room.js';

const close = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} vs ${b} (tol ${tol})`);

// 1. Mapping conventions
{
  const d0 = dirFromUV(0.5, 0.5);
  close(d0[0], 0, 1e-9, 'center x'); close(d0[1], 0, 1e-9, 'center y'); close(d0[2], -1, 1e-9, 'center looks -Z');
  const right = dirFromUV(0.75, 0.5); // 90 deg right of centre
  close(right[0], 1, 1e-9, 'u=0.75 is +X (right)');
  const up = dirFromUV(0.5, 0);
  close(up[1], 1, 1e-9, 'v=0 is straight up');
  for (let i = 0; i < 200; i++) {
    const u = Math.random(), v = 0.02 + Math.random() * 0.96;
    const [u2, v2] = uvFromDir(...dirFromUV(u, v));
    close(u2, u, 1e-9, 'u roundtrip'); close(v2, v, 1e-9, 'v roundtrip');
  }
  const yp = yawPitchFromDir(dirFromYawPitch(0.7, -0.4));
  close(yp.yaw, 0.7, 1e-9, 'yaw'); close(yp.pitch, -0.4, 1e-9, 'pitch');
  const R = tiltMatrix(3, -2);
  const back = mulV3(transpose3(R), mulV3(R, [0.3, 0.5, -0.8]));
  close(back[0], 0.3, 1e-9, 'tilt inverse x');
}

// 2. Rectangular room recovered from exact corner directions
{
  const camH = 1.5, W = 5.0, D = 3.6, H = 2.6;
  const off = [-0.4, 0.3]; // room centre relative to the camera
  const P = [[-W / 2, -D / 2], [W / 2, -D / 2], [W / 2, D / 2], [-W / 2, D / 2]].map(([x, z]) => [x + off[0], z + off[1]]);
  const corners = P.map(([x, z]) => normalize3([x, -camH, z]));
  const aim = normalize3([P[0][0], H - camH, P[0][1]]);
  const ceilRatio = ceilRatioFromAim(corners[0], aim);
  close(ceilRatio, (H - camH) / camH, 1e-9, 'ceil ratio');
  const g = buildGeometry({ corners, ceilRatio, camH });
  assert.ok(g.ok, g.issues.join(';'));
  const lens = g.edges.map((e) => e.length);
  close(lens[0], 5.0, 1e-9, 'wall A'); close(lens[1], 3.6, 1e-9, 'wall B'); close(lens[2], 5.0, 1e-9, 'wall C'); close(lens[3], 3.6, 1e-9, 'wall D');
  close(g.area, 18.0, 1e-9, 'area'); close(g.height, 2.6, 1e-9, 'height'); close(g.yFloor, -1.5, 1e-12, 'floor y'); close(g.yCeil, 1.1, 1e-9, 'ceil y');
  // rescale by one known ceiling height
  const camH2 = camHForCeiling(ceilRatio, 2.4);
  const g2 = buildGeometry({ corners, ceilRatio, camH: camH2 });
  close(g2.height, 2.4, 1e-9, 'rescaled height');
  close(g2.edges[0].length / g2.edges[1].length, 5.0 / 3.6, 1e-9, 'proportions kept');
  const o = outlineDirs(g, 8);
  assert.equal(o.verticals.length, 4); assert.equal(o.floor.length, 4 * 8 + 1);
}

// 3. Noise tolerance: 0.3 deg of error on every corner and on the ceiling aim
{
  const camH = 1.5, W = 4.2, D = 3.1, H = 2.5;
  const P = [[-W / 2, -D / 2], [W / 2, -D / 2], [W / 2, D / 2], [-W / 2, D / 2]];
  let worst = 0;
  for (let trial = 0; trial < 300; trial++) {
    const jitter = (d) => {
      const { yaw, pitch } = yawPitchFromDir(d);
      const e = () => ((Math.random() - 0.5) * 2 * 0.3 * Math.PI) / 180;
      return dirFromYawPitch(yaw + e(), pitch + e());
    };
    const corners = P.map(([x, z]) => jitter(normalize3([x, -camH, z])));
    const aim = jitter(normalize3([P[0][0], H - camH, P[0][1]]));
    const ratio = ceilRatioFromAim(corners[0], aim);
    const g = buildGeometry({ corners, ceilRatio: ratio, camH });
    assert.ok(g.ok);
    const err = Math.max(Math.abs(g.edges[0].length - W) / W, Math.abs(g.edges[1].length - D) / D, Math.abs(g.height - H) / H);
    worst = Math.max(worst, err);
  }
  console.log('worst relative error with 0.3 deg noise:', (worst * 100).toFixed(1) + '%');
  assert.ok(worst < 0.08, 'noise error too large');
}

// 4. Invalid input is reported, not crashed on
{
  const camH = 1.5;
  const sq = [[-2, -2], [2, -2], [2, 2], [-2, 2]].map(([x, z]) => normalize3([x, -camH, z]));
  const bow = [sq[0], sq[2], sq[1], sq[3]];
  const g = buildGeometry({ corners: bow, ceilRatio: 0.7, camH });
  assert.ok(!g.ok && /cross/.test(g.issues[0]), 'bow-tie detected: ' + g.issues);
  const outside = [[1, 1], [3, 1], [3, 3], [1, 3]].map(([x, z]) => normalize3([x, -camH, z]));
  const g2 = buildGeometry({ corners: outside, ceilRatio: 0.7, camH });
  assert.ok(!g2.ok && /inside/.test(g2.issues[0]), 'camera outside detected: ' + g2.issues);
  assert.equal(floorPointFromDir([0, 0.1, -1], 1), null);
  assert.ok(!buildGeometry({ corners: sq.slice(0, 2), camH }).ok);
  assert.equal(wallLabel(0), 'A'); assert.equal(wallLabel(25), 'Z'); assert.equal(wallLabel(26), 'AA');
}

// 5. L-shaped room (6 corners) stays valid and area is right
{
  const camH = 1.5;
  const L = [[-2, -2], [2, -2], [2, 0.5], [0.5, 0.5], [0.5, 2], [-2, 2]];
  const g = buildGeometry({ corners: L.map(([x, z]) => normalize3([x, -camH, z])), ceilRatio: 0.7, camH });
  assert.ok(g.ok, g.issues.join(';'));
  close(g.area, 13.75, 1e-9, 'L area');
}
// Measured sizes: the bathroom capture (five walls, a cut corner at the bath, one wall a few degrees off square) came
// out 1.92 x 3.09 m wall to wall against a measured 1.9 x 2.7. Entering the measured sides stretches the plan along
// the room's own directions so it matches, and the photo still lands on the walls where it was.
{
  const camH = 1.5;
  const bath = [[0.91506, -1.31981], [-0.07469, -1.31506], [-0.86199, -0.18777], [-0.835, 1.90166], [1.23286, 1.64576]];
  const room = { corners: bath.map(([x, z]) => normalize3([x, -camH, z])), ceilRatio: 2.7675 / 1.5 - 1, camH };
  const { spans } = roomAxes(bath);
  close(Math.min(...spans), 1.92, 0.05, 'shorter side as captured, wall to wall (two walls are a few degrees off, so it depends a little on the direction)');
  close(Math.max(...spans), 3.09, 0.05, 'longer side as captured, wall to wall');
  const g = buildGeometry({ ...room, measure: { long: 2.7, short: 1.9 } });
  assert.ok(g.ok, g.issues.join(';'));
  const s2 = roomAxes(g.pts).spans;
  close(Math.max(...s2), 2.7, 0.01, 'longer side after measuring (measured again from scratch)');
  close(Math.min(...s2), 1.9, 0.01, 'shorter side after measuring (measured again from scratch)');
  close(g.measured.long, 2.7, 1e-9, 'reported longer side'); close(g.measured.short, 1.9, 1e-9, 'reported shorter side');
  // unwarp takes each corner back to where it is in the photo
  const raw = buildGeometry(room);
  g.pts.forEach((p, i) => {
    const U = g.unwarp, q = [U[0] * p[0] + U[1] * p[1], U[2] * p[0] + U[3] * p[1]];
    close(q[0], raw.pts[i][0], 1e-9, 'unwarp x'); close(q[1], raw.pts[i][1], 1e-9, 'unwarp z');
  });
  // so the outline drawn over the photo is unchanged
  const o1 = outlineDirs(raw), o2 = outlineDirs(g);
  o1.floor.forEach((d, i) => { for (let k = 0; k < 3; k++) close(o2.floor[i][k], d[k], 1e-9, 'outline over the photo'); });
  // only one side measured: that side matches, the other keeps its proportion from the photo
  const one = buildGeometry({ ...room, measure: { short: 1.9 } });
  const s3 = roomAxes(one.pts).spans;
  close(Math.min(...s3), 1.9, 0.01, 'one side measured'); close(Math.max(...s3), Math.max(...spans), 0.01, 'the other side as captured');
  // nonsense (a side typed in centimetres) is refused, not built
  const bad = buildGeometry({ ...room, measure: { long: 270, short: 190 } });
  assert.ok(bad.issues.some((t) => /measured lengths/.test(t)), 'far-off measurements are reported');
  // a room turned at an angle is measured along its own walls
  const th = 0.5, R = ([x, z]) => [x * Math.cos(th) - z * Math.sin(th), x * Math.sin(th) + z * Math.cos(th)];
  const rect = [[-1, -2], [2, -2], [2, 1.5], [-1, 1.5]].map(R);
  const sp = roomAxes(rect).spans.sort((a, b) => a - b);
  close(sp[0], 3, 1e-9, 'turned room, shorter side'); close(sp[1], 3.5, 1e-9, 'turned room, longer side');
  const gt = buildGeometry({ corners: rect.map(([x, z]) => normalize3([x, -camH, z])), ceilRatio: 0.7, camH, measure: { long: 4, short: 3.3 } });
  const st = roomAxes(gt.pts).spans.sort((a, b) => a - b);
  close(st[0], 3.3, 1e-6, 'turned room stretched, shorter'); close(st[1], 4, 1e-6, 'turned room stretched, longer');
  close(gt.area, 13.2, 1e-6, 'a rectangle stays a rectangle');
  console.log('PASS measured sides stretch the plan along the room\'s walls (bathroom 1.92 x 3.09 -> 1.9 x 2.7) and the photo stays on the walls');
}
console.log('room.test.mjs: all passed');
