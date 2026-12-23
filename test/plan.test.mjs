// The shot planner against sloppy hands: whatever the camera's field of view (within reason) and however far the shots
// land from the dots, the plan must keep asking until the whole sphere is really covered, in a sensible number of shots.
import assert from 'node:assert/strict';
import { ShotPlanner, levelRotation } from '../src/plan.js';
import { cameraRotation } from './synth.js';
import { DEG } from '../src/geom.js';

let seed = 1;
const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2 ** 32; };
const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-12)) * Math.cos(2 * Math.PI * rnd());

/** A person takes the shots the planner asks for, each landing somewhere within `tol` degrees of its dot. */
function takeShots({ realFov, tol, landscape = false, undershoot = 0, runSeed }) {
  seed = runSeed;
  const fw = landscape ? 16 : 9, fh = landscape ? 9 : 16;
  const plan = new ShotPlanner({ frameW: fw, frameH: fh });
  const truth = new ShotPlanner({ longFovDeg: realFov, frameW: fw, frameH: fh, margin: 1 }); // what the photos really cover
  let yaw = 0, pitch = 0, n = 0;
  const firsts = [];
  for (; n < 150; n++) {
    const t = plan.next(yaw, pitch);
    if (!t) break;
    if (n < 3) firsts.push(t);
    const a = rnd() * 2 * Math.PI, rr = tol * Math.sqrt(0.25 + 0.75 * rnd());
    const ay = t.yaw - undershoot + (Math.cos(a) * rr) / Math.max(0.3, Math.cos(Math.min(85, Math.abs(t.pitch)) * DEG));
    const ap = Math.max(-89.9, Math.min(89.9, t.pitch + Math.sin(a) * rr));
    const R = cameraRotation(ay * DEG, ap * DEG, gauss() * 3 * DEG);
    plan.addShot(R, fw, fh);
    truth.addShot(R, fw, fh);
    yaw = ay; pitch = ap;
  }
  return { n, plan, truth, firsts };
}

let worst = 1, fewest = 999, most = 0;
for (const landscape of [false, true]) {
  for (const realFov of [56, 62, 70, 80]) {
    for (const tol of [6, 10]) {
      for (const runSeed of [1, 2, 3]) {
        const r = takeShots({ realFov, tol, landscape, runSeed });
        const what = `${landscape ? 'landscape' : 'portrait'}, ${realFov} deg camera, shots within ${tol} deg, run ${runSeed}`;
        assert.ok(r.n < 150, `${what}: the plan never ended`);
        assert.ok(r.plan.coverage > 0.995, `${what}: the planner stopped at ${(r.plan.coverage * 100).toFixed(1)}%`);
        assert.ok(r.truth.coverage > 0.9995, `${what}: the photos really cover only ${(r.truth.coverage * 100).toFixed(1)}%`);
        assert.ok(r.n >= 30 && r.n <= 75, `${what}: ${r.n} shots`);
        worst = Math.min(worst, r.truth.coverage); fewest = Math.min(fewest, r.n); most = Math.max(most, r.n);
      }
    }
  }
}
console.log(`PASS 48 sloppy captures all end with the sphere covered (real coverage at least ${(worst * 100).toFixed(1)}%), in ${fewest} to ${most} shots`);

// a shot that always stops 5 degrees short does not leave gaps either: the plan just asks again where something is missing
{
  const r = takeShots({ realFov: 64, tol: 3, undershoot: 5, runSeed: 7 });
  assert.ok(r.truth.coverage > 0.995 && r.n < 90, `short shots: ${(r.truth.coverage * 100).toFixed(1)}% in ${r.n} shots`);
  console.log(`PASS shots that always stop short still end fully covered (${r.n} shots)`);
}

// the first dot is straight ahead; a landscape camera gets a plan of its own
{
  const p = new ShotPlanner();
  const t = p.next(37, 0);
  assert.ok(Math.abs(t.yaw - 37) < 1e-6 && t.pitch === 0, 'first dot is where the phone points, at the horizon');
  console.log('PASS the first dot is where the phone points now, at the horizon');
}

// the preview of dots ahead starts with the next dot and leads to a complete cover
{
  const p = new ShotPlanner();
  const pv = p.preview(0, 0);
  const n = p.next(0, 0);
  assert.ok(pv.length >= 36 && pv.length <= 60, 'preview length ' + pv.length);
  assert.ok(Math.abs(pv[0].yaw - n.yaw) < 1e-9 && pv[0].pitch === n.pitch, 'preview starts with the next dot');
  const q = new ShotPlanner();
  for (const t of pv) q.addShot(levelRotation(t.yaw * DEG, t.pitch * DEG));
  assert.ok(q.coverage > 0.995, 'the previewed shots cover the sphere: ' + q.coverage);
  assert.ok(pv.some((t) => t.kind === 'cap' && t.pitch === 90) && pv.some((t) => t.kind === 'cap' && t.pitch === -90), 'the plan includes straight up and straight down');
  console.log(`PASS the preview is ${pv.length} dots, starts with the next one and covers the sphere`);
}

// rows follow the shots that were really taken: if the ring around the horizon was aimed 8 degrees low, the next ring goes lower too
{
  const lowRing = new ShotPlanner(), levelRing = new ShotPlanner();
  for (let k = 0; k < 16; k++) {
    levelRing.addShot(levelRotation(k * 22.5 * DEG, 0));
    lowRing.addShot(levelRotation(k * 22.5 * DEG, -8 * DEG));
  }
  const a = levelRing.next(0, 0), b = lowRing.next(0, 0);
  assert.ok(a.pitch > 35 && a.pitch < 60, 'next ring after a level ring: ' + a.pitch);
  assert.ok(b.pitch < a.pitch - 5 && b.pitch > 20, `next ring after a low ring (${b.pitch.toFixed(0)}) is lower than after a level one (${a.pitch.toFixed(0)})`);
  console.log(`PASS the next ring follows where the last one really was (${a.pitch.toFixed(0)} after a level ring, ${b.pitch.toFixed(0)} after one aimed 8 degrees low)`);
}

// a narrower camera than assumed shrinks the coverage, and the plan notices when told
{
  const p = new ShotPlanner();
  for (let k = 0; k < 16; k++) p.addShot(levelRotation(k * 22.5 * DEG, 0));
  const before = p.coverage;
  p.setFov(50);
  assert.ok(p.coverage < before, 'a narrower field of view covers less');
  console.log(`PASS telling the planner about a narrower camera lowers what it counts as covered (${(before * 100).toFixed(0)}% to ${(p.coverage * 100).toFixed(0)}%)`);
}
// The case a real kitchen capture showed: a camera a little narrower than assumed and a heading that is a few degrees
// off (more in some directions than others, plus a slow drift). The old plan let gaps of up to about 10 degrees pass
// as slivers the photo edges would cover; they did not, and came out as blurry strips from ceiling to floor. Every
// part of the sphere must be in a real photo, and nearly all of it with a few degrees to spare so neighbours overlap.
{
  let worst = 1, worstSpare = 1, most = 0;
  for (const landscape of [false, true]) {
    for (const realFov of [56, 60, 64]) {
      for (const runSeed of [1, 2, 3]) {
        seed = runSeed;
        const fw = landscape ? 16 : 9, fh = landscape ? 9 : 16;
        const plan = new ShotPlanner({ frameW: fw, frameH: fh });
        const truth = new ShotPlanner({ longFovDeg: realFov, frameW: fw, frameH: fh, margin: 1 });
        const spare = new ShotPlanner({ longFovDeg: realFov, frameW: fw, frameH: fh, margin: 0.88 }); // about 3 degrees in from each edge
        let yaw = 0, pitch = 0, n = 0;
        for (; n < 150; n++) {
          const t = plan.next(yaw, pitch);
          if (!t) break;
          const a = rnd() * 2 * Math.PI, rr = 6 * Math.sqrt(0.25 + 0.75 * rnd());
          const ay = t.yaw + (Math.cos(a) * rr) / Math.max(0.3, Math.cos(Math.min(85, Math.abs(t.pitch)) * DEG));
          const ap = Math.max(-89.9, Math.min(89.9, t.pitch + Math.sin(a) * rr));
          const roll = gauss() * 3 * DEG;
          const err = 8 * (Math.sin(ay * DEG + 0.8) + 0.4 * Math.sin(2.3 * ay * DEG + 1.6)) + 0.1 * n; // heading error, degrees
          const real = cameraRotation(ay * DEG, ap * DEG, roll), sensed = cameraRotation((ay + err) * DEG, ap * DEG, roll);
          plan.addShot(sensed, fw, fh);
          truth.addShot(real, fw, fh);
          spare.addShot(real, fw, fh);
          yaw = ay + err; pitch = ap;
        }
        const what = `${landscape ? 'landscape' : 'portrait'}, ${realFov} deg camera, heading off by up to 8 deg, run ${runSeed}`;
        assert.ok(n < 150, `${what}: the plan never ended`);
        assert.ok(truth.coverage > 0.9999, `${what}: ${((1 - truth.coverage) * 100).toFixed(2)}% of the sphere is in no photo`);
        assert.ok(spare.coverage > 0.99, `${what}: only ${(spare.coverage * 100).toFixed(1)}% is covered with overlap to spare`);
        worst = Math.min(worst, truth.coverage); worstSpare = Math.min(worstSpare, spare.coverage); most = Math.max(most, n);
      }
    }
  }
  console.log(`PASS a narrower camera and a wandering heading leave no gaps (real coverage at least ${(worst * 100).toFixed(2)}%, ${(worstSpare * 100).toFixed(1)}% with overlap to spare, at most ${most} shots)`);
}
console.log('plan.test.mjs: all passed');
