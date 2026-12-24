// SABILI - HadeethEnc.com client: picks one hadith a day from the Qur'an category.
// Published text is kept exactly as received. This module knows nothing about groups, progress or Firebase.
import * as cache from "../quran/cache.js";

const BASE = "https://hadeethenc.com/api/v1/hadeeths";
const CATEGORY = 1; // "The Noble Qur'an and Qur'anic Sciences"
const TIMEOUT_MS = 12000;
const TRIES = 10; // hadiths looked at when one cannot be shown

async function request(path) {
  const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(BASE + path, { signal: ctrl.signal, credentials: "omit", cache: "no-store" });
    if (!res.ok) throw new Error("HadeethEnc answered HTTP " + res.status);
    return await res.json();
  } finally { clearTimeout(timer); }
}

// Every hadith id of the category that exists in this language.
export async function loadIds(lang) {
  const ids = [];
  for (let page = 1, last = 1; page <= last; page++) {
    const body = await request(`/list/?language=${lang}&category_id=${CATEGORY}&page=${page}&per_page=100`);
    if (!Array.isArray(body?.data)) throw new Error("Unexpected hadith list");
    ids.push(...body.data.map((h) => String(h.id)));
    last = Math.min(20, Number(body.meta?.last_page) || 1);
  }
  if (!ids.length || !ids.every((id) => /^\d+$/.test(id))) throw new Error("Unexpected hadith list");
  return [...new Set(ids)];
}

// Only sahih and hasan, read from the Arabic grade, which is worded the same way in every language.
export function isAuthentic(gradeArabic) {
  const grade = String(gradeArabic).replace(/[^\u0621-\u064a ]/g, "").trim();
  return /^(إسناده )?(صحيح|حسن)/.test(grade) && !/ضعيف|موضوع|منكر|شاذ/.test(grade);
}

const filled = (v) => typeof v === "string" && v.trim() !== "";

// -> the hadith, or null when it must not be shown (missing text, source or grade, or not authentic).
export async function loadHadith(lang, id) {
  const h = await request(`/one/?language=${lang}&id=${id}`), arabic = lang === "ar";
  const needed = [h?.title, h?.hadeeth, h?.attribution, h?.grade, h?.explanation, arabic ? h?.hadeeth : h?.hadeeth_ar, arabic ? h?.grade : h?.grade_ar];
  if (String(h?.id) !== id || !needed.every(filled) || !isAuthentic(arabic ? h.grade : h.grade_ar)) return null;
  return {
    id, title: h.title, intro: filled(h.hadeeth_intro) ? h.hadeeth_intro : "", text: h.hadeeth,
    introArabic: !arabic && filled(h.hadeeth_intro_ar) ? h.hadeeth_intro_ar : "", textArabic: arabic ? "" : h.hadeeth_ar,
    attribution: h.attribution, grade: h.grade, gradeArabic: arabic ? h.grade : h.grade_ar, explanation: h.explanation,
    hints: Array.isArray(h.hints) ? h.hints.filter(filled) : [],
    url: `https://hadeethenc.com/${lang}/browse/hadith/${id}`
  };
}

// Same number for everyone on the same calendar day.
export const dayNumber = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);

// One download a day for each language; after that the saved copy is used, also offline.
export async function hadithOfDay(lang) {
  const day = dayNumber(), key = "hadith|" + lang, saved = await cache.get(key);
  if (saved && saved.day === day) return saved.hadith;
  const ids = await loadIds(lang);
  for (let i = 0; i < Math.min(TRIES, ids.length); i++) {
    const hadith = await loadHadith(lang, ids[(day + i) % ids.length]);
    if (hadith) { await cache.set(key, { day, hadith }); return hadith; }
  }
  return null;
}
