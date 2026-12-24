// SABILI - Phase 5 checks. Open through a local server: http://localhost:5500/tests/phase5.html
import { hadithOfDay, isAuthentic, loadHadith, loadIds } from "../js/hadith/hadith.js";

const $ = (id) => document.getElementById(id), langs = Object.keys(window.SABILI_I18N);
$("which").append(...langs.map((c) => new Option(window.SABILI_I18N[c].name, c)));
const markup = (h) => /<\/?[a-z][^>]*>|&[a-z]+;/i.test([h.title, h.intro, h.text, h.textArabic, h.explanation, ...h.hints].join(" "));

$("run").onclick = async () => {
  $("run").disabled = true; $("results").replaceChildren(); $("summary").textContent = "Running...";
  let failed = 0;
  for (const c of langs) {
    const li = document.createElement("li");
    try {
      const h = await hadithOfDay(c);
      if (!h) throw new Error("no hadith can be shown today");
      if (!isAuthentic(h.gradeArabic)) throw new Error("grade: " + h.gradeArabic);
      if (markup(h)) throw new Error("the text contains HTML codes, hadith " + h.id);
      li.textContent = `PASS - ${c} | hadith ${h.id} | ${h.grade} | ${h.attribution}`; li.className = "ok";
    } catch (e) { failed++; li.textContent = `FAIL - ${c}: ${e.message}`; li.className = "bad"; console.error(c, e); }
    $("results").append(li);
  }
  $("summary").textContent = failed ? `${failed} of ${langs.length} languages failed` : `All ${langs.length} languages passed`;
  $("run").disabled = false;
};

$("full").onclick = async () => {
  const c = $("which").value, shown = new Map(), html = [], hidden = [];
  $("full").disabled = true; $("grades").textContent = "";
  try {
    const ids = await loadIds(c);
    let next = 0, done = 0;
    await Promise.all(Array.from({ length: 4 }, async () => {
      while (next < ids.length) {
        const id = ids[next++], h = await loadHadith(c, id);
        if (!h) hidden.push(id); else { shown.set(h.gradeArabic, (shown.get(h.gradeArabic) || 0) + 1); if (markup(h)) html.push(id); }
        $("fullResult").textContent = `${++done} of ${ids.length}...`;
      }
    }));
    $("fullResult").textContent = `${c}: ${ids.length - hidden.length} of ${ids.length} can be shown`;
    $("grades").textContent = [...shown].map(([g, n]) => `${n} x ${g}`).join("\n") + `\nNot shown: ${hidden.join(", ") || "none"}\nWith HTML codes: ${html.join(", ") || "none"}`;
  } catch (e) { $("fullResult").textContent = `${c}: ${e.message}`; }
  $("full").disabled = false;
};
