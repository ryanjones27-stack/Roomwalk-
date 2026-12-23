// Reading a laser measure's display from a photo, on the phone, with no network.
//
// The picture is cropped to the frame the person lined the main reading up in, cleaned up (grey, the digits made dark
// on light, contrast stretched) and read with Tesseract, an open-source text reader, whose files ship with the app
// (ocr/). It is read twice: once as it is, and once with the strokes thickened so that the bars of segment digits
// join up into shapes the reader knows. The number written largest wins, since a laser measure shows the latest
// reading big and older ones small. The result always goes into the box for the person to check, never straight
// into the room.

const OCR_DIR = 'ocr/';
let workerPromise = null;

/** Start the reader (once). It loads about 7 MB from the app's own files, so the first read takes a few seconds. */
function getWorker() {
  if (!workerPromise) {
    workerPromise = (async () => {
      const { createWorker } = await import('tesseract.js');
      const base = new URL(OCR_DIR, location.href).href;
      const worker = await createWorker('eng', 1, {
        workerPath: base + 'worker.min.js',
        corePath: base + 'tesseract-core-simd-lstm.wasm.js',
        langPath: base.replace(/\/$/, ''),
        cacheMethod: 'none', // the files are local already; nothing to keep
        workerBlobURL: false,
        gzip: true,
      });
      await worker.setParameters({ tessedit_char_whitelist: '0123456789.,m', tessedit_pageseg_mode: '11' }); // sparse text: numbers anywhere
      return worker;
    })();
    workerPromise.catch(() => { workerPromise = null; });
  }
  return workerPromise;
}

/**
 * Turn what the reader saw into metres. Accepts "2.613", "2,613", "2.613m" and "2613" (four digits with no decimal point are
 * taken as millimetres) and similar. Returns null for anything that is not a plausible room size.
 */
export function toMetres(text) {
  const t = String(text || '').replace(/\s+/g, '').replace(/m+$/i, '');
  let m = /^(\d{1,3})[.,](\d{1,4})$/.exec(t);
  let v = null;
  if (m) v = parseFloat(m[1] + '.' + m[2]);
  else if ((m = /^\d{4}$/.exec(t))) v = parseInt(t, 10) / 1000; // millimetres
  if (v === null || !(v >= 0.3 && v <= 60)) return null;
  return v;
}

/** From the words the reader found ({ text, confidence, bbox }), the reading most likely to be the main one. */
export function pickReading(words) {
  let best = null;
  for (const w of words) {
    const metres = toMetres(w.text);
    if (metres === null) continue;
    const h = w.bbox.y1 - w.bbox.y0;
    const score = h * (0.5 + Math.max(0, Math.min(100, w.confidence)) / 200); // size first, then how sure the reader was
    if (!best || score > best.score) best = { metres, text: w.text.replace(/m$/i, '') + ' m', confidence: w.confidence, height: h, score };
  }
  return best;
}

/**
 * Prepare a picture for reading: grey, scaled so the crop is about 1200 px wide, dark digits on a light ground
 * (a lit display shows light digits on dark, so it is turned round), contrast stretched. thicken > 0 also spreads the
 * dark strokes by that many pixels, so separate bars of a segment digit merge.
 */
export function prepare(source, { thicken = 0 } = {}) {
  const sw = source.videoWidth || source.naturalWidth || source.width, sh = source.videoHeight || source.naturalHeight || source.height;
  const scale = Math.min(3, 1200 / sw);
  const w = Math.max(1, Math.round(sw * scale)), h = Math.max(1, Math.round(sh * scale));
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(source, 0, 0, w, h);
  const id = ctx.getImageData(0, 0, w, h), d = id.data;
  const g = new Uint8ClampedArray(w * h);
  const hist = new Uint32Array(256);
  for (let i = 0; i < w * h; i++) { const v = (d[4 * i] * 299 + d[4 * i + 1] * 587 + d[4 * i + 2] * 114) / 1000; g[i] = v; hist[g[i]]++; }
  // Otsu's threshold, to tell digit from ground
  let sum = 0; for (let i = 0; i < 256; i++) sum += i * hist[i];
  let sB = 0, wB = 0, best = 0, thr = 128;
  for (let t = 0; t < 256; t++) {
    wB += hist[t]; if (!wB) continue;
    const wF = w * h - wB; if (!wF) break;
    sB += t * hist[t];
    const mB = sB / wB, mF = (sum - sB) / wF, between = wB * wF * (mB - mF) ** 2;
    if (between > best) { best = between; thr = t; }
  }
  // the ground is whichever side has more pixels; make it light
  let dark = 0; for (let i = 0; i < w * h; i++) if (g[i] < thr) dark++;
  const invert = dark > (w * h) / 2;
  let ink = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) ink[i] = (invert ? g[i] > thr : g[i] < thr) ? 1 : 0;
  if (thicken > 0) {
    const r = thicken, tmp = new Uint8Array(w * h);
    for (let y = 0; y < h; y++) { // spread along rows, then columns
      let run = -1e9;
      for (let x = 0; x < w; x++) { if (ink[y * w + x]) run = x; tmp[y * w + x] = x - run <= r ? 1 : 0; }
      run = 1e9;
      for (let x = w - 1; x >= 0; x--) { if (ink[y * w + x]) run = x; if (run - x <= r) tmp[y * w + x] = 1; }
    }
    const out = new Uint8Array(w * h);
    for (let x = 0; x < w; x++) {
      let run = -1e9;
      for (let y = 0; y < h; y++) { if (tmp[y * w + x]) run = y; out[y * w + x] = y - run <= r ? 1 : 0; }
      run = 1e9;
      for (let y = h - 1; y >= 0; y--) { if (tmp[y * w + x]) run = y; if (run - y <= r) out[y * w + x] = 1; }
    }
    ink = out;
  }
  for (let i = 0; i < w * h; i++) { const v = ink[i] ? 0 : 255; d[4 * i] = d[4 * i + 1] = d[4 * i + 2] = v; d[4 * i + 3] = 255; }
  ctx.putImageData(id, 0, 0);
  return c;
}

const SEGMENT_DIGITS = { abcdef: '0', bc: '1', abdeg: '2', abcdg: '3', bcfg: '4', acdfg: '5', acdefg: '6', abc: '7', abcdefg: '8', abcdfg: '9', abcdf: '9', acdef: '6', abcf: '7' };

/**
 * A reader for segment digits (the bar-shaped digits of most laser measures), which Tesseract often misses. On a
 * prepared picture (dark ink on white) it takes the tallest line of ink, straightens the usual forward slant, splits it
 * into characters at empty columns, and for each looks at the seven places a bar can be. Returns
 * { text, confidence, bbox } or null.
 */
export function readSegments(canvas) {
  const w = canvas.width, h = canvas.height;
  const d = canvas.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, h).data;
  const ink = (x, y) => d[4 * (y * w + x)] < 128;
  // rows with ink, grouped into lines; keep the tallest
  const rowInk = new Uint32Array(h);
  for (let y = 0; y < h; y++) { let n = 0; for (let x = 0; x < w; x++) if (ink(x, y)) n++; rowInk[y] = n; }
  const minRow = Math.max(2, w * 0.01);
  let best = null;
  for (let y = 0; y < h;) {
    if (rowInk[y] < minRow) { y++; continue; }
    let y1 = y; while (y1 < h && rowInk[y1] >= minRow) y1++;
    if (!best || y1 - y > best[1] - best[0]) best = [y, y1];
    y = y1;
  }
  if (!best || best[1] - best[0] < 12) return null;
  const [top, bot] = best, H = bot - top;
  // straighten the slant: the shear that leaves the most empty columns between characters
  const cols = (k) => {
    const c = new Uint32Array(w + H);
    for (let y = top; y < bot; y++) { const off = Math.round((bot - y) * k); for (let x = 0; x < w; x++) if (ink(x, y)) c[x - off + H] += 1; }
    return c;
  };
  let bestK = 0, bestEmpty = -1;
  for (let k = 0; k <= 0.3; k += 0.025) {
    const c = cols(k); let e = 0; for (let i = 0; i < c.length; i++) if (c[i] === 0) e++;
    if (e > bestEmpty) { bestEmpty = e; bestK = k; }
  }
  const sheared = (x, y) => { const sx = x + Math.round((bot - y) * bestK) - H; return sx >= 0 && sx < w && ink(sx, y); };
  const c = cols(bestK);
  const runs = [];
  for (let i = 0; i < c.length;) {
    if (c[i] === 0) { i++; continue; }
    let j = i; while (j < c.length && c[j] > 0) j++;
    runs.push([i, j]); i = j;
  }
  let text = '', fails = 0, left = Infinity, right = -Infinity;
  for (const [x0, x1] of runs) {
    const cw = x1 - x0;
    let y0 = bot, y1 = top;
    for (let y = top; y < bot; y++) for (let x = x0; x < x1; x++) if (sheared(x, y)) { if (y < y0) y0 = y; if (y > y1) y1 = y; }
    const ch = y1 - y0 + 1;
    if (ch < H * 0.3 && y0 > top + H * 0.55 && cw < H * 0.35) { text += '.'; continue; } // a small blob low down: the point
    if (ch < H * 0.6) { fails++; continue; } // something else (a unit sign, a mark)
    left = Math.min(left, x0); right = Math.max(right, x1);
    if (cw < H * 0.3) { text += '1'; continue; }
    const frac = (fx0, fx1, fy0, fy1) => { // share of ink in a box given as fractions of the character
      let n = 0, t = 0;
      const ax = Math.round(x0 + fx0 * cw), bx = Math.round(x0 + fx1 * cw), ay = Math.round(y0 + fy0 * ch), by = Math.round(y0 + fy1 * ch);
      for (let y = ay; y < by; y++) for (let x = ax; x < bx; x++) { t++; if (sheared(x, y)) n++; }
      return t ? n / t : 0;
    };
    const on = {
      a: frac(0.3, 0.7, 0, 0.12), g: frac(0.3, 0.7, 0.44, 0.56), d: frac(0.3, 0.7, 0.88, 1),
      f: frac(0, 0.22, 0.18, 0.4), b: frac(0.78, 1, 0.18, 0.4), e: frac(0, 0.22, 0.6, 0.82), c: frac(0.78, 1, 0.6, 0.82),
    };
    const key = 'abcdefg'.split('').filter((k) => on[k] > 0.35).join('');
    const digit = SEGMENT_DIGITS[key];
    if (digit) text += digit; else { text += '?'; fails++; }
  }
  text = text.replace(/^\.+|\.+$/g, '');
  if (!/^\d+(\.\d+)?$/.test(text)) return null;
  return { text, confidence: Math.max(0, 92 - fails * 15), bbox: { x0: left - H, x1: right - H, y0: top, y1: bot } };
}

/** Load a photo file into something drawable, the right way up. */
async function loadImage(file) {
  if (typeof createImageBitmap === 'function') {
    try { return await createImageBitmap(file, { imageOrientation: 'from-image' }); } catch (e) { /* fall through */ }
  }
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    return img;
  } finally { URL.revokeObjectURL(url); }
}

/**
 * Read the main measurement from a photo (a File or Blob) or from a canvas already cropped to the display.
 * Returns { metres, text, confidence } or null when no plausible measurement was found.
 */
export async function readMeterPhoto(source) {
  const img = source instanceof Blob ? await loadImage(source) : source;
  const worker = await getWorker();
  const words = [];
  const w0 = img.videoWidth || img.naturalWidth || img.width;
  const stroke = Math.max(2, Math.round(Math.min(3, 1200 / w0) * w0 / 300)); // about a third of a segment gap
  const plain = prepare(img);
  const seg = readSegments(plain);
  let ocr = null;
  for (const thicken of [0, stroke]) {
    const { data } = await worker.recognize(thicken ? prepare(img, { thicken }) : plain, {}, { blocks: true });
    for (const b of data.blocks || []) for (const p of b.paragraphs) for (const l of p.lines) {
      for (const wd of l.words) words.push({ text: wd.text, confidence: wd.confidence, bbox: wd.bbox });
      words.push({ text: l.text.replace(/\s+/g, ''), confidence: l.confidence, bbox: l.bbox }); // "2 . 613" split into words
    }
    ocr = pickReading(words);
    if (ocr && ocr.confidence >= 75) break;
  }
  const segPick = seg ? pickReading([seg]) : null;
  // Two readers: Tesseract knows ordinary lettering, the segment reader knows bar digits. When they agree, or Tesseract
  // is sure, take Tesseract's; otherwise a clean segment read is the better bet.
  if (ocr && segPick && Math.abs(ocr.metres - segPick.metres) < 1e-9) return { ...ocr, confidence: Math.max(ocr.confidence, segPick.confidence) };
  const pointed = (r) => /[.,]/.test(r.text);
  if (ocr && ocr.confidence >= 70 && (pointed(ocr) || !segPick || !pointed(segPick))) return ocr;
  return segPick || ocr;
}
