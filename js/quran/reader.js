// SABILI - full-screen hizb reader.
// Reading never marks a hizb as completed. When a group opens the reader it can pass "tracking";
// tracking.setDone() is called in one place only: the member's own tap on the button (see completion.js).
import { getHizb } from "./hizb.js";
import { loadHizb, catalog, LANGUAGES, APPROVED } from "./api.js";
import { el } from "./dom.js";
import { attribution } from "./sources.js";
import { completionPanel } from "./completion.js";
import { currentTranslation, getPrefs, setPref, getPlace, setPlace, LIMITS } from "./prefs.js";
import { readerDir, readerLang, readerStrings } from "../i18n/reader-strings.js";

const BASMALA = "بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ"; // same characters as QuranEnc's verse 1:1
// Scripts that need their own reading font, with a sample used to load it.
const OWN_FONTS = { ur: ["Noto Nastaliq Urdu", "اردو"], bn: ["Noto Sans Bengali", "বাংলা"] };
const CSS_URL = new URL("../../css/reader.css", import.meta.url).href;
const NAMES_URL = new URL("../../data/sura-names.json", import.meta.url);

let view = null; // the open reader, or null

let cssReady = null;
function loadCss() {
  return (cssReady ||= new Promise((resolve) => {
    const link = el("link", { rel: "stylesheet", href: CSS_URL, onload: resolve, onerror: resolve });
    document.head.append(link);
  }));
}

let namesReady = null;
function loadNames() { // names are a convenience: without them the reader shows sura numbers
  return (namesReady ||= fetch(NAMES_URL).then((r) => (r.ok ? r.json() : Promise.reject())).then((d) => d.names)
    .catch(() => { namesReady = null; return []; }));
}

const icon = (path) => {
  const box = el("span", { class: "qr-icon", "aria-hidden": "true" });
  box.innerHTML = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
  return box;
};
const CLOSE = '<path d="M6 6l12 12M18 6L6 18"/>';
const TUNE = '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>';

const suraName = (names, sura, lang) => (names[sura - 1] ? names[sura - 1][readerDir(lang) === "rtl" ? 0 : 1] : String(sura));

// ---------- open and close ----------
export async function openReader(hizb, { tracking = null, onClose = null } = {}) {
  if (view) return;
  const lang = readerLang(), t = readerStrings(lang);
  const v = (view = { hizb, lang, t, names: [], closed: false, returnTo: document.activeElement, tracking, onClose, panel: null });
  let info;
  try { [info, v.names] = await Promise.all([getHizb(hizb), loadNames(), loadCss()]); }
  catch (e) { view = null; throw e; }

  v.title = el("strong", { id: "qrTitle", text: t.hizb(hizb) });
  const [a, b] = [info.parts[0], info.parts.at(-1)];
  v.range = el("small", {}, [
    el("bdi", { text: `${suraName(v.names, a.sura, lang)} ${a.from}` }), " – ",
    el("bdi", { text: `${suraName(v.names, b.sura, lang)} ${b.to}` })
  ]);
  v.bar = el("div", { class: "qr-progress", "aria-hidden": "true" }, [el("i")]);
  v.body = el("div", { class: "qr-body", tabindex: "0", role: "region", "aria-labelledby": "qrTitle" });
  v.body.addEventListener("scroll", onScroll, { passive: true });
  v.sheet = buildSheet(v);
  v.gear = el("button", { type: "button", class: "qr-btn", "aria-label": t.settings, "aria-expanded": "false", onclick: () => toggleSheet(v.sheet.hidden) }, [icon(TUNE)]);
  v.dialog = el("dialog", { class: "qr", lang, dir: readerDir(lang), "aria-labelledby": "qrTitle" }, [
    el("header", { class: "qr-top" }, [
      el("button", { type: "button", class: "qr-btn", "aria-label": t.close, onclick: requestClose }, [icon(CLOSE)]),
      el("div", { class: "qr-heading" }, [v.title, v.range]), v.gear, v.bar
    ]),
    v.body, v.sheet
  ]);
  v.dialog.addEventListener("cancel", (e) => { e.preventDefault(); v.sheet.hidden ? requestClose() : toggleSheet(false); });
  // Some browsers close a dialog on a second Escape without asking first.
  v.dialog.addEventListener("close", () => { if (!v.closed) requestClose(); });
  applyPrefs(v);
  document.body.append(v.dialog);
  document.documentElement.classList.add("qr-open");
  v.dialog.showModal();
  v.body.focus({ preventScroll: true });
  history.pushState({ sabiliReader: hizb }, ""); // the phone's Back button closes the reader
  window.addEventListener("popstate", onBack);
  window.addEventListener("pagehide", savePlace);
  document.addEventListener("visibilitychange", savePlace);
  await load(v);
}

function requestClose() { if (view) history.back(); }

function onBack() {
  if (!view) return;
  if (!view.sheet.hidden) { toggleSheet(false); history.pushState({ sabiliReader: view.hizb }, ""); return; }
  finishClose();
}

function finishClose() {
  const v = view;
  savePlace();
  v.closed = true;
  view = null;
  window.removeEventListener("popstate", onBack);
  window.removeEventListener("pagehide", savePlace);
  document.removeEventListener("visibilitychange", savePlace);
  document.documentElement.classList.remove("qr-open");
  if (v.dialog.open) v.dialog.close();
  v.dialog.remove();
  if (v.panel) v.panel.stop();
  if (v.returnTo && v.returnTo.isConnected) v.returnTo.focus({ preventScroll: true });
  else if (v.onClose) v.onClose(); // the group list was redrawn while reading
}

// ---------- content ----------
async function load(v, { announce = true } = {}) {
  const { t } = v, key = currentTranslation(v.lang), run = (v.run = (v.run || 0) + 1);
  const stale = () => v.closed || v.run !== run; // closed, or another translation was picked meanwhile
  if (v.panel) { v.panel.stop(); v.panel = null; }
  v.credit.replaceChildren();
  v.current.textContent = LANGUAGES.find((l) => l.code === APPROVED[key]).name;
  const status = el("p", { role: "status", text: t.loading });
  v.ready = false;
  v.body.replaceChildren(el("div", { class: "qr-page" }, [
    el("div", { class: "qr-loading" }, [status, ...[90, 70, 96, 60].map((w) => el("i", { style: `width:${w}%` }))])
  ]));
  let data;
  try {
    data = await loadHizb(key, v.hizb, (a, b) => { if (b > 2) status.textContent = t.loadingPart(a, b); });
  } catch (e) {
    if (stale()) return;
    console.error(e);
    v.body.replaceChildren(el("div", { class: "qr-page" }, [
      el("div", { class: "qr-message", role: "alert" }, [
        el("p", { text: t.errors[e.code] || t.unknown }),
        el("button", { type: "button", class: "qr-main", text: t.retry, onclick: () => load(v) })
      ])
    ]));
    return;
  }
  if (stale()) return;
  const own = OWN_FONTS[data.translation.language];
  // Wait briefly for the fonts, so the text does not jump after the reading position is restored.
  await Promise.race([
    Promise.all([document.fonts.load('30px "SABILI Quran"', BASMALA), own ? document.fonts.load(`18px "${own[0]}"`, own[1]) : document.fonts.load("18px Inter", "é")]).catch(() => {}),
    new Promise((r) => setTimeout(r, 2500))
  ]);
  if (stale()) return;

  const page = el("div", { class: "qr-page" });
  if (data.outdated) page.append(el("p", { class: "qr-note", text: t.outdated(data.translation.version) }));
  for (const part of data.parts) page.append(suraSection(v, part, data.translation));
  v.panel = v.tracking && data.complete ? completionPanel(v.tracking, t) : null;
  if (v.panel) page.append(v.panel.node);
  page.append(attribution(data.translation, t));
  v.body.replaceChildren(page);
  const m = data.translation;
  v.current.textContent = m.title;
  v.credit.replaceChildren(el("bdi", { lang: "en", dir: "ltr", text: `${m.title} · ${m.source} · v${m.version}` }), el("br"), t.hafs);
  v.verses = [...page.querySelectorAll(".qr-verse")];
  v.ready = true;
  resume(v, announce);
  onScroll();
}

function suraSection(v, part, meta) {
  const { t, lang, names } = v;
  const section = el("section", { class: "qr-sura", "data-sura": part.sura }, [
    el("header", { class: "qr-sura-head" }, [
      el("h2", { text: suraName(names, part.sura, lang) }),
      readerDir(lang) === "rtl" || !names[part.sura - 1] ? null : el("span", { lang: "ar", dir: "rtl", class: "qr-sura-ar", text: names[part.sura - 1][0] }),
      el("small", { text: t.verses(part.from, part.to) })
    ])
  ]);
  if (part.error) {
    section.append(el("div", { class: "qr-message", role: "alert" }, [
      el("p", { text: `${t.suraFailed} ${t.errors[part.error.code] || t.unknown}` }),
      el("button", { type: "button", class: "qr-main", text: t.retry, onclick: () => { savePlace(); load(v); } })
    ]));
    return section;
  }
  // The Mushaf opens every sura with the basmala except At-Tawba (9). In Al-Fatiha it is verse 1.
  if (part.from === 1 && part.sura !== 1 && part.sura !== 9 && !part.verses[0].arabic.startsWith(BASMALA)) {
    section.append(el("p", { class: "qr-basmala", lang: "ar", dir: "rtl", text: BASMALA }));
  }
  for (const verse of part.verses) {
    const key = `${part.sura}:${verse.aya}`, own = { lang: meta.language, dir: meta.direction };
    section.append(el("article", { class: "qr-verse", "data-key": key, "aria-label": key }, [
      el("span", { class: "qr-num", dir: "ltr", text: key }),
      el("p", { class: "qr-arabic", lang: "ar", dir: "rtl", text: verse.arabic }),
      el("p", { class: "qr-text", ...own, text: verse.translation }),
      verse.footnotes.trim() === "" ? null : el("details", { class: "qr-notes" }, [
        el("summary", { text: t.footnotes }), el("p", { ...own, text: verse.footnotes })
      ])
    ]));
  }
  return section;
}

// ---------- reading position ----------
const topVerse = (v) => {
  const line = v.body.getBoundingClientRect().top + 24;
  let lo = 0, hi = v.verses.length - 1; // verses are in page order: binary search
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (v.verses[mid].getBoundingClientRect().bottom > line) hi = mid; else lo = mid + 1;
  }
  return v.verses[lo];
};

function onScroll() {
  const v = view;
  if (!v || v.frame) return;
  v.frame = requestAnimationFrame(() => {
    v.frame = 0;
    if (v.closed || !v.ready) return;
    const max = v.body.scrollHeight - v.body.clientHeight;
    v.bar.firstChild.style.transform = `scaleX(${max > 0 ? Math.min(1, v.body.scrollTop / max) : 1})`;
    clearTimeout(v.timer);
    v.timer = setTimeout(savePlace, 500);
  });
}

function savePlace() {
  const v = view;
  if (!v || !v.ready || !v.verses.length) return;
  clearTimeout(v.timer);
  const atEnd = v.body.scrollTop + v.body.clientHeight >= v.body.scrollHeight - 40;
  const key = topVerse(v).dataset.key;
  // At the very start or end there is nothing to resume.
  const place = atEnd || key === v.verses[0].dataset.key ? null : key;
  if (place !== getPlace(v.hizb)) setPlace(v.hizb, place);
}

const scrollToVerse = (v, node) => { v.body.scrollTop += node.getBoundingClientRect().top - v.body.getBoundingClientRect().top - 12; };

function resume(v, announce) {
  const key = getPlace(v.hizb), node = key && v.verses.find((x) => x.dataset.key === key);
  if (!node) { v.body.scrollTop = 0; return; }
  scrollToVerse(v, node);
  if (!announce) return;
  const pill = el("div", { class: "qr-resume", role: "status" }, [
    el("span", { text: v.t.resumed(key) }),
    el("button", { type: "button", text: v.t.fromStart, onclick: () => { v.body.scrollTop = 0; pill.remove(); v.body.focus({ preventScroll: true }); } })
  ]);
  v.dialog.querySelector(".qr-resume")?.remove();
  v.dialog.append(pill);
  setTimeout(() => pill.remove(), 8000);
}

// ---------- settings ----------
function applyPrefs(v) {
  const p = getPrefs();
  v.dialog.style.setProperty("--qr-arabic", p.arabicSize + "px");
  v.dialog.style.setProperty("--qr-text", p.textSize + "px");
  v.dialog.classList.toggle("no-arabic", !p.showArabic);
}

function changePref(v, name, value) {
  const node = v.ready && v.verses.length ? topVerse(v) : null; // keep the same verse on screen
  const before = node && node.getBoundingClientRect().top;
  setPref(name, value);
  applyPrefs(v);
  if (node) v.body.scrollTop += node.getBoundingClientRect().top - before;
}

function buildSheet(v) {
  const { t } = v, p = getPrefs();
  const toggle = el("input", { type: "checkbox", role: "switch", checked: p.showArabic, onchange: () => changePref(v, "showArabic", toggle.checked) });
  const stepper = (name, label) => {
    const [min, max, step] = LIMITS[name];
    const out = el("output", { text: getPrefs()[name] });
    const move = (d) => {
      changePref(v, name, Math.min(max, Math.max(min, getPrefs()[name] + d)));
      refresh();
    };
    const less = el("button", { type: "button", "aria-label": `${label}: ${t.smaller}`, text: "−", onclick: () => move(-step) });
    const more = el("button", { type: "button", "aria-label": `${label}: ${t.larger}`, text: "+", onclick: () => move(step) });
    const refresh = () => {
      const now = getPrefs()[name];
      out.textContent = now;
      less.setAttribute("aria-disabled", now <= min); more.setAttribute("aria-disabled", now >= max);
    };
    refresh();
    return el("div", { class: "qr-row" }, [el("span", { text: label }), el("div", { class: "qr-step" }, [less, out, more])]);
  };
  v.current = el("bdi", { lang: "en" });
  v.main = el("div", { class: "qr-sheet-page" }, [
    el("div", { class: "qr-row" }, [el("strong", { text: t.settings }), el("button", { type: "button", class: "qr-main", text: t.done, onclick: () => toggleSheet(false) })]),
    el("button", { type: "button", class: "qr-row qr-choose", onclick: () => openPicker(v) }, [el("span", { text: t.translation }), el("span", { class: "qr-current" }, [v.current])]),
    el("label", { class: "qr-row" }, [el("span", { text: t.showArabic }), toggle]),
    stepper("arabicSize", t.arabicSize), stepper("textSize", t.textSize),
    (v.credit = el("p", { class: "qr-faint qr-credit" }))
  ]);
  v.picker = el("div", { class: "qr-sheet-page", hidden: true });
  const panel = el("div", { class: "qr-sheet", role: "group", "aria-label": t.settings }, [v.main, v.picker]);
  return el("div", { class: "qr-veil", hidden: true, onclick: (e) => { if (e.target === e.currentTarget) toggleSheet(false); } }, [panel]);
}

// ---------- translation picker ----------
async function openPicker(v) {
  const { t } = v, selected = currentTranslation(v.lang);
  const back = el("button", { type: "button", class: "qr-main", text: t.back, onclick: () => showMain(v) });
  const list = el("div", { class: "qr-picker", tabindex: "0", role: "region", "aria-label": t.choose }, [el("p", { class: "qr-faint", role: "status", text: t.loadingList })]);
  v.picker.replaceChildren(el("div", { class: "qr-row" }, [el("strong", { text: t.choose }), back]), list);
  v.main.hidden = true; v.picker.hidden = false;
  back.focus({ preventScroll: true });
  let data;
  try { data = await catalog(); } catch (e) { console.error(e); data = { languages: [], missing: 1 }; }
  if (v.closed || !list.isConnected) return;
  const option = (m) => el("button", { type: "button", class: "qr-option", "aria-pressed": String(m.key === selected), onclick: () => pick(v, m.key) }, [
    // Published by QuranEnc in English
    el("span", { lang: "en", dir: "ltr" }, [el("strong", { text: m.title }), el("small", { text: `${m.description} · v${m.version}` })])
  ]);
  list.replaceChildren(
    ...data.languages.map((l) => el("section", {}, [el("h3", { lang: l.code, text: l.name }), ...l.items.map(option)])),
    data.missing ? el("p", { class: "qr-faint", text: t.someMissing }) : el("p", { class: "qr-faint", text: t.pickNote })
  );
  const on = list.querySelector('[aria-pressed="true"]');
  if (on) list.scrollTop = on.offsetTop - list.offsetTop - 60;
}

function showMain(v) {
  v.picker.hidden = true; v.picker.replaceChildren(); v.main.hidden = false;
  v.main.querySelector(".qr-choose").focus({ preventScroll: true });
}

function pick(v, key) {
  const same = key === currentTranslation(v.lang);
  savePlace(); // stay on the same verse in the new translation
  setPref("chosen", key);
  toggleSheet(false);
  if (!same || !v.ready) load(v, { announce: false });
}

function toggleSheet(open) {
  const v = view;
  if (!v) return;
  if (!v.picker.hidden) { v.picker.hidden = true; v.picker.replaceChildren(); v.main.hidden = false; }
  v.sheet.hidden = !open;
  v.gear.setAttribute("aria-expanded", String(open));
  (open ? v.sheet.querySelector("input") : v.gear).focus({ preventScroll: true });
}
