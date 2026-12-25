// SABILI - "Install the app". Shown only where it can work: browsers that offer it, and iPhone or iPad (with the steps).
import { el } from "./quran/dom.js";

const S = window.SABILI, btn = document.getElementById("installBtn");
const installed = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const isApple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

const refresh = () => { btn.hidden = installed() || !(window.sabiliInstall || isApple); };

function appleSteps() {
  const dialog = el("dialog", { class: "modal", "aria-labelledby": "installTitle" }, [
    el("div", { class: "modal-card" }, [
      el("button", { type: "button", class: "close", "aria-label": S.T("closeLabel"), text: "×", onclick: () => dialog.close() }),
      el("h2", { id: "installTitle", text: S.T("install") }),
      el("ol", { class: "install-steps" }, ["installStep1", "installStep2", "installStep3"].map((k) => el("li", { text: S.T(k) }))),
      el("p", { class: "muted", text: S.T("installNote") })
    ])
  ]);
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => { dialog.remove(); btn.focus({ preventScroll: true }); });
  document.body.append(dialog);
  dialog.showModal();
}

btn.onclick = async () => {
  const offer = window.sabiliInstall;
  if (!offer) { if (isApple) appleSteps(); return; }
  window.sabiliInstall = null; // the browser accepts one use only, and sends a new offer later
  try { await offer.prompt(); await offer.userChoice; } catch (e) { console.warn("Install not available:", e); }
  refresh();
};
addEventListener("sabili:can-install", refresh);
addEventListener("appinstalled", () => { window.sabiliInstall = null; btn.hidden = true; S.toast(S.T("installed")); });
refresh();

// Only on the published site, so a local test server never shows an old copy.
if ("serviceWorker" in navigator && location.protocol === "https:") {
  navigator.serviceWorker.register("sw.js").catch((e) => console.warn("Offline copy unavailable:", e));
}
