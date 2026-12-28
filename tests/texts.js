// SABILI - lists every interface text next to the Arabic, and reports missing ones.
const all = window.SABILI_I18N, $ = (id) => document.getElementById(id);
const EXAMPLES = { // arguments used to show the texts that contain numbers or names
  hz: [[1], [2], [11]], hzn: [[1], [2]], ppl: [[2], [5], [30]], hzr: [[8, 9]], unit: [[1, "day"], [15, "day"], [1, "week"], [4, "week"]], per: [["day"], ["week"]],
  ringKey: [[1, "day"], [2, "day"], [14, "week"]], mo: [["1.5"], ["7"]], last: [[1], [4]], fin: [["1 janvier 2027"]], optTitle: [[2], [5]], delT: [["Test"]], delP: [[1, 0], [2, 12]], plan: [[2, 1, "day"], [5, 2, "week"]],
  doneT: [[0], [1], [12]], rng: [[1, 1], [1, 2]], period: [["day"], ["week"]], hizb: [[5]], loadingPart: [[3, 28]], resumed: [["2:30"]], verses: [[1, 1], [1, 7]], outdated: [["1.0.6"]], notYours: [["Sara"]], by: [["Sara"]], took: [[0], [3]], to: [["Sara"]], given: [[0], [3]], left: [[60], [3]]
};
const flat = (o, path = "") => Object.entries(o).flatMap(([k, v]) => (v && typeof v === "object" ? flat(v, path + k + ".") : [[path + k, v]]));
const texts = (code) => new Map(flat({ app: all[code].app, groups: all[code].groups, reader: all[code].reader }));
const show = (key, v) => (typeof v === "function" ? (EXAMPLES[key.split(".").pop()] || []).map((a) => v(...a)).join("\n") : v ?? "MISSING");

function render() {
  const code = $("lang").value, ar = texts("ar"), other = texts(code);
  const missing = [...ar.keys()].filter((k) => !other.has(k) || typeof other.get(k) !== typeof ar.get(k));
  $("head").textContent = all[code].name;
  $("check").textContent = missing.length ? "Missing: " + missing.join(", ") : `Complete: ${ar.size} texts`;
  $("rows").replaceChildren(...[...ar].map(([key, v]) => {
    const tr = document.createElement("tr");
    for (const [text, dir, lang] of [[key, "ltr", "en"], [show(key, v), "rtl", "ar"], [show(key, other.get(key)), all[code].dir, code]]) {
      const td = document.createElement("td"); td.textContent = text; td.dir = dir; td.lang = lang; td.style.whiteSpace = "pre-line"; tr.append(td);
    }
    return tr;
  }));
}
$("lang").append(...Object.keys(all).filter((c) => c !== "ar").reverse().map((c) => new Option(all[c].name + (all[c].draft ? " (draft)" : ""), c)));
const asked = new URLSearchParams(location.search).get("lang");
if (asked && Object.hasOwn(all, asked) && asked !== "ar") $("lang").value = asked;
$("lang").onchange = render;
render();
