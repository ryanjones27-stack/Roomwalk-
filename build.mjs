import { build } from 'esbuild';
import { mkdirSync, copyFileSync, readFileSync, writeFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';

const target = process.argv[2] || 'all';
mkdirSync('test/out', { recursive: true });
mkdirSync('dist', { recursive: true });

const version = JSON.parse(readFileSync('package.json', 'utf8')).version;
const common = { bundle: true, format: 'iife', target: 'es2020', logLevel: 'info', sourcemap: false, define: { __APP_VERSION__: JSON.stringify(version) } };

if (target === 'test' || target === 'all') {
  await build({ ...common, entryPoints: ['test/harness.js'], outfile: 'test/out/harness.js' });
  await build({ ...common, entryPoints: ['test/rig.js'], outfile: 'test/out/rig.js' });
}

// The laser-measure reader (Tesseract) runs from the app's own files, so it works with no network.
function copyOcr(dir) {
  mkdirSync(dir + '/ocr', { recursive: true });
  const core = existsSync('node_modules/tesseract.js/node_modules/tesseract.js-core') ? 'node_modules/tesseract.js/node_modules/tesseract.js-core' : 'node_modules/tesseract.js-core';
  copyFileSync('node_modules/tesseract.js/dist/worker.min.js', dir + '/ocr/worker.min.js');
  copyFileSync(core + '/tesseract-core-simd-lstm.wasm.js', dir + '/ocr/tesseract-core-simd-lstm.wasm.js');
  copyFileSync('node_modules/@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz', dir + '/ocr/eng.traineddata.gz');
}

if (target === 'app' || target === 'all') {
  await build({ ...common, entryPoints: ['src/main.js'], outfile: 'dist/app.js', minify: true, legalComments: 'none' });
  copyFileSync('src/index.html', 'dist/index.html');
  copyOcr('dist');
  for (const f of readdirSync('public')) if (statSync('public/' + f).isFile()) copyFileSync('public/' + f, 'dist/' + f);
  // A local stand-in for the publish skeleton, so the page can be opened and tested outside the viewer.
  const page = readFileSync('src/index.html', 'utf8');
  writeFileSync('dist/test.html', `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>:root{color-scheme:light;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0;font:14px system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}</style></head><body>${page}</body></html>`);
}

// The hosted site (GitHub Pages serves the docs/ folder): a complete page, a web manifest, icons and an offline service worker.
if (target === 'site' || target === 'all') {
  mkdirSync('docs/icons', { recursive: true });
  await build({ ...common, entryPoints: ['src/main.js'], outfile: 'docs/app.js', minify: true, legalComments: 'eof' });
  for (const f of readdirSync('public')) if (statSync('public/' + f).isFile()) copyFileSync('public/' + f, 'docs/' + f);
  for (const f of readdirSync('public/icons')) copyFileSync('public/icons/' + f, 'docs/icons/' + f);
  mkdirSync('docs/fonts', { recursive: true });
  for (const f of readdirSync('public/fonts')) copyFileSync('public/fonts/' + f, 'docs/fonts/' + f);
  copyFileSync('src/manifest.webmanifest', 'docs/manifest.webmanifest');
  writeFileSync('docs/.nojekyll', '');
  copyOcr('docs');

  // the hosted site and the Android app use fonts shipped with them, so nothing is requested from Google
  const fontsCss = readFileSync('src/fonts.css', 'utf8');
  const body = readFileSync('src/index.html', 'utf8')
    .replace(/<title>[^<]*<\/title>\s*/, '')
    .replace(/<meta name="claude:viewport-fit-sides"[^>]*>\s*/, '')
    .replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^>]*>/, () => `<style>\n${fontsCss}</style>`);
  const version = createHash('sha256').update(readFileSync('docs/app.js')).update(body).digest('hex').slice(0, 10);
  writeFileSync('docs/sw.js', readFileSync('src/sw.js', 'utf8').replace('__VERSION__', version));
  writeFileSync('docs/index.html', `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#0a1522">
<meta name="color-scheme" content="dark">
<meta name="description" content="Turn a 360° photo into a 3D room you can walk through.">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" sizes="192x192" href="icons/icon-192.png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<title>Roomwalk</title>
<style>:root{color-scheme:dark;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0;font:14px system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}</style>
</head>
<body>
${body}
<script>
if ('serviceWorker' in navigator && !window.RoomwalkNative && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
}
</script>
</body>
</html>
`);
  console.log('site built in docs/ (service worker version ' + version + ')');
}
