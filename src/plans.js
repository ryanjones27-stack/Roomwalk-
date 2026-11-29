// CAD and drawing outputs that need no 3D library: DXF and an SVG floor plan.
import { signedArea } from './room.js';

const f = (n) => (Math.abs(n) < 1e-9 ? 0 : n).toFixed(4);

/**
 * DXF (AutoCAD R12 text format, the most widely accepted). Units are metres, Z is up, the floor is
 * Z = 0. Walls, floor and ceiling are 3DFACE entities; the footprint is a closed polyline.
 * Scene (x, y, z) maps to CAD (x, -z, y - yFloor).
 */
export function buildDxf(geom, name = 'Roomwalk') {
  const { pts, yFloor, yCeil } = geom;
  const H = yCeil - yFloor;
  const cad = (x, z, y) => [x, -z, y - yFloor];
  const L = [];
  const g = (code, value) => { L.push(String(code), String(value)); };
  const point = (base, p) => { g(base, f(p[0])); g(base + 10, f(p[1])); g(base + 20, f(p[2])); };

  g(0, 'SECTION'); g(2, 'HEADER');
  g(9, '$ACADVER'); g(1, 'AC1009');
  g(9, '$INSUNITS'); g(70, 6);
  g(0, 'ENDSEC');

  g(0, 'SECTION'); g(2, 'TABLES');
  g(0, 'TABLE'); g(2, 'LAYER'); g(70, 5);
  [['WALLS', 7], ['FLOOR', 8], ['CEILING', 9], ['OUTLINE', 3], ['LABELS', 2]].forEach(([n, c]) => {
    g(0, 'LAYER'); g(2, n); g(70, 0); g(62, c); g(6, 'CONTINUOUS');
  });
  g(0, 'ENDTAB');
  g(0, 'ENDSEC');

  g(0, 'SECTION'); g(2, 'ENTITIES');
  const face = (layer, a, b, c, d) => {
    g(0, '3DFACE'); g(8, layer);
    point(10, a); point(11, b); point(12, c); point(13, d || c);
  };
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const a = pts[i], b = pts[(i + 1) % n];
    face('WALLS', cad(a[0], a[1], yFloor), cad(b[0], b[1], yFloor), cad(b[0], b[1], yCeil), cad(a[0], a[1], yCeil));
  }
  // triangulate the floor and ceiling as a fan around the first corner that keeps triangles inside (ear clipping)
  for (const t of earClip(pts)) {
    face('FLOOR', cad(pts[t[0]][0], pts[t[0]][1], yFloor), cad(pts[t[1]][0], pts[t[1]][1], yFloor), cad(pts[t[2]][0], pts[t[2]][1], yFloor));
    face('CEILING', cad(pts[t[0]][0], pts[t[0]][1], yCeil), cad(pts[t[1]][0], pts[t[1]][1], yCeil), cad(pts[t[2]][0], pts[t[2]][1], yCeil));
  }
  // footprint
  g(0, 'POLYLINE'); g(8, 'OUTLINE'); g(66, 1); g(70, 1); point(10, [0, 0, 0]);
  for (const p of pts) {
    const c = cad(p[0], p[1], yFloor);
    g(0, 'VERTEX'); g(8, 'OUTLINE'); point(10, [c[0], c[1], 0]);
  }
  g(0, 'SEQEND'); g(8, 'OUTLINE');
  // wall letters so measurements can be added by hand later
  const cx = pts.reduce((s, p) => s + p[0], 0) / n, cz = pts.reduce((s, p) => s + p[1], 0) / n;
  geom.edges.forEach((e) => {
    const mx = (e.a[0] + e.b[0]) / 2, mz = (e.a[1] + e.b[1]) / 2;
    const dx = cx - mx, dz = cz - mz, d = Math.hypot(dx, dz) || 1;
    const c = cad(mx + (dx / d) * 0.25, mz + (dz / d) * 0.25, yFloor);
    g(0, 'TEXT'); g(8, 'LABELS'); point(10, [c[0], c[1], 0]); g(40, 0.2); g(1, e.label); g(72, 1); point(11, [c[0], c[1], 0]);
  });
  g(0, 'ENDSEC');
  g(0, 'EOF');
  void H; void name;
  return L.join('\n') + '\n';
}

/** Ear-clipping triangulation of a simple polygon given as [x, z] points. Returns index triples. */
export function earClip(pts) {
  const n = pts.length;
  const idx = [...Array(n).keys()];
  if (signedArea(pts) < 0) idx.reverse();
  const tris = [];
  const cross = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  const inside = (p, a, b, c) => cross(a, b, p) >= 0 && cross(b, c, p) >= 0 && cross(c, a, p) >= 0;
  let guard = 0;
  while (idx.length > 3 && guard++ < 10000) {
    let clipped = false;
    for (let i = 0; i < idx.length; i++) {
      const i0 = idx[(i + idx.length - 1) % idx.length], i1 = idx[i], i2 = idx[(i + 1) % idx.length];
      const a = pts[i0], b = pts[i1], c = pts[i2];
      if (cross(a, b, c) <= 1e-12) continue; // reflex or flat
      let ok = true;
      for (const j of idx) {
        if (j === i0 || j === i1 || j === i2) continue;
        if (inside(pts[j], a, b, c)) { ok = false; break; }
      }
      if (!ok) continue;
      tris.push([i0, i1, i2]);
      idx.splice(i, 1);
      clipped = true;
      break;
    }
    if (!clipped) break;
  }
  if (idx.length === 3) tris.push([idx[0], idx[1], idx[2]]);
  return tris;
}

/** A clean floor plan as SVG, with wall letters and the photo spot. No dimensions: those are yours to add. */
export function buildSvgPlan(geom, title = 'Room') {
  const { pts } = geom;
  const xs = pts.map((p) => p[0]), zs = pts.map((p) => p[1]);
  const minx = Math.min(...xs, 0), maxx = Math.max(...xs, 0), minz = Math.min(...zs, 0), maxz = Math.max(...zs, 0);
  const pad = 0.6;
  const W = maxx - minx + pad * 2, H = maxz - minz + pad * 2;
  const S = 800 / Math.max(W, H);
  const X = (x) => ((x - minx + pad) * S).toFixed(1);
  const Z = (z) => ((z - minz + pad) * S).toFixed(1);
  const vw = Math.round(W * S), vh = Math.round(H * S);
  const poly = pts.map((p) => `${X(p[0])},${Z(p[1])}`).join(' ');
  const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length, cz = pts.reduce((s, p) => s + p[1], 0) / pts.length;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const labels = geom.edges.map((e) => {
    const mx = (e.a[0] + e.b[0]) / 2, mz = (e.a[1] + e.b[1]) / 2;
    const dx = cx - mx, dz = cz - mz, d = Math.hypot(dx, dz) || 1;
    return `<text x="${X(mx + (dx / d) * 0.32)}" y="${Z(mz + (dz / d) * 0.32)}" text-anchor="middle" dominant-baseline="central" font-family="system-ui, sans-serif" font-size="26" font-weight="700" fill="#1b2430">${esc(e.label)}</text>`;
  }).join('\n  ');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vw} ${vh}" width="${vw}" height="${vh}">
  <title>${esc(title)} floor plan</title>
  <desc>Outline from a 360 photo. Scale is approximate; add real measurements.</desc>
  <rect width="100%" height="100%" fill="#ffffff"/>
  <polygon points="${poly}" fill="#eef3f8" stroke="#1b2430" stroke-width="5" stroke-linejoin="round"/>
  ${labels}
  <circle cx="${X(0)}" cy="${Z(0)}" r="7" fill="#e6a100" stroke="#1b2430" stroke-width="2"/>
  <text x="${X(0)}" y="${(parseFloat(Z(0)) - 14).toFixed(1)}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" fill="#5a6572">photo spot</text>
</svg>
`;
}
