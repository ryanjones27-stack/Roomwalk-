// Runs the real service-worker file against a small in-memory imitation of the browser's cache and fetch.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { ROOT } from './serve.mjs';

const src = readFileSync(ROOT + '/docs/sw.js', 'utf8');
const VERSION = /const VERSION = '([0-9a-f]+)'/.exec(src)[1];
assert.ok(VERSION.length >= 8, 'the build stamped a version into the worker');

class FakeResponse {
  constructor(body, init = {}) { this.body = body; this.status = init.status ?? 200; this.ok = this.status >= 200 && this.status < 300; this.type = init.type || 'basic'; }
  clone() { return new FakeResponse(this.body, { status: this.status }); }
  static error() { const r = new FakeResponse('', { status: 0 }); r.type = 'error'; return r; }
}
function makeEnv({ online = true, network = {} } = {}) {
  const stores = new Map();
  const handlers = {};
  const log = { skipWaiting: 0, claim: 0, fetched: [], added: [] };
  const caches = {
    open: async (name) => {
      if (!stores.has(name)) stores.set(name, new Map());
      const m = stores.get(name);
      return {
        addAll: async (urls) => { log.added.push(...urls); urls.forEach((u) => m.set(new URL(u, 'https://x.test/app/').href, new FakeResponse('cached:' + u))); },
        put: async (req, res) => { m.set(req.url, res); },
        match: async (req) => m.get(typeof req === 'string' ? new URL(req, 'https://x.test/app/').href : req.url),
      };
    },
    keys: async () => [...stores.keys()],
    delete: async (n) => stores.delete(n),
    match: async (req) => { for (const m of stores.values()) { const k = typeof req === 'string' ? new URL(req, 'https://x.test/app/').href : req.url; if (m.has(k)) return m.get(k); } return undefined; },
  };
  const self = {
    location: new URL('https://x.test/app/sw.js'),
    addEventListener: (type, fn) => { handlers[type] = fn; },
    skipWaiting: () => { log.skipWaiting++; return Promise.resolve(); },
    clients: { claim: () => { log.claim++; return Promise.resolve(); } },
  };
  const ctx = vm.createContext({
    self, caches, URL, Response: FakeResponse, Promise, console,
    fetch: async (req) => { log.fetched.push(req.url); if (!env.online) throw new TypeError('offline'); const r = network[req.url]; return r || new FakeResponse('net:' + req.url); },
  });
  const env = { online, stores, handlers, log, ctx };
  vm.runInContext(src, ctx);
  return env;
}
async function dispatch(env, type, event) {
  let p = null;
  event.waitUntil = (x) => { p = x; };
  event.respondWith = (x) => { event.responded = x; };
  env.handlers[type](event);
  if (p) await p;
  return event;
}
const get = (url, mode = 'cors') => ({ method: 'GET', url, mode });

// install: precaches the core files and takes over right away
{
  const env = makeEnv();
  await dispatch(env, 'install', {});
  assert.ok(['./', 'index.html', 'app.js', 'manifest.webmanifest', 'sample-room.jpg', 'sample-room.json'].every((f) => env.log.added.includes(f)), 'core files precached');
  assert.equal(env.log.skipWaiting, 1);
  assert.ok(env.stores.has('roomwalk-' + VERSION));
  console.log('PASS install precaches the core files into roomwalk-' + VERSION);

  // activate: old Roomwalk caches go, other apps' caches stay
  env.stores.set('roomwalk-oldversion', new Map());
  env.stores.set('someone-elses-cache', new Map());
  await dispatch(env, 'activate', {});
  assert.ok(!env.stores.has('roomwalk-oldversion') && env.stores.has('someone-elses-cache') && env.stores.has('roomwalk-' + VERSION));
  assert.equal(env.log.claim, 1);
  console.log('PASS activate removes older Roomwalk caches and leaves other caches alone');

  // fetch, online: network wins and the copy is saved
  const e1 = await dispatch(env, 'fetch', { request: get('https://x.test/app/app.js') });
  assert.equal((await e1.responded).body, 'net:https://x.test/app/app.js');
  const saved = await (await caches_open(env)).match(get('https://x.test/app/app.js'));
  assert.equal(saved.body, 'net:https://x.test/app/app.js');
  console.log('PASS online requests go to the network and the fresh copy is kept');

  // fetch, offline: served from the saved copy, navigations fall back to the page
  env.online = false;
  const e2 = await dispatch(env, 'fetch', { request: get('https://x.test/app/app.js') });
  assert.equal((await e2.responded).body, 'net:https://x.test/app/app.js');
  const e3 = await dispatch(env, 'fetch', { request: get('https://x.test/app/?from=homescreen', 'navigate') });
  assert.equal((await e3.responded).body, 'cached:index.html');
  const e4 = await dispatch(env, 'fetch', { request: get('https://x.test/app/never-seen.png') });
  assert.equal((await e4.responded).type, 'error');
  console.log('PASS offline: saved copy, page fallback for navigations, clean error for unknown files');

  // things the worker must not touch
  const e5 = await dispatch(env, 'fetch', { request: { method: 'POST', url: 'https://x.test/app/save', mode: 'cors' } });
  const e6 = await dispatch(env, 'fetch', { request: get('https://fonts.gstatic.com/s/inter.woff2') });
  const e7 = await dispatch(env, 'fetch', { request: get('https://x.test/app/downloads/roomwalk.apk', 'navigate') });
  assert.equal(e5.responded, undefined); assert.equal(e6.responded, undefined); assert.equal(e7.responded, undefined);
  assert.equal(await (await caches_open(env)).match(get('https://x.test/app/downloads/roomwalk.apk')), undefined);
  console.log('PASS other methods, other sites and the downloads folder are left alone');
}
// a failed response is not cached
{
  const env = makeEnv({ network: { 'https://x.test/app/missing.js': new FakeResponse('nope', { status: 404 }) } });
  await dispatch(env, 'install', {});
  await dispatch(env, 'fetch', { request: get('https://x.test/app/missing.js') });
  await new Promise((r) => setTimeout(r, 10));
  const hit = await (await caches_open(env)).match(get('https://x.test/app/missing.js'));
  assert.equal(hit, undefined);
  console.log('PASS error responses are not saved');
}
function caches_open(env) { return env.ctx.caches.open('roomwalk-' + VERSION); }
console.log('sw.test.mjs: all passed');
