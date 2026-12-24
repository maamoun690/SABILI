// SABILI - hizb number -> verse ranges (Hafs numbering).
// The map file carries a "riwaya" field so another reading (e.g. Qalun) can be added later.

const MAP_URL = new URL("../../data/hizb-map.json", import.meta.url);
export const HIZB_COUNT = 60;
const TOTAL_AYAHS = 6236;

let mapPromise = null;

const parseKey = (key) => {
  const [sura, aya] = String(key).split(":").map(Number);
  return { sura, aya };
};

// Rejects a damaged map: the 60 ranges must cover every verse once, in order, with no gap.
export function validateMap(map) {
  const fail = (why) => { throw new Error("Invalid hizb map: " + why); };
  if (!map || map.schema !== 1 || map.riwaya !== "hafs") fail("unknown format");
  const counts = map.suraAyahs;
  if (!Array.isArray(counts) || counts.length !== 114) fail("expected 114 suras");
  if (counts.reduce((a, b) => a + b, 0) !== TOTAL_AYAHS) fail("wrong verse total");
  if (!Array.isArray(map.hizbs) || map.hizbs.length !== HIZB_COUNT) fail("expected 60 hizbs");

  let sura = 1, aya = 1;
  map.hizbs.forEach(([first, last], i) => {
    const a = parseKey(first), b = parseKey(last);
    if (a.sura !== sura || a.aya !== aya) fail(`gap or overlap at hizb ${i + 1}`);
    if (!(b.aya >= 1 && b.aya <= counts[b.sura - 1])) fail(`bad end at hizb ${i + 1}`);
    if (b.sura < a.sura || (b.sura === a.sura && b.aya < a.aya)) fail(`reversed range at hizb ${i + 1}`);
    if (b.aya === counts[b.sura - 1]) { sura = b.sura + 1; aya = 1; } else { sura = b.sura; aya = b.aya + 1; }
  });
  if (sura !== 115) fail("map does not end at 114:6");
  return map;
}

export function loadMap() {
  if (!mapPromise) {
    mapPromise = fetch(MAP_URL)
      .then((r) => { if (!r.ok) throw new Error("Could not load hizb-map.json (HTTP " + r.status + ")"); return r.json(); })
      .then(validateMap)
      .catch((e) => { mapPromise = null; throw e; }); // allow a later retry
  }
  return mapPromise;
}

export async function ayahCount(sura) {
  return (await loadMap()).suraAyahs[sura - 1];
}

// -> { hizb, first:"2:75", last:"2:141", count, parts:[{ sura, from, to }] }
export async function getHizb(n) {
  if (!Number.isInteger(n) || n < 1 || n > HIZB_COUNT) throw new RangeError("Hizb must be between 1 and 60");
  const map = await loadMap();
  const [first, last] = map.hizbs[n - 1];
  const a = parseKey(first), b = parseKey(last);
  const parts = [];
  for (let sura = a.sura; sura <= b.sura; sura++) {
    parts.push({
      sura,
      from: sura === a.sura ? a.aya : 1,
      to: sura === b.sura ? b.aya : map.suraAyahs[sura - 1]
    });
  }
  return { hizb: n, first, last, count: parts.reduce((t, p) => t + p.to - p.from + 1, 0), parts };
}
