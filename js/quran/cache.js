// SABILI - device cache for Quran translations (IndexedDB, with an in-memory fallback).
// Uses its own database. It never touches Firebase or SABILI's localStorage keys.

const DB_NAME = "sabili-quran";
const DB_VERSION = 1;
const STORE = "records";

const memory = new Map(); // used when IndexedDB is blocked (some private windows)
let dbPromise = null;

function openDb() {
  if (!dbPromise) {
    dbPromise = new Promise((resolve) => {
      let req;
      try { req = indexedDB.open(DB_NAME, DB_VERSION); } catch { resolve(null); return; }
      req.onupgradeneeded = () => req.result.createObjectStore(STORE);
      req.onsuccess = () => {
        req.result.onversionchange = () => { req.result.close(); dbPromise = null; };
        resolve(req.result);
      };
      req.onerror = () => resolve(null);
      req.onblocked = () => resolve(null);
    });
  }
  return dbPromise;
}

async function run(mode, action) {
  const db = await openDb();
  if (!db) return { ok: false };
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE, mode);
      const req = action(tx.objectStore(STORE));
      tx.oncomplete = () => resolve({ ok: true, value: req.result });
      tx.onerror = tx.onabort = () => resolve({ ok: false }); // e.g. storage full
    } catch { resolve({ ok: false }); }
  });
}

export async function get(key) {
  if (memory.has(key)) return memory.get(key);
  const r = await run("readonly", (s) => s.get(key));
  return r.ok ? r.value : undefined;
}

export async function set(key, value) {
  const r = await run("readwrite", (s) => s.put(value, key));
  if (r.ok) memory.delete(key); else memory.set(key, value);
}

export async function remove(key) {
  memory.delete(key);
  await run("readwrite", (s) => s.delete(key));
}

export async function keys(prefix = "") {
  const r = await run("readonly", (s) => s.getAllKeys());
  return [...new Set([...(r.ok ? r.value : []), ...memory.keys()])].filter((k) => k.startsWith(prefix));
}

export async function clear() {
  memory.clear();
  await run("readwrite", (s) => s.clear());
}
