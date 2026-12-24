// SABILI - Phase 3B checks. Open through a local server: http://localhost:5500/tests/phase3b.html
import { openReader } from "../js/quran/reader.js";
import { loadHizb } from "../js/quran/api.js";

import { currentTranslation } from "../js/quran/prefs.js";

const key = () => currentTranslation(document.documentElement.lang); // what the reader will open
const $ = (id) => document.getElementById(id);
const root = document.documentElement;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const until = async (test, what) => { for (let i = 0; i < 400; i++) { if (test()) return; await wait(100); } throw new Error("Timed out: " + what); };
const assert = (ok, msg) => { if (!ok) throw new Error(msg); };

document.querySelectorAll("[data-hizb]").forEach((b) => (b.onclick = () => openReader(Number(b.dataset.hizb))));
$("go").onclick = () => { const n = Number($("n").value); if (Number.isInteger(n) && n >= 1 && n <= 60) openReader(n); };
$("lang").onclick = () => { root.lang = root.lang === "ar" ? "en" : "ar"; $("lang").textContent = "Interface: " + (root.lang === "ar" ? "العربية" : "English"); };
$("theme").onclick = () => { root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"; };

// Every character the bundled Quran font was tested with (all 6,236 verses).
const KNOWN = new Set([..." \u00a0\u0621\u0623\u0624\u0625\u0626\u0627\u0628\u0629\u062a\u062b\u062c\u062d\u062e\u062f\u0630\u0631\u0632\u0633\u0634\u0635\u0636\u0637\u0638\u0639\u063a\u0640\u0641\u0642\u0643\u0644\u0645\u0646\u0647\u0648\u0649\u064a\u064b\u064c\u064d\u064e\u064f\u0650\u0651\u0652\u0653\u0654\u0655\u0656\u0657\u065e\u0670\u0671\u06d6\u06d7\u06d8\u06da\u06db\u06dc\u06de\u06e0\u06e1\u06e2\u06e4\u06e5\u06e6\u06e7\u06e8\u06e9\u06ea\u06ec\u06ed"]);
const others = () => JSON.stringify(Object.entries(localStorage).filter(([k]) => k !== "sabili-reader").sort());
const body = () => document.querySelector(".qr-body");
const open = async (n) => { openReader(n); await until(() => document.querySelector(".qr-source") || document.querySelector(".qr-message"), "hizb " + n); };
const close = async () => { history.back(); await until(() => !document.querySelector(".qr"), "closing"); };

async function sameText(n) {
  const data = await loadHizb(key(), n), verses = data.parts.flatMap((p) => p.verses || []);
  assert(data.complete, "some suras failed to load");
  await open(n);
  const shown = [...document.querySelectorAll(".qr-verse")];
  assert(shown.length === data.count, `expected ${data.count} verses, got ${shown.length}`);
  shown.forEach((node, i) => {
    const v = verses[i], at = node.dataset.key;
    assert(node.querySelector(".qr-arabic").textContent === v.arabic, "Arabic differs at " + at);
    assert(node.querySelector(".qr-text").textContent === v.translation, "Translation differs at " + at);
    assert((node.querySelector(".qr-notes p")?.textContent ?? "") === (v.footnotes.trim() ? v.footnotes : ""), "Footnotes differ at " + at);
  });
  return data;
}

const checks = [
  ["Hizb 1, 5 and 60: the screen shows exactly the text received", async () => {
    let total = 0;
    for (const n of [1, 5, 60]) { total += (await sameText(n)).count; await close(); }
    return total + " verses";
  }],
  ["Source, publisher, version and Hafs note are shown", async () => {
    root.lang = "en";
    const { translation: t } = await loadHizb(key(), 1);
    await open(1);
    const text = document.querySelector(".qr-source").textContent;
    for (const x of ["QuranEnc.com", t.title, t.description, t.version, "Hafs numbering"]) assert(text.includes(x), "missing: " + x);
    await close();
    return "v" + t.version;
  }],
  ["Quran font loads and covers every character", async () => {
    await open(60); await close();
    assert([...document.fonts].some((f) => f.family.includes("SABILI Quran") && f.status === "loaded"), "font not loaded");
    const unknown = new Set();
    for (const n of [1, 5, 30, 60]) for (const p of (await loadHizb(key(), n)).parts) for (const v of p.verses || []) for (const c of v.arabic) if (!KNOWN.has(c)) unknown.add("U+" + c.codePointAt(0).toString(16).toUpperCase().padStart(4, "0"));
    assert(!unknown.size, "untested characters: " + [...unknown].join(" "));
    return "hizbs 1, 5, 30 and 60";
  }],
  ["Basmala: once per sura", async () => {
    await open(60);
    const lines = document.querySelectorAll(".qr-basmala").length;
    const inText = [...document.querySelectorAll(".qr-sura")].filter((s) => s.querySelector(".qr-arabic").textContent.startsWith("بِسۡمِ ٱللَّهِ")).length;
    await close();
    assert(lines + inText === 28, `expected 28, got ${lines + inText}`);
    return `${lines} added as headings, ${inText} already in the text`;
  }],
  ["Reopens at the same verse", async () => {
    await open(5);
    const target = document.querySelectorAll(".qr-verse")[12];
    body().scrollTop += target.getBoundingClientRect().top - body().getBoundingClientRect().top - 12;
    await wait(200); await close(); await open(5);
    const gap = Math.abs(document.querySelectorAll(".qr-verse")[12].getBoundingClientRect().top - body().getBoundingClientRect().top - 12);
    assert(gap < 4, "position moved by " + gap + "px");
    body().scrollTop = 0; await wait(200); await close();
    return target.dataset.key;
  }],
  ["Other SABILI data on this device was not changed", async (before) => { assert(others() === before, "localStorage changed"); return "unchanged"; }]
];

$("run").onclick = async () => {
  const before = others(), lang = root.lang;
  let failed = 0;
  $("run").disabled = true; $("results").replaceChildren(); $("summary").textContent = "Running...";
  for (const [name, check] of checks) {
    const li = document.createElement("li");
    try { li.textContent = `PASS - ${name} (${await check(before)})`; li.className = "ok"; }
    catch (e) { failed++; li.textContent = `FAIL - ${name}: ${e.message}`; li.className = "bad"; console.error(e); if (document.querySelector(".qr")) await close().catch(() => {}); }
    $("results").append(li);
  }
  root.lang = lang; $("run").disabled = false;
  $("summary").textContent = failed ? `${failed} of ${checks.length} checks failed` : `All ${checks.length} checks passed`;
};
