// Loading a 360 photo: read its header, decode it at a phone-friendly size, place it into a
// full 2:1 equirectangular canvas, and fill any parts the photo does not cover.

import { uvFromDir, IDENTITY3 } from './geom.js';

export const PANO_W = 4096;
export const PANO_H = 2048;

/* ---------- header parsing (no decode needed) ---------- */

export function parseJpegInfo(b) {
  if (b.length < 4 || b[0] !== 0xff || b[1] !== 0xd8) return null;
  let i = 2;
  let width = 0, height = 0, xmp = null;
  const XMP_HDR = 'http://ns.adobe.com/xap/1.0/\0';
  while (i + 4 <= b.length) {
    if (b[i] !== 0xff) { i++; continue; }
    let marker = b[i + 1];
    while (marker === 0xff && i + 2 < b.length) { i++; marker = b[i + 1]; }
    i += 2;
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) continue;
    if (marker === 0xd9 || marker === 0xda) break;
    const len = (b[i] << 8) | b[i + 1];
    if (marker === 0xe1 && xmp === null) {
      let ok = true;
      for (let k = 0; k < XMP_HDR.length; k++) if (b[i + 2 + k] !== XMP_HDR.charCodeAt(k)) { ok = false; break; }
      if (ok) xmp = new TextDecoder('utf-8').decode(b.subarray(i + 2 + XMP_HDR.length, Math.min(b.length, i + len)));
    }
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      height = (b[i + 3] << 8) | b[i + 4];
      width = (b[i + 5] << 8) | b[i + 6];
      break;
    }
    i += len;
  }
  return { type: 'jpeg', width, height, xmp };
}

export function parsePngInfo(b) {
  const sig = [0x89, 0x50, 0x4e, 0x47];
  if (b.length < 24 || sig.some((v, k) => b[k] !== v)) return null;
  const dv = new DataView(b.buffer, b.byteOffset, b.byteLength);
  return { type: 'png', width: dv.getUint32(16), height: dv.getUint32(20), xmp: null };
}

export function parseGPano(xmp) {
  if (!xmp || !/GPano/.test(xmp)) return null;
  const get = (k) => {
    const m = xmp.match(new RegExp(`GPano:${k}\\s*=\\s*["']([^"']+)["']`)) || xmp.match(new RegExp(`<GPano:${k}>([^<]+)</GPano:${k}>`));
    return m ? m[1].trim() : null;
  };
  const num = (k) => { const v = get(k); return v == null || isNaN(parseFloat(v)) ? null : parseFloat(v); };
  return {
    projection: get('ProjectionType'),
    fullW: num('FullPanoWidthPixels'), fullH: num('FullPanoHeightPixels'),
    cropW: num('CroppedAreaImageWidthPixels'), cropH: num('CroppedAreaImageHeightPixels'),
    cropL: num('CroppedAreaLeftPixels'), cropT: num('CroppedAreaTopPixels'),
  };
}

/**
 * Decide where the photo sits inside a full 360x180 canvas.
 * Returns {kind, x, y, w, h} in output pixels (kind: 'full' | 'gpano' | 'strip'), or {error}.
 */
export function planPlacement(srcW, srcH, gpano, outW = PANO_W, outH = PANO_H) {
  const ratio = srcW / srcH;
  if (gpano && gpano.fullW && gpano.fullH && gpano.cropW && gpano.cropH && (!gpano.projection || /equirect/i.test(gpano.projection))) {
    const s = outW / gpano.fullW;
    const x = (gpano.cropL || 0) * s, y = (gpano.cropT || 0) * s;
    const w = gpano.cropW * s, h = gpano.cropH * s;
    const full = Math.abs(w - outW) < 2 && Math.abs(h - outH) < 2;
    return { kind: full ? 'full' : 'gpano', x: full ? 0 : x, y: full ? 0 : y, w: full ? outW : w, h: full ? outH : h };
  }
  if (Math.abs(ratio - 2) < 0.04) return { kind: 'full', x: 0, y: 0, w: outW, h: outH };
  if (ratio > 2.04) {
    const h = outW / ratio; // 360 degrees wide, so the height covers 360/ratio degrees
    return { kind: 'strip', x: 0, y: (outH - h) / 2, w: outW, h };
  }
  return { error: 'This does not look like a 360 photo. A 360 photo is twice as wide as it is tall.' };
}

/* ---------- hole filling (push-pull) ---------- */

/**
 * Fill uncovered pixels by pushing colour in from covered neighbours at coarser scales.
 * rgb is premultiplied by a (both 0..1). Returns a Float32Array of unpremultiplied colour.
 */
export function pushPull(rgb, a, w, h) {
  const levels = [{ w, h, rgb, a }];
  while (levels[levels.length - 1].w > 1 || levels[levels.length - 1].h > 1) {
    const L = levels[levels.length - 1];
    const nw = Math.max(1, L.w >> 1), nh = Math.max(1, L.h >> 1);
    const nrgb = new Float32Array(nw * nh * 3), na = new Float32Array(nw * nh);
    for (let y = 0; y < nh; y++) {
      for (let x = 0; x < nw; x++) {
        let r = 0, g = 0, b = 0, al = 0, c = 0;
        for (let dy = 0; dy < 2; dy++) {
          for (let dx = 0; dx < 2; dx++) {
            const sx = Math.min(L.w - 1, x * 2 + dx), sy = Math.min(L.h - 1, y * 2 + dy);
            const si = sy * L.w + sx;
            r += L.rgb[si * 3]; g += L.rgb[si * 3 + 1]; b += L.rgb[si * 3 + 2]; al += L.a[si]; c++;
          }
        }
        const di = y * nw + x;
        nrgb[di * 3] = r / c; nrgb[di * 3 + 1] = g / c; nrgb[di * 3 + 2] = b / c;
        na[di] = Math.min(1, al / c);
      }
    }
    levels.push({ w: nw, h: nh, rgb: nrgb, a: na });
  }
  // top level: unpremultiply (or neutral grey if nothing was covered anywhere)
  const top = levels[levels.length - 1];
  let F = new Float32Array(3);
  if (top.a[0] > 1e-6) { F[0] = top.rgb[0] / top.a[0]; F[1] = top.rgb[1] / top.a[0]; F[2] = top.rgb[2] / top.a[0]; } else { F.fill(0.5); }
  for (let li = levels.length - 2; li >= 0; li--) {
    const L = levels[li], C = levels[li + 1];
    const out = new Float32Array(L.w * L.h * 3);
    for (let y = 0; y < L.h; y++) {
      const cy = (y + 0.5) / 2 - 0.5;
      const y0 = Math.max(0, Math.min(C.h - 1, Math.floor(cy))), y1 = Math.min(C.h - 1, y0 + 1);
      const fy = Math.min(1, Math.max(0, cy - y0));
      for (let x = 0; x < L.w; x++) {
        const cx = (x + 0.5) / 2 - 0.5;
        const x0 = Math.max(0, Math.min(C.w - 1, Math.floor(cx))), x1 = Math.min(C.w - 1, x0 + 1);
        const fx = Math.min(1, Math.max(0, cx - x0));
        const i = y * L.w + x;
        const al = L.a[i];
        for (let k = 0; k < 3; k++) {
          const up =
            (F[(y0 * C.w + x0) * 3 + k] * (1 - fx) + F[(y0 * C.w + x1) * 3 + k] * fx) * (1 - fy) +
            (F[(y1 * C.w + x0) * 3 + k] * (1 - fx) + F[(y1 * C.w + x1) * 3 + k] * fx) * fy;
          out[i * 3 + k] = L.rgb[i * 3 + k] + (1 - al) * up;
        }
      }
    }
    F = out;
  }
  return F;
}

/** Fill transparent areas of a canvas (browser only). */
export function fillHolesCanvas(canvas) {
  const w = canvas.width, h = canvas.height;
  const sw = 1024, sh = Math.max(1, Math.round((h * sw) / w));
  const small = document.createElement('canvas');
  small.width = sw; small.height = sh;
  const sctx = small.getContext('2d', { willReadFrequently: true });
  sctx.drawImage(canvas, 0, 0, sw, sh);
  const id = sctx.getImageData(0, 0, sw, sh);
  const d = id.data;
  const rgb = new Float32Array(sw * sh * 3), a = new Float32Array(sw * sh);
  for (let i = 0; i < sw * sh; i++) {
    const al = d[i * 4 + 3] / 255;
    a[i] = al;
    rgb[i * 3] = (d[i * 4] / 255) * al; rgb[i * 3 + 1] = (d[i * 4 + 1] / 255) * al; rgb[i * 3 + 2] = (d[i * 4 + 2] / 255) * al;
  }
  const F = pushPull(rgb, a, sw, sh);
  for (let i = 0; i < sw * sh; i++) {
    d[i * 4] = Math.max(0, Math.min(255, F[i * 3] * 255)); d[i * 4 + 1] = Math.max(0, Math.min(255, F[i * 3 + 1] * 255)); d[i * 4 + 2] = Math.max(0, Math.min(255, F[i * 3 + 2] * 255)); d[i * 4 + 3] = 255;
  }
  sctx.putImageData(id, 0, 0);
  const ctx = canvas.getContext('2d');
  ctx.save();
  ctx.globalCompositeOperation = 'destination-over';
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(small, 0, 0, w, h);
  ctx.restore();
}

function hasTransparency(canvas) {
  // sample a coarse grid; partial photos leave whole bands uncovered
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const w = canvas.width, h = canvas.height;
  const rowStep = Math.max(1, Math.floor(h / 64));
  for (let y = 0; y < h; y += rowStep) {
    const row = ctx.getImageData(0, y, w, 1).data;
    for (let x = 3; x < row.length; x += 64) if (row[x] < 250) return true;
  }
  return false;
}

/* ---------- import ---------- */

export async function readHead(file) {
  let n = 512 * 1024;
  for (let attempt = 0; attempt < 2; attempt++) {
    const buf = new Uint8Array(await file.slice(0, n).arrayBuffer());
    const info = parseJpegInfo(buf) || parsePngInfo(buf);
    if (info && info.width > 0) return info;
    if (!info || buf.length < n) return info;
    n = 4 * 1024 * 1024;
  }
  return null;
}

export async function importPanorama(file, { width = PANO_W, onStatus = () => {} } = {}) {
  const outW = width, outH = width / 2;
  onStatus('Reading photo');
  const info = await readHead(file);
  const gpano = info && parseGPano(info.xmp);
  let srcW = info && info.width, srcH = info && info.height;

  // Decode straight to a working size so a 100-megapixel photo does not exhaust memory.
  let bitmap;
  try {
    if (srcW && srcH) {
      const plan0 = planPlacement(srcW, srcH, gpano, outW, outH);
      if (plan0.error) throw new Error(plan0.error);
      const scale = Math.min(1, plan0.w / srcW);
      bitmap = await createImageBitmap(file, { resizeWidth: Math.max(2, Math.round(srcW * scale)), resizeHeight: Math.max(2, Math.round(srcH * scale)), resizeQuality: 'high' });
    } else {
      bitmap = await createImageBitmap(file);
      srcW = bitmap.width; srcH = bitmap.height;
    }
  } catch (e) {
    if (/360 photo/.test(e.message)) throw e;
    throw new Error('This photo could not be opened. Try a JPG or PNG.');
  }
  const plan = planPlacement(srcW, srcH, gpano, outW, outH);
  if (plan.error) throw new Error(plan.error);

  onStatus('Preparing panorama');
  const canvas = document.createElement('canvas');
  canvas.width = outW; canvas.height = outH;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(bitmap, plan.x, plan.y, plan.w, plan.h);
  if (bitmap.close) bitmap.close();

  let filled = false;
  if (plan.kind !== 'full' && hasTransparency(canvas)) {
    onStatus('Filling gaps');
    fillHolesCanvas(canvas);
    filled = true;
  }
  return { canvas, kind: plan.kind, filled, gpano, srcW, srcH };
}

/* ---------- sampling (used for baking textures) ---------- */

/** Bilinear lookup of an equirect ImageData along a world direction. tilt maps world -> photo frame. */
export function makeSampler(imageData, tilt = IDENTITY3) {
  const { width: W, height: H, data } = imageData;
  const t = tilt;
  return function sample(x, y, z, out) {
    const dx = t[0] * x + t[1] * y + t[2] * z;
    const dy = t[3] * x + t[4] * y + t[5] * z;
    const dz = t[6] * x + t[7] * y + t[8] * z;
    const [u, v] = uvFromDir(dx, dy, dz);
    let fx = u * W - 0.5, fy = v * H - 0.5;
    if (fy < 0) fy = 0; else if (fy > H - 1) fy = H - 1;
    let x0 = Math.floor(fx);
    const ax = fx - x0, y0 = Math.floor(fy), ay = fy - y0;
    x0 = ((x0 % W) + W) % W;
    const x1 = (x0 + 1) % W, y1 = Math.min(H - 1, y0 + 1);
    const i00 = (y0 * W + x0) * 4, i10 = (y0 * W + x1) * 4, i01 = (y1 * W + x0) * 4, i11 = (y1 * W + x1) * 4;
    for (let k = 0; k < 3; k++) {
      const top = data[i00 + k] * (1 - ax) + data[i10 + k] * ax;
      const bot = data[i01 + k] * (1 - ax) + data[i11 + k] * ax;
      out[k] = top * (1 - ay) + bot * ay;
    }
    return out;
  };
}

export function canvasToBlob(canvas, type = 'image/jpeg', quality = 0.9) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Could not encode image'))), type, quality);
  });
}

export function makeThumb(canvas, w = 320) {
  const h = Math.round((canvas.height * w) / canvas.width);
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  c.getContext('2d').drawImage(canvas, 0, 0, w, h);
  return c.toDataURL('image/jpeg', 0.7);
}
