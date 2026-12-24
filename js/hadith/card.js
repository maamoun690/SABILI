// SABILI - "Hadith of the day" card. If HadeethEnc cannot be reached, the card simply does not appear.
import { el } from "../quran/dom.js";
import { hadeethEncLogo } from "../quran/sources.js";
import { hadithOfDay } from "./hadith.js";
import { readerDir, readerLang, readerStrings } from "../i18n/reader-strings.js";

const KEY = "sabili-hadith"; // "off" when the visitor has hidden the card
const root = document.getElementById("hadith"), showBtn = document.getElementById("hadithShow");
let run = 0;

const isOff = () => { try { return localStorage.getItem(KEY) === "off"; } catch { return false; } };
const setOff = (off) => { try { off ? localStorage.setItem(KEY, "off") : localStorage.removeItem(KEY); } catch { /* storage blocked */ } };

const facts = (h, t) => el("dl", { class: "hadith-facts" }, [
  el("div", {}, [el("dt", { text: t.source }), el("dd", { text: h.attribution })]),
  el("div", {}, [el("dt", { text: t.grade }), el("dd", { text: h.grade })])
]);
const credit = (h, t) => el("div", { class: "hadith-credit" }, [
  hadeethEncLogo(),
  el("p", {}, [t.by + " ", el("a", { href: h.url, target: "_blank", rel: "noopener" }, [el("bdi", { text: "HadeethEnc.com" })])])
]);

function openFull(h, t, from) {
  const part = (title, children) => el("section", {}, [el("h3", { text: title }), ...children]);
  const text = (value, attrs = {}) => (value ? el("p", { class: "hadith-text", ...attrs, text: value }) : null);
  const arabic = { lang: "ar", dir: "rtl" };
  const dialog = el("dialog", { class: "modal sources", "aria-labelledby": "hadithTitle" }, [
    el("div", { class: "modal-card" }, [
      el("button", { type: "button", class: "close", "aria-label": t.close, text: "×", onclick: () => dialog.close() }),
      el("h2", { id: "hadithTitle", text: t.eyebrow }),
      el("div", { class: "sources-scroll hadith-full", tabindex: "0", role: "region", "aria-labelledby": "hadithTitle" }, [
        text(h.intro), text(h.text, { class: "hadith-text hadith-main" }), facts(h, t),
        h.textArabic ? part(t.arabic, [text(h.introArabic, arabic), text(h.textArabic, { ...arabic, class: "hadith-text hadith-main" })]) : null,
        part(t.explanation, [text(h.explanation)]),
        h.hints.length ? part(t.hints, [el("ul", {}, h.hints.map((x) => el("li", { class: "hadith-text", text: x })))]) : null,
        credit(h, t),
        el("a", { class: "hadith-link", href: h.url, target: "_blank", rel: "noopener", text: t.link })
      ])
    ])
  ]);
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => { dialog.remove(); from.focus({ preventScroll: true }); });
  document.body.append(dialog);
  dialog.showModal();
}

async function render() {
  const mine = ++run, lang = readerLang(), t = readerStrings(lang).hadith;
  showBtn.textContent = t.show;
  showBtn.hidden = !isOff();
  root.hidden = true;
  if (isOff()) return;
  let h = null;
  try { h = await hadithOfDay(lang); } catch (e) { console.warn("Hadith of the day unavailable:", e); }
  if (mine !== run || !h) return; // language changed meanwhile, or nothing to show
  const more = el("button", { type: "button", class: "btn btn-em", text: t.open, onclick: () => openFull(h, t, more) });
  root.replaceChildren(el("article", { class: "panel hadith-card", dir: readerDir(lang) }, [
    el("div", { class: "hadith-top" }, [
      el("h2", { class: "eyebrow", text: t.eyebrow }),
      el("button", { type: "button", class: "hadith-hide", text: t.hide, onclick: () => { setOff(true); render(); showBtn.focus({ preventScroll: true }); } })
    ]),
    el("p", { class: "hadith-title", text: h.title }), facts(h, t),
    el("div", { class: "hadith-bottom" }, [more, credit(h, t)])
  ]));
  root.hidden = false;
}

showBtn.onclick = async () => { setOff(false); await render(); if (!root.hidden) root.scrollIntoView({ block: "center" }); };
window.SABILI.onLang(render);
render();
