// Roomwalk: wires the screens together. Home -> (import | sample) -> corner editor -> walk-through.
import { Stage } from './stage.js';
import { EditorView } from './editorView.js';
import { WalkView } from './walkView.js';
import { importPanorama, canvasToBlob, makeThumb, fillHolesCanvas, PANO_W, PANO_H } from './pano.js';
import { buildGeometry, roomAxes, ceilRatioFromAim, camHForCeiling, partialFloorDirs, outlineDirs, DEFAULT_CAM_H, DEFAULT_CEIL_RATIO } from './room.js';
import { exportPackage, slugify } from './exporters.js';
import { makeZip } from './zip.js';
import { MotionLook } from './motion.js';
import { Capture } from './capture.js';
import { native, nativeSave, keepAwake } from './native.js';
import * as store from './storage.js';
import { DEG, clamp, dirFromYawPitch, yawPitchFromDir, tiltMatrix } from './geom.js';

const $ = (id) => document.getElementById(id);
const COLORS = { cyan: '#62d3ea', amber: '#ffb74d', white: 'rgba(233,241,250,0.7)' };
const MIN_BELOW_HORIZON = 0.05;

const app = {
  view: 'home', room: null, pano: null, panoBlob: null, thumb: null,
  stage: null, editor: null, walk: null, geom: null, downloads: null,
  ed: { step: 'floor', selected: -1, ceilTouched: false },
  persistTimer: 0, hintTimer: 0, toastTimer: 0,
};
window.__rw = app; // handy for debugging and tests
app.readMeter = (src) => import('./meter.js').then((m) => m.readMeterPhoto(src));
const APP_VERSION = typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : 'dev';

/* ---------- small helpers ---------- */

function el(tag, props = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === 'class') n.className = v;
    else if (k === 'text') n.textContent = v;
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) n.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat()) if (kid != null) n.append(kid);
  return n;
}

function icon(id) {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('class', 'i');
  const u = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  u.setAttribute('href', '#' + id);
  s.append(u);
  return s;
}

function toast(msg, ms = 3400) {
  const t = $('toast');
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(app.toastTimer);
  app.toastTimer = setTimeout(() => { t.hidden = true; }, ms);
}

function busy(text, progress) {
  $('busy').hidden = false;
  $('busyText').textContent = text;
  const track = $('busyTrack');
  if (progress == null) track.hidden = true;
  else { track.hidden = false; $('busyFill').style.width = Math.round(clamp(progress, 0, 1) * 100) + '%'; }
}
const unbusy = () => { $('busy').hidden = true; };

let sheetOnClose = null;
function openSheet(title, build, onClose) {
  $('sheetTitle').textContent = title;
  const body = $('sheetBody');
  body.replaceChildren();
  build(body);
  $('sheet').hidden = false;
  sheetOnClose = onClose || null;
}
function closeSheet() {
  if ($('sheet').hidden) return;
  $('sheet').hidden = true;
  const cb = sheetOnClose;
  sheetOnClose = null;
  if (cb) cb();
}

function menuItem(label, sub, onclick, cls = '') {
  return el('button', { class: 'menu-item ' + cls, type: 'button', onclick }, el('span', {}, label, sub ? el('small', { text: sub }) : null));
}

function setView(v) {
  app.view = v;
  $('app').dataset.view = v;
  $('home').hidden = v !== 'home';
  $('edTop').hidden = v !== 'editor';
  $('edPanel').hidden = v !== 'editor';
  $('stageWrap').hidden = v === 'home';
  $('walkTop').hidden = v !== 'walk';
  $('aim').hidden = v !== 'editor';
  $('hint').hidden = true;
  $('stickLayer').hidden = v !== 'walk';
  $('capView').hidden = v !== 'capture';
  if (app.stage) { if (v === 'home') app.stage.stop(); else app.stage.start(); }
}

function ensureStage() {
  if (app.stage) return app.stage;
  try {
    app.stage = new Stage($('gl'));
  } catch (e) {
    console.error(e);
    toast('3D is not available in this browser.', 6000);
    return null;
  }
  new ResizeObserver(() => app.stage && app.stage.resize()).observe($('stageWrap'));
  return app.stage;
}

/* ---------- rooms and storage ---------- */

function cleanName(n) {
  const s = String(n || '').replace(/\.[a-z0-9]+$/i, '').replace(/[_-]+/g, ' ').trim().slice(0, 60);
  return /[a-z]{3}/i.test(s) ? s : 'New room';
}

function newRoom(fileName) {
  return { id: store.newId(), name: cleanName(fileName), created: Date.now(), tilt: { pitch: 0, roll: 0 }, camH: DEFAULT_CAM_H, ceilRatio: DEFAULT_CEIL_RATIO, corners: [], built: false };
}

function persistSoon() {
  clearTimeout(app.persistTimer);
  app.persistTimer = setTimeout(persistNow, 400);
}

async function persistNow() {
  clearTimeout(app.persistTimer);
  const r = app.room;
  if (!r || r.sample || !app.panoBlob) return;
  await store.putRoom({ id: r.id, name: r.name, created: r.created, tilt: r.tilt, camH: r.camH, ceilRatio: r.ceilRatio, measure: r.measure, corners: r.corners, built: r.built, thumb: app.thumb, pano: app.panoBlob });
}

async function canvasFromBlob(blob) {
  const bmp = await createImageBitmap(blob);
  const c = document.createElement('canvas');
  c.width = PANO_W; c.height = PANO_H;
  c.getContext('2d', { willReadFrequently: true }).drawImage(bmp, 0, 0, PANO_W, PANO_H);
  if (bmp.close) bmp.close();
  return c;
}

/* ---------- home ---------- */

function dropCapture() {
  if (app.capture) { app.capture.stop(); app.capture = null; }
  keepAwake(false);
}

async function goHome() {
  closeSheet();
  dropCapture();
  if (app.stage) app.stage.setView(null);
  app.editor = null;
  app.walk = null;
  setView('home');
  await renderRooms();
}

function roomCard(r) {
  return el('button', { class: 'room-card', type: 'button', onclick: () => openSaved(r.id) },
    el('img', { src: r.thumb || '', alt: '', width: 320, height: 160 }),
    el('div', { class: 'meta' }, el('div', { class: 'name', text: r.name }), el('div', { class: 'sub', text: r.built ? '3D ready' : 'Needs corners' })));
}

async function renderRooms() {
  const rooms = await store.listRooms();
  $('roomsSection').hidden = rooms.length === 0;
  $('rooms').replaceChildren(...rooms.map(roomCard));
  $('privacy').textContent = store.isPersistent()
    ? 'Everything runs on your phone. Photos are not uploaded anywhere.'
    : 'Everything runs on your phone and nothing is uploaded. Saving is switched off in this view, so rooms are lost when you close the page.';
}

/** A finished panorama, from an import or from the camera: save it and go mark the corners. */
async function acceptPanorama(canvas, name) {
  app.pano = canvas;
  app.room = newRoom(name);
  busy('Saving');
  app.panoBlob = await canvasToBlob(app.pano, 'image/jpeg', 0.92);
  app.thumb = makeThumb(app.pano);
  await persistNow();
  unbusy();
  startEditor('floor');
}

async function importFile(file) {
  busy('Reading photo');
  try {
    const res = await importPanorama(file, { onStatus: (s) => busy(s) });
    await acceptPanorama(res.canvas, file.name);
    if (res.filled) toast('The photo did not cover the whole sphere, so the gaps were filled in.', 5000);
  } catch (e) {
    unbusy();
    toast(e.message || 'That photo could not be opened.', 5500);
  }
}

/* ---------- live camera capture ---------- */

function openCapture() {
  dropCapture();
  setView('capture');
  $('capIntro').hidden = false;
  $('capHud').hidden = true;
  $('capMsg').textContent = '';
  $('capStart').disabled = false;
  $('capCount').textContent = 'Ready';
}

function captureError(e) {
  switch (e && e.message) {
    case 'denied': return 'Motion access was refused, so the capture cannot be guided. Allow motion access for this site and try again.';
    case 'no-data': return 'This device is not reporting motion sensor data, so it cannot guide the capture. Use a phone, or import a 360° photo instead.';
    case 'camera-denied': return native
      ? 'Camera access was refused. Allow the camera for Roomwalk in your phone Settings (Apps, Roomwalk, Permissions) and try again.'
      : 'Camera access was refused. Allow the camera for this site in your browser settings and try again.';
    default: return 'The camera could not be started. You can import a 360° photo instead.';
  }
}

async function startCapture() {
  $('capStart').disabled = true;
  $('capMsg').textContent = 'Starting the camera…';
  const cap = new Capture($('capVideo'), $('capOv'), { onUpdate: updateCaptureUi, onInterrupted: interruptCapture });
  app.capture = cap;
  try {
    await cap.start();
  } catch (e) {
    app.capture = null;
    $('capStart').disabled = false;
    $('capMsg').textContent = captureError(e);
    return;
  }
  keepAwake(true);
  $('capIntro').hidden = true;
  $('capHud').hidden = false;
}

/** The app went to the background in the middle of a capture. The shots so far cannot be trusted to line up with new ones. */
function interruptCapture() {
  openCapture();
  $('capMsg').textContent = 'The capture was stopped because Roomwalk went to the background, and the phone stops the camera and may restart its compass when that happens. Start again when you are ready.';
}

let capUiCache = '';
function updateCaptureUi(cap) {
  const text = cap.hint();
  const count = `${cap.count} shots · ${Math.round(cap.coverage * 100)}% covered`;
  const can = cap.canFinish || cap.allDone;
  const key = text + '|' + count + '|' + can;
  if (key === capUiCache) return;
  capUiCache = key;
  $('capText').textContent = text;
  $('capCount').textContent = count;
  $('capFinish').disabled = !can;
  $('capFinish').textContent = cap.allDone ? 'Finish' : can ? 'Finish early' : 'Finish';
}

function cancelCapture() {
  dropCapture();
  goHome();
}

async function finishCapture() {
  const cap = app.capture;
  if (!cap) return;
  cap.stop();
  keepAwake(false);
  busy('Preparing photos', 0);
  try {
    const res = await cap.stitch((p, label) => busy(label, p));
    const canvas = document.createElement('canvas');
    canvas.width = res.width;
    canvas.height = res.height;
    canvas.getContext('2d', { willReadFrequently: true }).putImageData(new ImageData(res.rgba, res.width, res.height), 0, 0);
    if (res.quality.coverage < 0.9995) { busy('Filling gaps'); fillHolesCanvas(canvas); }
    const shotFrames = cap.frames, camInfo = cap.cameraInfo;
    app.capture = null;
    app.captureInfo = res.quality;
    app.shots = null;
    await acceptPanorama(canvas, 'Camera capture');
    packShots(shotFrames, camInfo, res, app.room.id); // in the background; only needed if the stitch has to be looked at
    const q = res.quality, details = `${q.frames} shots, camera view ${Math.round(res.fovLongDeg)}°, fit ${q.medianResidual.toFixed(2)}`;
    if (q.coverage < 0.97) toast(`Some areas were not captured, so they were filled in. (${details})`, 7000);
    else if (!(q.medianResidual < 0.12)) toast(`The shots did not line up well. For a cleaner result, keep your feet still and hold the phone close. (${details})`, 9000);
    else toast(`Panorama ready. (${details})`, 5500);
  } catch (e) {
    console.error(e);
    unbusy();
    toast('The photos could not be stitched. Try capturing again.', 6000);
    goHome();
  }
}

const shotName = (i) => `shot-${String(i + 1).padStart(3, '0')}.jpg`;

/** Keep the camera shots as JPEGs with the phone's readings, so a stitch that went wrong can be replayed from them. */
async function packShots(frames, cam, res, roomId) {
  try {
    const blobs = [];
    for (const f of frames) {
      const c = document.createElement('canvas');
      c.width = f.w; c.height = f.h;
      c.getContext('2d').putImageData(new ImageData(f.data, f.w, f.h), 0, 0);
      blobs.push(await canvasToBlob(c, 'image/jpeg', 0.9));
    }
    const q = res.quality, r3 = (v) => Math.round(v * 1000) / 1000;
    app.shots = {
      roomId,
      blobs,
      meta: {
        format: 'roomwalk-shots-1',
        app: APP_VERSION,
        created: new Date().toISOString(),
        userAgent: navigator.userAgent,
        screen: { width: window.innerWidth, height: window.innerHeight, dpr: window.devicePixelRatio, native: !!native },
        camera: cam,
        frames: frames.map((f, i) => ({ file: shotName(i), w: f.w, h: f.h, q: f.q.map((v) => Math.round(v * 1e6) / 1e6), ...f.meta })),
        result: { fovLongDeg: r3(res.fovLongDeg), coverage: r3(q.coverage), medianResidual: r3(q.medianResidual), pairs: q.pairs, frames: q.frames, gains: Array.from(res.gains, r3) },
      },
    };
  } catch (e) { /* only for troubleshooting */ }
}

async function saveShots() {
  closeSheet();
  const s = app.shots;
  if (!s) return;
  busy('Packing the shots');
  try {
    const files = [];
    for (let i = 0; i < s.blobs.length; i++) files.push({ name: `camera-shots/${shotName(i)}`, data: new Uint8Array(await s.blobs[i].arrayBuffer()) });
    files.push({ name: 'camera-shots/shots.json', data: JSON.stringify(s.meta, null, 1) });
    files.push({ name: 'camera-shots/README.txt', data: 'The photos Roomwalk took for one panorama, with the phone\'s orientation readings for each (shots.json),\nand how the stitch turned out. Send this file to whoever is looking into a stitch that went wrong.\n' });
    const zip = makeZip(files);
    unbusy();
    await saveFile('camera-shots.zip', zip);
  } catch (e) {
    unbusy();
    toast('The shots could not be packed.', 5000);
  }
}

app.saveShots = saveShots; // for tests

async function openSaved(id) {
  busy('Opening room');
  try {
    const rec = await store.getRoom(id);
    if (!rec) throw new Error('missing');
    app.pano = await canvasFromBlob(rec.pano);
    app.panoBlob = rec.pano;
    app.thumb = rec.thumb;
    app.room = { ...rec };
    delete app.room.pano;
    unbusy();
    if (rec.built && buildGeometry(app.room).ok) showWalk();
    else startEditor('floor');
  } catch (e) {
    unbusy();
    toast('That room could not be opened.');
  }
}

async function openSample() {
  busy('Opening sample room');
  try {
    const [meta, blob] = await Promise.all([fetch('sample-room.json').then((r) => r.json()), fetch('sample-room.jpg').then((r) => r.blob())]);
    app.pano = await canvasFromBlob(blob);
    app.panoBlob = blob;
    app.thumb = makeThumb(app.pano);
    app.room = { ...meta, id: 'sample', name: 'Sample room', sample: true, created: Date.now(), built: true };
    unbusy();
    showWalk();
  } catch (e) {
    unbusy();
    toast('The sample room could not be loaded.');
  }
}

/* ---------- corner editor ---------- */

function startEditor(step) {
  const stage = ensureStage();
  if (!stage) return;
  const room = app.room;
  setView('editor');
  stage.setPano(app.pano);
  stage.setTilt(room.tilt.pitch, room.tilt.roll);
  stage.setUnwarp();
  const ed = new EditorView($('ov'));
  ed.onView = updateAim;
  ed.onTap = onEditorTap;
  app.editor = ed;
  app.ed = { step: 'floor', selected: -1, ceilTouched: false };
  stage.setView(ed);
  if (room.corners.length) ed.lookAt(room.corners[0]);
  setStep(step || 'floor');
  updateAim(ed.centerDir());
}

function setStep(step) {
  const room = app.room;
  if (step === 'ceiling') {
    const g = buildGeometry(room);
    if (!g.ok) { toast(g.issues[0], 4800); step = 'floor'; }
  }
  app.ed.step = step;
  app.ed.selected = -1;
  $('edTitle').textContent = step === 'floor' ? 'Floor corners' : 'Ceiling height';
  $('edSub').textContent = step === 'floor' ? 'Step 1 of 2' : 'Step 2 of 2';
  $('edCeil').hidden = step !== 'ceiling';
  if (step === 'ceiling') {
    $('edCeilSlider').value = room.ceilRatio;
    updateCeilOut();
    const yaw = yawPitchFromDir(room.corners[0]).yaw;
    app.editor.lookAt(dirFromYawPitch(yaw, 0.4));
  }
  renderPanel();
  refreshOverlay();
  updateAim(app.editor.centerDir());
}

function updateCeilOut() {
  const r = app.room;
  $('edCeilOut').textContent = '≈ ' + (r.camH * (1 + r.ceilRatio)).toFixed(2) + ' m';
}

function updateAim(dir) {
  if (app.view !== 'editor') return;
  const deg = Math.asin(clamp(dir[1], -1, 1)) / DEG;
  const bad = app.ed.step === 'floor' && dir[1] > -MIN_BELOW_HORIZON;
  const a = $('aim');
  a.textContent = bad ? 'aim lower, at the floor' : Math.abs(deg).toFixed(0) + '° ' + (deg < 0 ? 'below' : 'above') + ' horizon';
  a.classList.toggle('bad', bad);
  const add = $('edAdd');
  if (add) add.disabled = bad;
}

function refreshOverlay() {
  const room = app.room, ed = app.editor;
  if (!ed) return;
  const lines = [], points = [];
  const c = room.corners;
  if (c.length >= 2) lines.push({ pts: partialFloorDirs(c, room.camH, 14, false), color: COLORS.cyan, width: 2.5 });
  if (c.length >= 3) lines.push({ pts: partialFloorDirs([c[c.length - 1], c[0]], room.camH, 14, false), color: COLORS.cyan, width: 2, dash: [7, 6] });
  const g = buildGeometry(room);
  if (g.ok && (app.ed.step === 'ceiling' || room.built)) {
    const o = outlineDirs(g, 14);
    lines.push({ pts: o.ceil, color: COLORS.amber, width: 2.5 });
    for (const v of o.verticals) lines.push({ pts: v, color: COLORS.white, width: 1.5 });
  }
  c.forEach((d, i) => points.push({ dir: d, label: String(i + 1), selected: i === app.ed.selected, color: COLORS.amber }));
  ed.setItems({ lines, points });
}

function renderPanel() {
  const { step, selected } = app.ed;
  const n = app.room.corners.length;
  const text = $('edText');
  const row = $('edRow');
  row.replaceChildren();
  const b = (label, cls, onclick, id, extra) => el('button', { class: 'btn ' + cls, type: 'button', onclick, id, ...extra }, label);
  const html = (s) => { text.innerHTML = s; };

  if (step === 'floor' && selected >= 0) {
    html(`<b>Corner ${selected + 1} selected.</b> Point the crosshair at its true position, then tap Move here.`);
    row.append(b('Delete', 'btn-danger', deleteSelected), b('Move here', 'btn-primary grow', moveSelected, 'edMove'), b(icon('i-close'), 'btn-ghost', () => { app.ed.selected = -1; renderPanel(); refreshOverlay(); }, null, { 'aria-label': 'Deselect' }));
  } else if (step === 'floor') {
    if (n === 0) html('Point the crosshair at a <b>corner where two walls meet the floor</b>, then tap Add corner. Go around the room in order.');
    else if (n < 3) html(`<b>${n} corner${n > 1 ? 's' : ''} placed.</b> Keep going around the room. Tap a numbered dot to adjust it.`);
    else html(`<b>${n} corners.</b> Add more for an L-shaped room, or continue to the ceiling.`);
    const undo = b(icon('i-undo'), 'btn-ghost', undoCorner, null, { 'aria-label': 'Undo last corner' });
    undo.disabled = n === 0;
    const next = b('Ceiling', 'btn-ghost', () => setStep('ceiling'));
    next.disabled = n < 3;
    row.append(undo, b('Add corner', 'btn-primary grow', addCorner, 'edAdd'), next);
  } else {
    html('Aim at <b>where the wall meets the ceiling</b>, straight above a floor corner, and tap Set height. Or drag the slider until the amber outline follows the ceiling.');
    row.append(
      b('Floor', 'btn-ghost', () => setStep('floor')),
      b('Set height', (app.ed.ceilTouched ? 'btn-ghost' : 'btn-primary') + ' grow', setCeilFromCrosshair, 'edSet'),
      b('Build room', app.ed.ceilTouched ? 'btn-primary' : 'btn-ghost', buildRoom, 'edBuild'),
    );
  }
  updateAim(app.editor.centerDir());
}

function afterEdit() {
  renderPanel();
  refreshOverlay();
  persistSoon();
}

function addCorner() {
  const d = app.editor.centerDir();
  if (d[1] > -MIN_BELOW_HORIZON) return toast('Aim lower, at the floor where a wall meets it.');
  app.room.corners.push(d);
  app.room.built = false;
  app.ed.selected = -1;
  afterEdit();
}

function undoCorner() {
  app.room.corners.pop();
  app.room.built = false;
  app.ed.selected = -1;
  afterEdit();
}

function deleteSelected() {
  const i = app.ed.selected;
  if (i < 0) return;
  app.room.corners.splice(i, 1);
  app.room.built = false;
  app.ed.selected = -1;
  afterEdit();
}

function moveSelected() {
  const i = app.ed.selected;
  const d = app.editor.centerDir();
  if (i < 0) return;
  if (d[1] > -MIN_BELOW_HORIZON) return toast('Aim lower, at the floor.');
  app.room.corners[i] = d;
  app.room.built = false;
  app.ed.selected = -1;
  afterEdit();
}

function onEditorTap(x, y) {
  if (app.ed.step !== 'floor') return;
  let best = -1, bd = 36;
  app.room.corners.forEach((d, i) => {
    const p = app.editor.project(d);
    if (!p) return;
    const dist = Math.hypot(p[0] - x, p[1] - y);
    if (dist < bd) { bd = dist; best = i; }
  });
  app.ed.selected = best;
  if (best >= 0) app.editor.lookAt(app.room.corners[best]);
  renderPanel();
  refreshOverlay();
}

function nearestCorner(yaw) {
  let best = 0, bd = Infinity;
  app.room.corners.forEach((d, i) => {
    let dy = Math.abs(yawPitchFromDir(d).yaw - yaw);
    if (dy > Math.PI) dy = 2 * Math.PI - dy;
    if (dy < bd) { bd = dy; best = i; }
  });
  return best;
}

function setCeilFromCrosshair() {
  const aim = app.editor.centerDir();
  const i = nearestCorner(yawPitchFromDir(aim).yaw);
  const r = ceilRatioFromAim(app.room.corners[i], aim);
  if (r == null) return toast('Aim up at the ceiling edge, above a corner.');
  app.room.ceilRatio = clamp(r, 0.25, 1.8);
  app.ed.ceilTouched = true;
  $('edCeilSlider').value = app.room.ceilRatio;
  updateCeilOut();
  renderPanel();
  refreshOverlay();
  persistSoon();
}

function buildRoom() {
  const g = buildGeometry(app.room);
  if (!g.ok) return toast(g.issues[0], 4800);
  app.room.built = true;
  persistNow();
  showWalk();
}

function openLevel() {
  const room = app.room;
  openSheet('Level the horizon', (body) => {
    body.append(el('p', { text: 'If walls lean in the photo, nudge these until the vertical edges of doors and corners look straight. Do this before you mark corners.' }));
    const outs = {};
    const make = (label, key) => {
      const out = el('output', { text: room.tilt[key].toFixed(1) + '°' });
      outs[key] = out;
      const input = el('input', {
        type: 'range', min: -8, max: 8, step: 0.1, value: room.tilt[key], id: 'tilt-' + key,
        oninput: (e) => {
          room.tilt[key] = parseFloat(e.target.value);
          out.textContent = room.tilt[key].toFixed(1) + '°';
          app.stage.setTilt(room.tilt.pitch, room.tilt.roll);
          room.built = false;
          persistSoon();
        },
      });
      return el('label', { class: 'slider', for: 'tilt-' + key }, el('span', { text: label }), input, out);
    };
    body.append(make('Lean forward / back', 'pitch'), make('Lean left / right', 'roll'));
    body.append(el('button', { class: 'btn btn-ghost', type: 'button', text: 'Reset', onclick: () => {
      room.tilt.pitch = 0; room.tilt.roll = 0;
      app.stage.setTilt(0, 0);
      for (const k of ['pitch', 'roll']) { $('tilt-' + k).value = 0; outs[k].textContent = '0.0°'; }
      persistSoon();
    } }));
  }, () => { refreshOverlay(); });
}

function openEditorHelp() {
  openSheet('Marking the room', (body) => {
    body.append(
      el('p', { html: '<b>Floor corners.</b> Drag to look around and pinch to zoom. Put the crosshair on a spot where two walls meet the floor and tap Add corner. Go around the room in order. If furniture hides a corner, aim where it would be.' }),
      el('p', { html: '<b>Ceiling.</b> Aim at the line where the wall meets the ceiling, straight above one of your corners. The amber outline then shows the whole ceiling, and you can fine-tune it with the slider.' }),
      el('p', { html: '<b>Check your work.</b> The cyan outline should sit on the floor edges and the amber one on the ceiling edges, all the way round. Tap a numbered dot to move or delete it.' }),
      el('p', { html: '<b>Walls look tilted?</b> Use the level button in the top bar.' }),
    );
    body.querySelectorAll('p').forEach((p) => { p.style.color = 'var(--fg)'; });
    if (app.shots && app.room && app.shots.roomId === app.room.id) {
      body.append(
        el('p', { html: '<b>Does the panorama look wrong?</b> Save the camera shots (the photos and the phone\'s readings for each) so the stitch can be looked at.', style: 'color: var(--fg)' }),
        menuItem('Save the camera shots', 'ZIP of the photos and sensor readings', saveShots),
      );
    }
  });
}

/* ---------- walk-through ---------- */

function showWalk() {
  const stage = ensureStage();
  if (!stage) return;
  const room = app.room;
  const g = buildGeometry(room);
  if (!g.ok) { startEditor('floor'); toast(g.issues[0], 4800); return; }
  app.geom = g;
  setView('walk');
  stage.setPano(app.pano);
  stage.setTilt(room.tilt.pitch, room.tilt.roll);
  stage.setUnwarp(g.unwarp);
  const wv = new WalkView(g, $('stickLayer'));
  app.walk = wv;
  wv.onMotion = (on) => $('wkMotion').setAttribute('aria-pressed', String(on));
  $('wkMotion').setAttribute('aria-pressed', 'false');
  app.editor = null;
  stage.setView(wv);
  setWalkMode('walk');
}

function setWalkMode(mode) {
  app.walk.setMode(mode);
  $('wkWalk').setAttribute('aria-pressed', String(mode === 'walk'));
  $('wkDoll').setAttribute('aria-pressed', String(mode === 'dollhouse'));
  $('stickLayer').hidden = mode !== 'walk';
  $('wkMotion').hidden = mode !== 'walk' || !MotionLook.supported();
  showHint(mode);
}

async function toggleMotion() {
  const wv = app.walk;
  if (!wv || app.view !== 'walk') return;
  if (wv.motionOn) {
    await wv.setMotion(false);
    toast('Look-around by moving your phone is off.');
    return;
  }
  try {
    await wv.setMotion(true);
    toast('Move your phone to look around. Drag the screen to turn.', 4500);
  } catch (e) {
    toast(e.message === 'denied' ? 'Motion access was refused, so look-around is off.' : 'Motion sensors are not available in this view.', 5500);
  }
}

function showHint(mode) {
  const coarse = window.matchMedia && matchMedia('(pointer: coarse)').matches;
  const h = $('hint');
  h.textContent = mode === 'dollhouse'
    ? 'Drag to turn the room. Pinch to zoom. The amber arrow is where you stand.'
    : coarse ? 'Drag to look. Hold the left side and drag to walk. Tap the floor to go there.' : 'Drag to look. Use WASD or the arrow keys to walk. Click the floor to go there.';
  h.hidden = false;
  h.style.opacity = '1';
  clearTimeout(app.hintTimer);
  app.hintTimer = setTimeout(() => { h.style.opacity = '0'; app.hintTimer = setTimeout(() => { h.hidden = true; }, 450); }, 6500);
}

function openMenu() {
  const r = app.room;
  openSheet(r.name, (body) => {
    body.append(
      menuItem('Save 3D files', 'ZIP with GLB, OBJ, DXF, floor plan and photo', exportFlow),
      menuItem('Save the panorama', 'JPG of the 360° photo', savePano),
      menuItem('Room settings', 'Name and measured sizes', openSettings),
      ...(app.shots && app.shots.roomId === r.id ? [menuItem('Save the camera shots', 'ZIP of the photos and sensor readings, for troubleshooting the stitch', saveShots)] : []),
      menuItem('Edit corners', 'Go back to marking the room', () => { closeSheet(); startEditor('floor'); }),
      menuItem('Back to start position', null, () => { app.walk.reset(); closeSheet(); }),
    );
    if (r.sample) body.append(menuItem('Save a copy to Your rooms', 'So you can edit it', saveSampleCopy));
    else body.append(menuItem('Delete this room', 'Removes it from this phone', confirmDelete, 'danger'));
  });
}

async function saveSampleCopy() {
  closeSheet();
  app.room = { ...app.room, id: store.newId(), name: 'Sample room copy', sample: false };
  app.panoBlob = app.panoBlob || (await canvasToBlob(app.pano, 'image/jpeg', 0.92));
  await persistNow();
  toast('Saved to Your rooms.');
}

function confirmDelete(e) {
  const btn = e.currentTarget;
  if (!btn.dataset.armed) {
    btn.dataset.armed = '1';
    btn.firstChild.firstChild.textContent = 'Tap again to delete';
    return;
  }
  const id = app.room.id;
  closeSheet();
  store.deleteRoom(id).then(() => { toast('Room deleted.'); goHome(); });
}

/** A number typed in metres (a comma works as the decimal point too), or null when the box is empty or unusable. */
export function parseMetres(text) {
  const t = String(text ?? '').trim().replace(',', '.');
  if (!t) return null;
  const v = parseFloat(t);
  return isFinite(v) && v > 0 ? v : null;
}

function openSettings() {
  const r = app.room;
  const m = r.measure || {};
  const { spans } = roomAxes(app.geom.pts);
  const longNow = Math.max(...spans), shortNow = Math.min(...spans);
  openSheet('Room settings', (body) => {
    const name = el('input', { type: 'text', id: 'setName', value: r.name, maxlength: 60, autocomplete: 'off' });
    const num = (id, value, placeholder) => el('input', { type: 'text', id, value: value ? value.toFixed(2) : '', placeholder, inputmode: 'decimal', autocomplete: 'off' });
    const ceil = num('setCeil', app.geom.height, '');
    const long = num('setLong', m.long, '≈ ' + longNow.toFixed(2));
    const short = num('setShort', m.short, '≈ ' + shortNow.toFixed(2));
    const row = (input, label) => el('label', { class: 'field', for: input.id }, label, el('div', { class: 'field-row' }, input, readButton(input)));
    body.append(
      el('label', { class: 'field', for: 'setName' }, 'Name', name),
      row(ceil, 'Ceiling height in metres'),
      row(long, 'Longer side in metres, wall to wall'),
      row(short, 'Shorter side in metres, wall to wall'),
      el('p', { text: 'Roomwalk guesses the size from the photo, taking it to be 1.5 m above the floor. Enter what you measured (a laser measure is ideal) and the room and every export are made to match. Leave a side empty to keep the guess.' }),
      el('button', { class: 'btn btn-primary', type: 'button', text: 'Save', onclick: () => {
        const h = parseMetres(ceil.value), L = parseMetres(long.value), S = parseMetres(short.value);
        if ((h !== null && (h < 1.8 || h > 8)) || [L, S].some((v) => v !== null && (v < 0.5 || v > 50))) { toast('Check the numbers: they are in metres.', 4800); return; }
        const sides = [L, S].filter((v) => v !== null).sort((a, b) => b - a); // the bigger number is the longer side, whichever box it went in
        const next = { ...(sides.length === 2 ? { long: sides[0], short: sides[1] } : L !== null ? { long: L } : S !== null ? { short: S } : {}) };
        if (h !== null && (m.height || Math.abs(h - app.geom.height) > 0.004)) next.height = h; // the box always shows a height; it counts as measured once changed
        const trial = buildGeometry({ ...r, measure: next });
        if (!trial.ok) { toast(trial.issues[0], 4800); return; }
        r.name = name.value.trim().slice(0, 60) || r.name;
        if (h !== null && Math.abs(h - app.geom.height) > 0.004) r.camH = camHForCeiling(r.ceilRatio, h);
        r.measure = Object.keys(next).length ? next : undefined;
        persistNow();
        closeSheet();
        showWalk();
        toast('Saved.');
      } }),
    );
  });
}

/** A small camera button beside a measurement box: photograph the laser measure and the number is read into the box. */
function readButton(input) {
  return el('button', { class: 'btn btn-icon', type: 'button', 'aria-label': 'Read the number from a photo of the laser measure', title: 'Read from a photo', onclick: (e) => { e.preventDefault(); readMeterInto(input); } }, icon('i-camera'));
}

async function saveFile(filename, data) {
  if (native) {
    // inside the Android app: it writes the file to Downloads/Roomwalk
    try {
      toast('Saved to ' + (await nativeSave(filename, data)), 6000);
    } catch (e) {
      toast(e.message || 'The file could not be saved.', 6000);
    }
    return;
  }
  if (!app.downloads) {
    if (window.claude) {
      // inside the Claude page, plain downloads are blocked and only its own saver works
      toast('Saving files is not available in this view. Open Roomwalk in your phone browser to save.', 6500);
      return;
    }
    // anywhere else (the installed or hosted app), an ordinary browser download does the job
    try {
      const url = URL.createObjectURL(data instanceof Blob ? data : new Blob([data]));
      const a = el('a', { href: url, download: filename });
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      toast('Saving ' + filename, 4000);
    } catch (e) {
      toast('The file could not be saved.', 5000);
    }
    return;
  }
  try {
    const res = await app.downloads.save({ filename, data });
    toast(res.status === 'saved' ? 'Saved ' + filename : 'Sent ' + filename, 4000);
  } catch (e) {
    const code = e && e.code;
    if (code === 'declined') return;
    toast(code === 'host_unavailable' ? 'This app cannot save files. Open Roomwalk in your phone browser to save.'
      : code === 'too_large' ? 'That file is too large to save here.' : 'The file could not be saved.', 6500);
  }
}

async function savePano() {
  closeSheet();
  const blob = await canvasToBlob(app.pano, 'image/jpeg', 0.92);
  await saveFile(slugify(app.room.name) + '-panorama.jpg', blob);
}

async function exportFlow() {
  closeSheet();
  busy('Preparing files', 0);
  try {
    const r = app.room;
    const blob = await exportPackage({
      name: r.name, geom: app.geom, panoCanvas: app.pano, tilt: tiltMatrix(r.tilt.pitch, r.tilt.roll), camH: r.camH, measure: r.measure,
      onProgress: (p, label) => busy(label, p),
    });
    unbusy();
    await saveFile(slugify(r.name) + '.zip', blob);
  } catch (e) {
    console.error(e);
    unbusy();
    toast('Something went wrong while building the files.', 5000);
  }
}

/* ---------- wiring ---------- */

$('importBtn').addEventListener('click', () => $('file').click());
$('file').addEventListener('change', () => {
  const f = $('file').files && $('file').files[0];
  $('file').value = '';
  if (f) importFile(f);
});
$('sampleBtn').addEventListener('click', openSample);
$('edBack').addEventListener('click', async () => { await persistNow(); goHome(); });
$('edLevel').addEventListener('click', openLevel);
$('edHelp').addEventListener('click', openEditorHelp);
$('edCeilSlider').addEventListener('input', (e) => {
  app.room.ceilRatio = parseFloat(e.target.value);
  app.ed.ceilTouched = true;
  updateCeilOut();
  refreshOverlay();
  persistSoon();
  if ($('edBuild') && !$('edBuild').classList.contains('btn-primary')) renderPanel();
});
$('wkBack').addEventListener('click', goHome);
$('wkWalk').addEventListener('click', () => setWalkMode('walk'));
$('wkDoll').addEventListener('click', () => setWalkMode('dollhouse'));
$('wkMenu').addEventListener('click', openMenu);
$('wkMotion').addEventListener('click', toggleMotion);
// The Android app asks this when the system Back button is pressed. true = handled here, false = leave the app.
window.__rwHandleBack = () => {
  if (!$('sheet').hidden) { closeSheet(); return true; }
  if (!$('busy').hidden) return true;
  if (app.view === 'capture') { cancelCapture(); return true; }
  if (app.view === 'editor') { persistNow().then(goHome); return true; }
  if (app.view === 'walk') { goHome(); return true; }
  return false;
};
$('captureBtn').addEventListener('click', openCapture);
$('capStart').addEventListener('click', startCapture);
$('capBack').addEventListener('click', cancelCapture);
$('capCancel').addEventListener('click', cancelCapture);
$('capFinish').addEventListener('click', finishCapture);
window.addEventListener('resize', () => { if (app.capture) app.capture.resize(); });

// Offer the camera where the browser allows it (not inside the Claude page, which blocks it).
if (!window.claude && Capture.supported()) {
  $('captureBtn').hidden = false;
  $('captureBtn').classList.add('btn-primary');
  $('captureBtn').classList.remove('btn-ghost');
  $('importBtn').classList.remove('btn-primary');
  $('importBtn').classList.add('btn-ghost');
}
$('sheetClose').addEventListener('click', closeSheet);
$('sheetBackdrop').addEventListener('click', closeSheet);
window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSheet(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) persistNow(); });

// Offered only where the browser can install the app (the hosted version, not the Claude page).
let installPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  installPrompt = e;
  $('installBtn').hidden = false;
});
window.addEventListener('appinstalled', () => { installPrompt = null; $('installBtn').hidden = true; });
$('installBtn').addEventListener('click', async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  try { await installPrompt.userChoice; } catch (e) { /* closed */ }
  installPrompt = null;
  $('installBtn').hidden = true;
});

try {
  if (window.claude && window.claude.use) {
    window.claude.use('downloads').then((d) => { app.downloads = d; }).catch(() => {});
  }
} catch (e) { /* downloads stay unavailable */ }

renderRooms();

/**
 * Photograph the laser measure's display and put the number it shows into a measurement box (see meter.js).
 * The camera opens with a frame to line the main reading up in; a photo already taken can be chosen instead.
 */
function readMeterInto(input) {
  let stream = null;
  const stop = () => { if (stream) stream.getTracks().forEach((t) => t.stop()); stream = null; };
  const video = el('video', { class: 'meter-video', muted: true, playsinline: true, autoplay: true });
  const frame = el('div', { class: 'meter-frame' });
  const status = el('p', { text: 'Starting the camera…' });
  const shoot = el('button', { class: 'btn btn-primary', type: 'button', text: 'Read the display', disabled: true });
  const pick = el('button', { class: 'btn btn-ghost', type: 'button', text: 'Choose a photo instead' });
  const back = () => openSettings();
  const done = async (source) => {
    stop();
    busy('Reading the display');
    try {
      const { readMeterPhoto } = await import('./meter.js');
      const r = await readMeterPhoto(source);
      unbusy();
      if (r && r.metres) {
        const which = input.id;
        openSettings();
        const box = $(which);
        if (box) { box.value = r.metres.toFixed(3).replace(/0$/, ''); box.focus(); }
        toast(`Read ${r.text}. Check it matches the display, then Save.`, 6000);
      } else {
        toast('No measurement could be read. Try again closer and straight on, or type it in.', 6000);
      }
    } catch (e) {
      console.error(e);
      unbusy();
      toast('The photo could not be read. Type the number in instead.', 5000);
    }
  };
  openSheet('Read the laser measure', (body) => {
    body.append(
      el('div', { class: 'meter-view' }, video, frame),
      status, shoot, pick,
      el('button', { class: 'btn btn-ghost', type: 'button', text: 'Back', onclick: () => { stop(); back(); } }),
    );
  }, stop);
  shoot.onclick = () => {
    // crop to the frame: it covers the middle 80% of the width and 30% of the height of the picture as shown
    const vw = video.videoWidth, vh = video.videoHeight;
    if (!vw) return;
    const box = video.getBoundingClientRect(), fr = frame.getBoundingClientRect();
    const s = Math.max(box.width / vw, box.height / vh); // the video fills its box (object-fit: cover)
    const ox = (box.width - vw * s) / 2, oy = (box.height - vh * s) / 2;
    const x = (fr.left - box.left - ox) / s, y = (fr.top - box.top - oy) / s, w = fr.width / s, h = fr.height / s;
    const c = document.createElement('canvas');
    c.width = Math.round(w); c.height = Math.round(h);
    c.getContext('2d').drawImage(video, x, y, w, h, 0, 0, c.width, c.height);
    done(c);
  };
  pick.onclick = () => {
    const f = el('input', { type: 'file', accept: 'image/*' });
    f.onchange = () => { const file = f.files && f.files[0]; if (file) done(file); };
    f.click();
  };
  (async () => {
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } } });
      video.srcObject = stream;
      try { await video.play(); } catch (e) { /* frames still arrive */ }
      status.textContent = 'Fit the main reading inside the frame, hold still and tap Read.';
      shoot.disabled = false;
    } catch (e) {
      status.textContent = 'The camera is not available here. Choose a photo of the display instead.';
    }
  })();
}
