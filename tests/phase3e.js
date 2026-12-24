// SABILI - Phase 3E checks. Open through a local server: http://localhost:5500/tests/phase3e.html
import { APPROVED, getTranslation, loadHizb } from "../js/quran/api.js";
import { openReader } from "../js/quran/reader.js";

const $ = (id) => document.getElementById(id), keys = Object.keys(APPROVED);
$("which").append(...keys.map((k) => new Option(k, k)));
$("open").onclick = () => openReader(1);

$("run").onclick = async () => {
  $("run").disabled = true; $("results").replaceChildren(); $("summary").textContent = "Running...";
  let failed = 0;
  for (const key of keys) {
    const li = document.createElement("li");
    try {
      const m = await getTranslation(key), data = await loadHizb(key, 1);
      if (m.language !== APPROVED[key]) throw new Error("language is " + m.language);
      if (m.direction !== (m.language === "ur" ? "rtl" : "ltr")) throw new Error("direction is " + m.direction);
      const bad = data.parts.find((p) => p.error);
      if (bad) throw new Error(`sura ${bad.sura}: ${bad.error.message}`);
      if (data.parts.flatMap((p) => p.verses).length !== 81) throw new Error("expected 81 verses");
      li.textContent = `PASS - ${m.title} | ${m.description} | v${m.version}`; li.className = "ok";
    } catch (e) { failed++; li.textContent = `FAIL - ${key}: ${e.message}`; li.className = "bad"; console.error(key, e); }
    $("results").append(li);
  }
  $("summary").textContent = failed ? `${failed} of ${keys.length} translations failed` : `All ${keys.length} translations passed`;
  $("run").disabled = false;
};

$("full").onclick = async () => {
  const key = $("which").value, bad = new Set();
  $("full").disabled = true;
  try {
    for (let n = 1; n <= 60; n++) {
      $("fullResult").textContent = `${key}: hizb ${n} of 60...`;
      for (const p of (await loadHizb(key, n)).parts) if (p.error) bad.add(`${p.sura} (${p.error.code})`);
    }
    $("fullResult").textContent = bad.size ? `${key}: problem in sura ${[...bad].join(", ")}` : `${key}: all 6,236 verses present`;
  } catch (e) { $("fullResult").textContent = `${key}: ${e.message}`; }
  $("full").disabled = false;
};
