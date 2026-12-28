// SABILI - "Read the Quran": the 60 hizbs, open to everyone without an account.
// It passes no tracking to the reader, so nothing read here can mark a hizb in a group.
import { el } from "./quran/dom.js";
import { getHizb, HIZB_COUNT } from "./quran/hizb.js";
import { readerDir, readerLang, readerStrings } from "./i18n/reader-strings.js";

const root = document.getElementById("quran"), navs = document.querySelectorAll("[data-quran-nav]");
const numbers = Array.from({ length: HIZB_COUNT }, (_, i) => i + 1);
let starts = [], names = [], showAll = false;

async function open(n, t) {
  try { await (await import("./quran/reader.js")).openReader(n); }
  catch (e) { console.error(e); window.SABILI.toast(t.failed, true); }
}

function render() {
  const lang = readerLang(), strings = readerStrings(lang), t = strings.section;
  const card = (n) => {
    const first = starts[n - 1]; // unknown only if the map could not be loaded
    const place = first && names[first.sura - 1] ? `${names[first.sura - 1][readerDir(lang) === "rtl" ? 0 : 1]} ${first.from}` : "";
    return el("li", {}, [el("button", { type: "button", class: "hizb-card", onclick: (e) => { e.currentTarget.focus({ preventScroll: true }); open(n, t); } }, [
      el("b", { text: strings.hizb(n) }), place ? el("small", {}, [el("bdi", { text: place })]) : null
    ])]);
  };
  const list = el("ul", { class: "hizb-list" + (showAll ? " all" : ""), id: "hizbList" }, numbers.map(card));
  const more = el("button", {
    type: "button", class: "btn btn-ghost", "aria-controls": "hizbList", "aria-expanded": String(showAll), text: showAll ? t.less : t.all,
    onclick: () => {
      showAll = !showAll;
      list.classList.toggle("all", showAll);
      more.textContent = showAll ? t.less : t.all;
      more.setAttribute("aria-expanded", String(showAll));
      if (!showAll) root.scrollIntoView();
    }
  });
  root.replaceChildren(
    el("div", { class: "section-head" }, [el("span", { class: "eyebrow", text: t.eyebrow }), el("h2", { text: t.title }), el("p", { class: "muted", text: t.sub })]),
    list, el("div", { class: "hizb-more" }, [more])
  );
  navs.forEach((nav) => { nav.textContent = t.nav; nav.hidden = false; });
}

window.SABILI.onLang(render);
render();
try {
  const [hizbs, data] = await Promise.all([
    Promise.all(numbers.map(getHizb)),
    fetch(new URL("../data/sura-names.json", import.meta.url)).then((r) => (r.ok ? r.json() : Promise.reject(new Error("HTTP " + r.status))))
  ]);
  starts = hizbs.map((h) => h.parts[0]);
  names = data.names;
  render();
} catch (e) { console.warn("Hizb starting points unavailable:", e); }
