// SABILI - attribution shown with every translation. Publisher details always come from QuranEnc itself.
import { el } from "./dom.js";

// Published by QuranEnc in English, so these lines are marked as English in every interface language.
export function attribution(meta, t) {
  const link = el("a", { class: "qr-link", href: meta.sourceUrl, target: "_blank", rel: "noopener", text: t.open });
  return el("section", { class: "qr-source", "aria-label": t.about }, [
    el("p", {}, [t.source + " ", el("bdi", {}, [el("strong", { text: meta.source })])]),
    el("p", { lang: "en", dir: "ltr", class: "qr-source-en" }, [el("strong", { text: meta.title }), el("br"), meta.description]),
    el("p", {}, [t.version + " ", el("bdi", { dir: "ltr", text: meta.version }), " · " + t.hafs]),
    el("p", { class: "qr-faint", text: t.structure }),
    link
  ]);
}
