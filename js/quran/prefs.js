// SABILI - reading preferences, stored on this device only (one localStorage key).
import { APPROVED, LANGUAGES } from "./api.js";

const KEY = "sabili-reader";
export const LIMITS = { arabicSize: [22, 46, 3], textSize: [14, 26, 2] }; // min, max, step (px)
const DEFAULTS = { showArabic: true, arabicSize: 31, textSize: 18, places: {} };

let state = null;
const clamp = (v, [min, max], fallback) => (Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : fallback);

function load() {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { /* unreadable: use defaults */ }
  return {
    chosen: Object.hasOwn(APPROVED, saved.chosen) ? saved.chosen : null, // set only when the reader picks a translation
    showArabic: saved.showArabic !== false,
    arabicSize: clamp(saved.arabicSize, LIMITS.arabicSize, DEFAULTS.arabicSize),
    textSize: clamp(saved.textSize, LIMITS.textSize, DEFAULTS.textSize),
    places: saved.places && typeof saved.places === "object" ? saved.places : {}
  };
}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage blocked */ } };

export function getPrefs() { return (state ||= load()); }
export function setPref(name, value) { getPrefs()[name] = value; save(); }

// The reader's own choice always wins. Before a choice, the default follows the interface language
// (French with the Arabic interface).
export const currentTranslation = (lang) => getPrefs().chosen || LANGUAGES.find((l) => l.code === lang)?.keys[0] || "french_rashid";

// Last verse seen in a hizb ("2:270"). This is a bookmark, not completion.
export const getPlace = (hizb) => getPrefs().places[hizb] || null;
export function setPlace(hizb, verseKey) {
  const { places } = getPrefs();
  if (verseKey) places[hizb] = verseKey; else delete places[hizb];
  save();
}
