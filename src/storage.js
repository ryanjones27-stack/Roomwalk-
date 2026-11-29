// Rooms are kept in the browser's IndexedDB on this phone. Everything degrades to memory only
// if storage is blocked (private windows, some embedded views), and the app says so.

const DB = 'roomwalk';
const STORE = 'rooms';

let dbPromise = null;
const memory = new Map();
let persistent = true;

function open() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve) => {
    try {
      if (!window.indexedDB) throw new Error('no indexedDB');
      const req = indexedDB.open(DB, 1);
      req.onupgradeneeded = () => req.result.createObjectStore(STORE, { keyPath: 'id' });
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => { persistent = false; resolve(null); };
      req.onblocked = () => { persistent = false; resolve(null); };
    } catch (e) {
      persistent = false;
      resolve(null);
    }
  });
  return dbPromise;
}

function tx(db, mode, fn) {
  return new Promise((resolve, reject) => {
    const t = db.transaction(STORE, mode);
    const store = t.objectStore(STORE);
    const r = fn(store);
    t.oncomplete = () => resolve(r && r.result !== undefined ? r.result : undefined);
    t.onerror = () => reject(t.error);
    t.onabort = () => reject(t.error);
  });
}

export function isPersistent() { return persistent; }

export async function listRooms() {
  const db = await open();
  if (!db) return [...memory.values()].sort((a, b) => b.updated - a.updated);
  try {
    const all = await tx(db, 'readonly', (s) => s.getAll());
    return (all || []).sort((a, b) => b.updated - a.updated);
  } catch (e) {
    persistent = false;
    return [...memory.values()];
  }
}

export async function getRoom(id) {
  const db = await open();
  if (!db) return memory.get(id) || null;
  try { return (await tx(db, 'readonly', (s) => s.get(id))) || null; } catch (e) { return memory.get(id) || null; }
}

export async function putRoom(room) {
  room.updated = Date.now();
  memory.set(room.id, room);
  const db = await open();
  if (!db) return false;
  try { await tx(db, 'readwrite', (s) => s.put(room)); return true; } catch (e) { persistent = false; return false; }
}

export async function deleteRoom(id) {
  memory.delete(id);
  const db = await open();
  if (!db) return;
  try { await tx(db, 'readwrite', (s) => s.delete(id)); } catch (e) { /* ignore */ }
}

export function newId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}
