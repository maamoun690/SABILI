// SABILI - QuranEnc.com client: download, validate, cache.
// Published text is stored and returned exactly as received: no trimming, no rewriting.
// This module knows nothing about groups, progress or Firebase.

import { getHizb, ayahCount } from "./hizb.js";
import * as cache from "./cache.js";

const BASE = "https://quranenc.com/api/v1";
const TIMEOUT_MS = 15000;
const RETRY_DELAYS = [800, 2500];
const PARALLEL = 4;
const CATALOG_DAY = 24 * 60 * 60 * 1000; // re-check versions daily when reading saved text
const CATALOG_FRESH = 10 * 60 * 1000;    // must be this recent before downloading new text

// Only translations listed here can be loaded. Add one after its attribution is verified.
export const APPROVED = { french_rashid: "fr" };

export class QuranError extends Error {
  // code: "offline" | "not-found" | "server" | "invalid" | "not-approved"
  constructor(code, message) { super(message); this.name = "QuranError"; this.code = code; }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function requestOnce(path) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(BASE + path, { signal: ctrl.signal, credentials: "omit", cache: "no-store" });
    if (res.status === 404) throw new QuranError("not-found", "QuranEnc has no content at " + path);
    if (!res.ok) throw new QuranError("server", "QuranEnc answered HTTP " + res.status);
    const body = await res.text();
    try { return JSON.parse(body); } catch { throw new QuranError("invalid", "QuranEnc sent unreadable data"); }
  } catch (e) {
    if (e instanceof QuranError) throw e;
    throw new QuranError("offline", "Could not reach QuranEnc.com");
  } finally { clearTimeout(timer); }
}

async function request(path) {
  for (let i = 0; ; i++) {
    try { return await requestOnce(path); } catch (e) {
      const retry = e.code === "offline" || e.code === "server";
      if (!retry || i >= RETRY_DELAYS.length || navigator.onLine === false) throw e;
      await sleep(RETRY_DELAYS[i]);
    }
  }
}

// ---------- translation details (title, publisher, version, direction) ----------
const filled = (v) => typeof v === "string" && v.trim() !== "";

function readMeta(list, key) {
  const t = Array.isArray(list && list.translations) && list.translations.find((x) => x.key === key);
  if (!t) throw new QuranError("not-found", "Translation not listed by QuranEnc: " + key);
  // No complete attribution -> the translation is not shown at all.
  if (![t.title, t.description, t.version, t.language_iso_code].every(filled) || !["ltr", "rtl"].includes(t.direction)) {
    throw new QuranError("invalid", "Incomplete attribution for " + key);
  }
  return {
    key: t.key, title: t.title, description: t.description, version: t.version,
    language: t.language_iso_code, direction: t.direction, lastUpdate: t.last_update,
    source: "QuranEnc.com", sourceUrl: "https://quranenc.com/en/browse/" + t.key
  };
}

const metaRequests = new Map();

export async function getTranslation(key, maxAge = CATALOG_DAY) {
  if (!Object.hasOwn(APPROVED, key)) throw new QuranError("not-approved", "Translation not enabled in SABILI: " + key);
  const id = "meta|" + key;
  const saved = await cache.get(id);
  if (saved && Date.now() - saved.checkedAt < maxAge) return saved.meta;
  if (!metaRequests.has(key)) {
    metaRequests.set(key, (async () => {
      const meta = readMeta(await request(`/translations/list/${APPROVED[key]}?localization=en`), key);
      await cache.set(id, { meta, checkedAt: Date.now() });
      return meta;
    })().finally(() => metaRequests.delete(key)));
  }
  return metaRequests.get(key);
}

const savedTranslation = async (key) => ((await cache.get("meta|" + key)) || {}).meta;

// ---------- suras ----------
const suraKey = (key, version, sura) => `sura|${key}|${version}|${sura}`;

async function validateSura(data, sura) {
  const rows = data && data.result, expected = await ayahCount(sura);
  const ok = Array.isArray(rows) && rows.length === expected && rows.every((v, i) =>
    Number(v.sura) === sura && Number(v.aya) === i + 1 && filled(v.arabic_text) && filled(v.translation) &&
    (v.footnotes == null || typeof v.footnotes === "string"));
  if (!ok) throw new QuranError("invalid", "Unexpected content for sura " + sura);
  return rows.map((v) => ({ aya: Number(v.aya), arabic: v.arabic_text, translation: v.translation, footnotes: v.footnotes ?? "" }));
}

const suraRequests = new Map();

function downloadSura(meta, sura) {
  const id = suraKey(meta.key, meta.version, sura);
  if (!suraRequests.has(id)) {
    suraRequests.set(id, (async () => {
      const verses = await validateSura(await request(`/translation/sura/${meta.key}/${sura}`), sura);
      const record = { meta, sura, verses, savedAt: Date.now() }; // attribution travels with the text
      await cache.set(id, record);
      return record;
    })().finally(() => suraRequests.delete(id)));
  }
  return suraRequests.get(id);
}

async function inParallel(items, worker) {
  const out = new Array(items.length);
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(PARALLEL, items.length) }, async () => {
    while (next < items.length) { const i = next++; out[i] = await worker(items[i]); }
  }));
  return out;
}

const slice = (record, part) => ({ ...part, verses: record.verses.slice(part.from - 1, part.to) });

// An older version is used only if it covers the whole hizb, so versions are never mixed.
async function olderVersion(key, current, parts) {
  const versions = new Set((await cache.keys(`sura|${key}|`)).map((k) => k.split("|")[2]));
  versions.delete(current);
  for (const version of versions) {
    const records = await Promise.all(parts.map((p) => cache.get(suraKey(key, version, p.sura))));
    if (records.every(Boolean)) return records;
  }
  return null;
}

// -> { hizb, first, last, count, translation, parts:[{ sura, from, to, verses } | { sura, from, to, error }], complete, outdated }
export async function loadHizb(key, n, onProgress = () => {}) {
  const info = await getHizb(n);
  let meta;
  try { meta = await getTranslation(key); } catch (e) {
    meta = e.code === "offline" || e.code === "server" ? await savedTranslation(key) : null;
    if (!meta) throw e;
  }

  let records = await Promise.all(info.parts.map((p) => cache.get(suraKey(key, meta.version, p.sura))));
  if (records.some((r) => !r)) {
    // Confirm the version right before downloading, so the label matches the text.
    try {
      const fresh = await getTranslation(key, CATALOG_FRESH);
      if (fresh.version !== meta.version) {
        records = await Promise.all(info.parts.map((p) => cache.get(suraKey(key, fresh.version, p.sura))));
      }
      meta = fresh;
      let ready = records.filter(Boolean).length;
      onProgress(ready, info.parts.length);
      records = await inParallel(info.parts.map((p, i) => ({ p, saved: records[i] })), async ({ p, saved }) => {
        if (saved) return saved;
        try {
          const r = await downloadSura(meta, p.sura);
          onProgress(++ready, info.parts.length);
          return r;
        } catch (error) { return { error }; }
      });
    } catch (error) {
      records = records.map((r) => r || { error });
    }
  }

  const complete = records.every((r) => !r.error);
  if (!complete) {
    const old = await olderVersion(key, meta.version, info.parts);
    if (old) {
      return { ...info, translation: old[0].meta, parts: info.parts.map((p, i) => slice(old[i], p)), complete: true, outdated: true };
    }
    if (records.every((r) => r.error)) throw records[0].error;
  } else {
    // The new version is fully saved for this hizb: drop older copies of these suras.
    const suras = new Set(info.parts.map((p) => String(p.sura)));
    for (const k of await cache.keys(`sura|${key}|`)) {
      const [, , version, sura] = k.split("|");
      if (version !== meta.version && suras.has(sura)) await cache.remove(k);
    }
  }
  return {
    ...info, translation: meta, complete, outdated: false,
    parts: info.parts.map((p, i) => (records[i].error ? { ...p, error: records[i].error } : slice(records[i], p)))
  };
}
