// SABILI - attribution shown with every translation. Publisher details always come from QuranEnc itself.
import { el } from "./dom.js";

const LOGO_URL = new URL("../../assets/sources/quranenc-logo.svg", import.meta.url).href;
const HADEETH_LOGO_URL = new URL("../../assets/sources/hadeethenc-logo.webp", import.meta.url).href;

// The original file, only scaled in proportion, on a white plate so it stays readable in dark mode.
// If the file is missing the plate disappears and the written credit remains.
function logo(src, alt) {
  const plate = el("span", { class: "source-logo" });
  plate.append(el("img", { src, alt, onerror: () => plate.remove() }));
  return plate;
}
export const quranEncLogo = () => logo(LOGO_URL, "QuranEnc.com");
export const hadeethEncLogo = () => logo(HADEETH_LOGO_URL, "HadeethEnc.com");

// Published by QuranEnc in English, so these lines are marked as English in every interface language.
export function attribution(meta, t) {
  const link = el("a", { class: "qr-link", href: meta.sourceUrl, target: "_blank", rel: "noopener", text: t.open });
  return el("section", { class: "qr-source", "aria-label": t.about }, [
    quranEncLogo(),
    el("p", {}, [t.source + " ", el("bdi", {}, [el("strong", { text: meta.source })])]),
    el("p", { lang: "en", dir: "ltr", class: "qr-source-en" }, [el("strong", { text: meta.title }), el("br"), meta.description]),
    el("p", {}, [t.version + " ", el("bdi", { dir: "ltr", text: meta.version }), " · " + t.hafs]),
    el("p", { class: "qr-faint", text: t.structure }),
    link
  ]);
}
