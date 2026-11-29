// Serves files from disk to a Playwright page without running a server process.
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2', '.txt': 'text/plain' };

export const ORIGIN = 'https://rw.local';
export const ROOT = fileURLToPath(new URL('..', import.meta.url)).replace(/\/$/, '');
export const TMP = join(tmpdir(), 'roomwalk-test');

// Serves `root` at the fake origin. `mounts` (url prefix -> folder) can map several folders instead, and `origin` can be
// another address, which is how the Android app's own address is imitated.
export async function attachFiles(page, root, { origin = ORIGIN, mounts = [['/', root]] } = {}) {
  await page.route(origin + '/**', (route) => {
    const url = new URL(route.request().url());
    let p = decodeURIComponent(url.pathname);
    if (p.endsWith('/')) p += 'index.html';
    const mount = mounts.find(([prefix]) => p.startsWith(prefix));
    if (!mount) return route.fulfill({ status: 404, body: 'not found: ' + p });
    const dir = mount[1];
    const file = join(dir, p.slice(mount[0].length));
    if (!file.startsWith(dir) || !existsSync(file) || !statSync(file).isFile()) return route.fulfill({ status: 404, body: 'not found: ' + p });
    return route.fulfill({ status: 200, contentType: TYPES[extname(file)] || 'application/octet-stream', body: readFileSync(file) });
  });
}
