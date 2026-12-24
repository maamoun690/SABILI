// SABILI - "Content Sources" panel, opened from the footer. It reads no group or account data.
import { el } from "./quran/dom.js";
import { hadeethEncLogo, quranEncLogo } from "./quran/sources.js";
import { readerLang, readerStrings } from "./i18n/reader-strings.js";

const button = document.getElementById("sourcesBtn");
const strings = () => readerStrings(readerLang()).panel;
const link = (href, text) => el("a", { href, target: "_blank", rel: "noopener", text });
const card = (title, children) => el("section", { class: "sources-card" }, [el("h3", { text: title }), ...children]);

// Name, publisher and version come from QuranEnc, never from text written in SABILI.
async function listTranslations(box, t) {
  box.replaceChildren(el("p", { class: "muted", text: t.loading }));
  try {
    const { languages, missing } = await (await import("./quran/api.js")).catalog();
    const item = (m) => el("p", { lang: "en", dir: "ltr", style: "text-align:left" }, [link(m.sourceUrl, m.title), el("br"), `${m.description} · v${m.version}`]);
    box.replaceChildren(
      ...languages.map((l) => el("div", { class: "sources-item" }, [el("h4", { lang: l.code, text: l.name }), ...l.items.map(item)])),
      missing ? el("p", { class: "muted", text: t.unavailable }) : ""
    );
  } catch (e) {
    console.error(e);
    box.replaceChildren(el("p", { class: "muted", text: t.unavailable }));
  }
}

function open() {
  const t = strings();
  const translations = el("div", { role: "status", style: "display:grid;gap:8px" });
  const dialog = el("dialog", { class: "modal sources", "aria-labelledby": "sourcesTitle" }, [
    el("div", { class: "modal-card" }, [
      el("button", { type: "button", class: "close", "aria-label": t.close, text: "×", onclick: () => dialog.close() }),
      el("h2", { id: "sourcesTitle", text: t.title }),
      el("div", { class: "sources-scroll", tabindex: "0", role: "region", "aria-labelledby": "sourcesTitle" }, [
        el("p", { text: t.intro }),
        card(t.quranTitle, [
          quranEncLogo(), el("p", {}, [t.quranBy + " ", el("bdi", {}, [el("strong", { text: "QuranEnc.com" })])]), translations,
          el("p", { text: t.meanings }), el("p", { class: "muted", text: t.arabic }), el("p", { class: "muted", text: t.errors })
        ]),
        card(t.hadithTitle, [
          hadeethEncLogo(), el("p", {}, [t.hadithBy + " ", el("bdi", {}, [el("strong", { text: "HadeethEnc.com" })])]),
          el("p", { class: "muted", text: t.hadithNote }), link("https://hadeethenc.com", "HadeethEnc.com")
        ]),
        card(t.structureTitle, [el("p", { text: t.structure }), link("https://tanzil.net/docs/Quran_Metadata", "Tanzil.net")]),
        card(t.fontTitle, [el("p", { text: t.font }), link(new URL("../assets/fonts/OFL.txt", import.meta.url).href, t.licence)]),
        el("p", { class: "muted", text: t.independent })
      ])
    ])
  ]);
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => { dialog.remove(); button.focus({ preventScroll: true }); });
  document.body.append(dialog);
  dialog.showModal();
  listTranslations(translations, t);
}

const label = () => { button.textContent = strings().title; };
label();
window.SABILI.onLang(label);
button.onclick = open;
button.hidden = false;
