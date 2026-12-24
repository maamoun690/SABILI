// SABILI - Phase 3A checks. Open through a local server: http://localhost:5500/tests/phase3a.html
import { getHizb, loadMap, HIZB_COUNT } from "../js/quran/hizb.js";
import { loadHizb, getTranslation } from "../js/quran/api.js";
import * as cache from "../js/quran/cache.js";

const KEY = "french_rashid";
const $ = (id) => document.getElementById(id);
const realFetch = window.fetch;
let calls = 0;
const online = (...a) => { if (String(a[0]).includes("quranenc.com")) calls++; return realFetch(...a); };
const offline = (...a) => (String(a[0]).includes("quranenc.com") ? Promise.reject(new TypeError("simulated offline")) : realFetch(...a));
window.fetch = online;

const assert = (ok, msg) => { if (!ok) throw new Error(msg); };
const equal = (a, b, what) => assert(a === b, `${what}: expected ${b}, got ${a}`);
const storage = JSON.stringify({ ...localStorage });

const tests = [
  ["Hizb map: 60 hizbs, 114 suras, 6236 verses, no gap", async () => {
    await loadMap();
    let total = 0;
    for (let i = 1; i <= HIZB_COUNT; i++) total += (await getHizb(i)).count;
    equal(total, 6236, "verses");
    return total + " verses";
  }],
  ["Known boundaries: hizb 1, 5 and 60", async () => {
    const seen = [];
    for (const [n, first, last, suras] of [[1, "1:1", "2:74", 2], [5, "2:253", "3:14", 2], [60, "87:1", "114:6", 28]]) {
      const h = await getHizb(n);
      equal(h.first, first, `hizb ${n} start`); equal(h.last, last, `hizb ${n} end`); equal(h.parts.length, suras, `hizb ${n} suras`);
      seen.push(`${n}: ${first} to ${last}`);
    }
    return seen.join(" | ");
  }],
  ["Live attribution for French Rashid", async () => {
    await cache.clear();
    const t = await getTranslation(KEY);
    equal(t.direction, "ltr", "direction"); equal(t.language, "fr", "language");
    return `${t.title} - ${t.description} - v${t.version}`;
  }],
  ["Live download: hizb 1", async () => {
    const r = await loadHizb(KEY, 1);
    assert(r.complete, "some suras failed");
    equal(r.parts.flatMap((p) => p.verses).length, 81, "verses");
    return "81 verses";
  }],
  ["Saved text is identical to the API response (sura 1)", async () => {
    const raw = (await (await realFetch(`https://quranenc.com/api/v1/translation/sura/${KEY}/1`)).json()).result;
    const mine = (await loadHizb(KEY, 1)).parts[0].verses;
    raw.forEach((v, i) => {
      equal(mine[i].arabic, v.arabic_text, `Arabic 1:${i + 1}`);
      equal(mine[i].translation, v.translation, `Translation 1:${i + 1}`);
      equal(mine[i].footnotes, v.footnotes ?? "", `Footnotes 1:${i + 1}`);
    });
    return raw.length + " verses compared";
  }],
  ["Live download: hizb 60 (28 suras)", async () => {
    const t0 = performance.now(), r = await loadHizb(KEY, 60);
    assert(r.complete, "some suras failed");
    equal(r.parts.length, 28, "suras");
    return ((performance.now() - t0) / 1000).toFixed(1) + " s";
  }],
  ["Second reading uses the cache (no network)", async () => {
    calls = 0;
    await loadHizb(KEY, 60);
    equal(calls, 0, "requests");
    return "0 requests";
  }],
  ["Offline: saved hizb opens, unsaved hizb gives a clear error", async () => {
    window.fetch = offline;
    try {
      assert((await loadHizb(KEY, 1)).complete, "saved hizb did not open");
      let code = "none";
      try { await loadHizb(KEY, 30); } catch (e) { code = e.code; }
      equal(code, "offline", "error code");
    } finally { window.fetch = online; }
    return "error code: offline";
  }],
  ["A translation that is not approved is refused", async () => {
    let code = "none";
    try { await loadHizb("not_a_translation", 1); } catch (e) { code = e.code; }
    equal(code, "not-approved", "error code");
    return "refused";
  }],
  ["SABILI's saved settings were not changed", async () => {
    equal(JSON.stringify({ ...localStorage }), storage, "localStorage");
    return "unchanged";
  }]
];

let failed = 0;
for (const [name, run] of tests) {
  const li = document.createElement("li");
  li.className = "wait"; li.textContent = name + " ..."; $("results").append(li);
  try { const note = await run(); li.className = "ok"; li.textContent = `PASS - ${name} (${note})`; }
  catch (e) { failed++; li.className = "bad"; li.textContent = `FAIL - ${name}: ${e.message}`; console.error(name, e); }
}
$("summary").textContent = failed ? `${failed} of ${tests.length} tests failed` : `All ${tests.length} tests passed`;
$("summary").className = failed ? "bad" : "ok";

const add = (box, cls, text, attrs = {}) => {
  const el = document.createElement("div");
  el.className = cls; el.textContent = text; Object.assign(el, attrs); box.append(el);
};
$("show").onclick = async () => {
  const box = $("sample"); box.textContent = "Loading...";
  try {
    const r = await loadHizb(KEY, Number($("n").value)), t = r.translation;
    box.textContent = "";
    const a = r.parts[0], b = r.parts[r.parts.length - 1];
    for (const p of [{ s: a, v: a.verses?.[0] }, { s: b, v: b.verses?.at(-1) }]) {
      const card = document.createElement("div"); card.className = "verse"; box.append(card);
      if (!p.v) { add(card, "bad", `Sura ${p.s.sura}: ${p.s.error.message}`); continue; }
      add(card, "", `${p.s.sura}:${p.v.aya}`);
      add(card, "ar", p.v.arabic, { dir: "rtl", lang: "ar" });
      add(card, "tr", p.v.translation, { dir: t.direction, lang: t.language });
      if (p.v.footnotes) add(card, "notes", p.v.footnotes, { dir: t.direction, lang: t.language });
    }
    add(box, "src", `Quran translations provided by QuranEnc.com. ${t.title}. ${t.description}. Version ${t.version}. Hafs numbering.`);
    const link = document.createElement("a");
    link.href = t.sourceUrl; link.target = "_blank"; link.rel = "noopener"; link.textContent = "Open this translation on QuranEnc.com";
    box.append(link);
  } catch (e) { box.textContent = "Error: " + e.message; }
};
