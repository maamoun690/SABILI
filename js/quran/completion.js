// SABILI - the "Mark as read" box at the end of a hizb. It changes nothing until the member taps it.
import { el } from "./dom.js";

const SLOW_MS = 8000; // offline, Firestore keeps waiting instead of failing

// tracking: { mine, free, byCreator, ownerName, isDone() -> true | false | null, setDone(value) -> Promise, errorText(error) }
export function completionPanel(tracking, t) {
  if (!tracking.mine) {
    return { node: el("section", { class: "qr-finish" }, [el("p", { text: tracking.free ? (tracking.byCreator ? t.notShared : t.freeHizb) : t.notYours(tracking.ownerName) })]), stop() {} };
  }
  let saving = false;
  const text = el("p", { role: "status" });
  const button = el("button", { type: "button", onclick: () => save(!tracking.isDone()) });
  const node = el("section", { class: "qr-finish" }, [text, button]);

  function refresh() {
    if (saving) return;
    const done = tracking.isDone();
    node.hidden = done === null;
    node.classList.toggle("is-done", done === true);
    text.textContent = done ? t.marked : t.markHint;
    button.textContent = done ? t.undoMark : t.mark;
    button.className = done ? "qr-plain" : "qr-main";
  }

  async function save(value) {
    if (saving) return;
    saving = true;
    button.setAttribute("aria-disabled", "true");
    text.textContent = t.saving;
    const slow = setTimeout(() => { text.textContent = t.slowSave; }, SLOW_MS);
    let failure = null;
    try { await tracking.setDone(value); } catch (e) { console.error(e); failure = e; }
    clearTimeout(slow);
    saving = false;
    button.removeAttribute("aria-disabled");
    refresh();
    if (failure) text.textContent = tracking.errorText(failure);
  }

  document.addEventListener("sabili:groups-changed", refresh);
  refresh();
  return { node, stop: () => document.removeEventListener("sabili:groups-changed", refresh) };
}
