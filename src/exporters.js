// Turning the finished room into files: textures baked from the photo, a GLB and an OBJ for 3D
// tools, a DXF and an SVG for CAD and drawing tools, all packed into one ZIP.
import * as THREE from 'three';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { makeSampler, canvasToBlob } from './pano.js';
import { signedArea } from './room.js';
import { earClip, buildDxf, buildSvgPlan } from './plans.js';
import { makeZip } from './zip.js';

const tick = () => new Promise((r) => setTimeout(r, 0));

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

/**
 * Sample the photo onto flat textures, one per wall plus the floor and ceiling.
 * ppm is pixels per metre; maxSide caps either side of a texture.
 */
export async function bakeRoom(geom, panoCanvas, tilt, { ppm = 256, maxSide = 2048, onProgress = () => {} } = {}) {
  const W = panoCanvas.width, H = panoCanvas.height;
  const img = panoCanvas.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, W, H);
  const sample = makeSampler(img, tilt);
  const px = [0, 0, 0];
  const o = [0, 0, 0];
  const { pts, yFloor, yCeil } = geom;
  const U = geom.unwarp || [1, 0, 0, 1]; // back to where each point is in the photo
  const Hh = yCeil - yFloor;
  const surfaces = [];
  const total = pts.length + 2;
  let done = 0;

  const paint = async (w, h, at) => {
    const c = makeCanvas(w, h);
    const ctx = c.getContext('2d');
    const id = ctx.createImageData(w, h);
    const d = id.data;
    for (let j = 0; j < h; j++) {
      for (let i = 0; i < w; i++) {
        at(i, j, o);
        sample(U[0] * o[0] + U[1] * o[2], o[1], U[2] * o[0] + U[3] * o[2], px);
        const k = (j * w + i) * 4;
        d[k] = px[0]; d[k + 1] = px[1]; d[k + 2] = px[2]; d[k + 3] = 255;
      }
      if ((j & 63) === 63) await tick();
    }
    ctx.putImageData(id, 0, 0);
    return c;
  };

  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const s = Math.min(ppm, maxSide / Math.max(L, Hh));
    const w = Math.max(16, Math.round(L * s)), h = Math.max(16, Math.round(Hh * s));
    const canvas = await paint(w, h, (ii, jj, out) => {
      const t = (ii + 0.5) / w;
      out[0] = a[0] + (b[0] - a[0]) * t;
      out[1] = yCeil - ((jj + 0.5) / h) * Hh;
      out[2] = a[1] + (b[1] - a[1]) * t;
    });
    surfaces.push({ kind: 'wall', index: i, name: 'Wall' + geom.edges[i].label, canvas, a, b });
    onProgress(++done / total, 'Wall ' + geom.edges[i].label);
  }

  const xs = pts.map((p) => p[0]), zs = pts.map((p) => p[1]);
  const minx = Math.min(...xs), maxx = Math.max(...xs), minz = Math.min(...zs), maxz = Math.max(...zs);
  const bw = maxx - minx, bh = maxz - minz;
  const s = Math.min(ppm, maxSide / Math.max(bw, bh));
  const fw = Math.max(16, Math.round(bw * s)), fh = Math.max(16, Math.round(bh * s));
  const bbox = { minx, minz, bw, bh };
  for (const [kind, y, name] of [['floor', yFloor, 'Floor'], ['ceiling', yCeil, 'Ceiling']]) {
    const canvas = await paint(fw, fh, (ii, jj, out) => {
      out[0] = minx + ((ii + 0.5) / fw) * bw;
      out[1] = y;
      out[2] = minz + ((jj + 0.5) / fh) * bh;
    });
    surfaces.push({ kind, name, canvas, bbox });
    onProgress(++done / total, name);
  }
  return surfaces;
}

/** Positions (floor at y = 0), UVs (glTF convention, v measured from the top) and indices for one surface. */
export function surfaceMesh(geom, surface) {
  const yF = geom.yFloor;
  const Y0 = 0, Y1 = geom.yCeil - yF;
  const s = Math.sign(signedArea(geom.pts)) || 1;
  if (surface.kind === 'wall') {
    const { a, b } = surface;
    const positions = [a[0], Y0, a[1], b[0], Y0, b[1], b[0], Y1, b[1], a[0], Y1, a[1]];
    const uvs = [0, 1, 1, 1, 1, 0, 0, 0];
    const indices = s > 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2];
    return { positions, uvs, indices };
  }
  const y = surface.kind === 'floor' ? Y0 : Y1;
  const wantY = surface.kind === 'floor' ? 1 : -1;
  const { minx, minz, bw, bh } = surface.bbox;
  const positions = [], uvs = [];
  for (const p of geom.pts) {
    positions.push(p[0], y, p[1]);
    uvs.push((p[0] - minx) / bw, (p[1] - minz) / bh);
  }
  const indices = [];
  for (const t of earClip(geom.pts)) {
    const [a, b, c] = t;
    const ux = positions[b * 3] - positions[a * 3], uz = positions[b * 3 + 2] - positions[a * 3 + 2];
    const vx = positions[c * 3] - positions[a * 3], vz = positions[c * 3 + 2] - positions[a * 3 + 2];
    const ny = uz * vx - ux * vz;
    indices.push(...(ny * wantY >= 0 ? [a, b, c] : [a, c, b]));
  }
  return { positions, uvs, indices };
}

export function buildExportGroup(geom, surfaces) {
  const group = new THREE.Group();
  group.name = 'Room';
  for (const surf of surfaces) {
    const m = surfaceMesh(geom, surf);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(m.positions, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(m.uvs, 2));
    g.setIndex(m.indices);
    g.computeVertexNormals();
    const tex = new THREE.CanvasTexture(surf.canvas);
    tex.flipY = false;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.userData.mimeType = 'image/jpeg';
    const mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: tex, side: THREE.FrontSide }));
    mesh.name = surf.name;
    group.add(mesh);
  }
  return group;
}

export async function buildGlb(geom, surfaces) {
  const group = buildExportGroup(geom, surfaces);
  const buf = await new GLTFExporter().parseAsync(group, { binary: true });
  group.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.map.dispose(); o.material.dispose(); } });
  return new Uint8Array(buf);
}

export function buildObj(geom, surfaces, base) {
  const obj = ['# Exported by Roomwalk. Units: metres, Y up, floor at Y = 0.', `mtllib ${base}.mtl`];
  const mtl = ['# Roomwalk materials'];
  let vo = 1, to = 1;
  for (const surf of surfaces) {
    const m = surfaceMesh(geom, surf);
    const mat = surf.name;
    mtl.push(`newmtl ${mat}`, 'Ka 1 1 1', 'Kd 1 1 1', 'illum 1', `map_Kd ${base}_${mat}.jpg`, '');
    obj.push(`o ${mat}`, `usemtl ${mat}`);
    for (let i = 0; i < m.positions.length; i += 3) obj.push(`v ${m.positions[i].toFixed(5)} ${m.positions[i + 1].toFixed(5)} ${m.positions[i + 2].toFixed(5)}`);
    for (let i = 0; i < m.uvs.length; i += 2) obj.push(`vt ${m.uvs[i].toFixed(5)} ${(1 - m.uvs[i + 1]).toFixed(5)}`);
    for (let i = 0; i < m.indices.length; i += 3) {
      const t = [m.indices[i], m.indices[i + 1], m.indices[i + 2]];
      obj.push('f ' + t.map((k) => `${vo + k}/${to + k}`).join(' '));
    }
    vo += m.positions.length / 3;
    to += m.uvs.length / 2;
  }
  return { obj: obj.join('\n') + '\n', mtl: mtl.join('\n') + '\n' };
}

export function slugify(name) {
  const s = String(name || 'room').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  return s || 'room';
}

async function bytes(blob) {
  return new Uint8Array(await blob.arrayBuffer());
}

/** Everything in one ZIP. Returns a Blob. */
/** README lines on where the room's size comes from. */
export function scaleNote(geom, measure, camH, h) {
  const m = measure || {}, g = geom.measured;
  const got = [];
  if (m.height) got.push(`${Number(h).toFixed(2)} m floor to ceiling`);
  if (g && m.long) got.push(`${g.long.toFixed(2)} m along the longer side`);
  if (g && m.short) got.push(`${g.short.toFixed(2)} m across the shorter side`);
  if (got.length === 3) return [`Sized to the measurements entered in Roomwalk: ${got.join(', ')} (sides wall to wall).`];
  const guess = `an assumed camera height of ${(camH ?? 1.5).toFixed(2)} m, which gives a ceiling height of ${h} m`;
  if (!got.length) return [`Scale is approximate. It comes from ${guess}.`, 'To make it exact, enter measured sizes in Room settings and export again.'];
  return [`Sized to the measurements entered in Roomwalk: ${got.join(', ')} (sides wall to wall).`, m.height ? 'The rest is in proportion from the photo.' : `The height is a guess, from ${guess}.`];
}

export async function exportPackage({ name, geom, panoCanvas, tilt, camH, measure, onProgress = () => {} }) {
  const slug = slugify(name);
  const surfaces = await bakeRoom(geom, panoCanvas, tilt, { onProgress: (p, label) => onProgress(p * 0.7, 'Baking ' + label) });

  onProgress(0.72, 'Building 3D model');
  const glb = await buildGlb(geom, surfaces);
  const { obj, mtl } = buildObj(geom, surfaces, slug);

  onProgress(0.82, 'Packing textures');
  const files = [];
  files.push({ name: `${slug}.glb`, data: glb });
  files.push({ name: `${slug}.obj`, data: obj });
  files.push({ name: `${slug}.mtl`, data: mtl });
  for (const s of surfaces) files.push({ name: `${slug}_${s.name}.jpg`, data: await bytes(await canvasToBlob(s.canvas, 'image/jpeg', 0.9)) });

  onProgress(0.94, 'Drawing plan');
  files.push({ name: `${slug}.dxf`, data: buildDxf(geom, name) });
  files.push({ name: `${slug}-plan.svg`, data: buildSvgPlan(geom, name) });
  files.push({ name: `${slug}-panorama.jpg`, data: await bytes(await canvasToBlob(panoCanvas, 'image/jpeg', 0.92)) });

  const h = geom.height.toFixed(2);
  files.push({
    name: 'README.txt',
    data: [
      `Roomwalk export: ${name}`,
      '',
      `${slug}.glb          textured 3D room (open in Blender, Windows 3D Viewer, Quick Look, most web viewers)`,
      `${slug}.obj/.mtl    the same room for tools that read OBJ (keep the .jpg textures beside them)`,
      `${slug}.dxf          walls, floor and ceiling as 3D faces plus the footprint and wall letters (CAD)`,
      `${slug}-plan.svg    floor plan with wall letters A, B, C... and the photo spot`,
      `${slug}-panorama.jpg the 360 photo the room was built from`,
      '',
      'Units are metres. GLB/OBJ: Y is up, floor at Y = 0. DXF: Z is up, floor at Z = 0.',
      'Walls face into the room, so from outside the near walls are see-through (a dollhouse view).',
      '',
      ...scaleNote(geom, measure, camH, h),
      'Furniture and other objects are only painted onto the walls and floor, they are not 3D.',
      '',
    ].join('\n'),
  });
  onProgress(0.98, 'Zipping');
  const zip = makeZip(files);
  onProgress(1, 'Done');
  return zip;
}
