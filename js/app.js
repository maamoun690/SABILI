// SABILI - calculator, ring, theme, language, toasts
(() => {
  const $ = (id) => document.getElementById(id);
  const TOTAL = 60;
  const S = { n: 2, k: 1, p: "day", done: 0 };
  let lang = localStorage.getItem("sabili-lang") || "ar";
  const subs = [];
  try { Object.assign(S, JSON.parse(localStorage.getItem("sabili-calc") || "{}")); } catch (e) {}
  const hp = new URLSearchParams(location.hash.slice(1));
  if (hp.get("n")) { S.n = +hp.get("n"); S.k = +hp.get("k") || S.k; S.p = hp.get("p") || S.p; }
  const clamp = (v, a, b) => Math.max(a, Math.min(b, Math.round(+v) || a));

  const iso = (s) => `\u2066${s}\u2069`; // keep "2 × 1" in a fixed order inside Arabic text
  const I18N = window.SABILI_I18N; // one file per language in js/i18n
  const T = Object.fromEntries(Object.entries(I18N).map(([code, l]) => [code, l.app]));
  // Languages marked "draft" are hidden until a native speaker has reviewed them. Reviewers open the site with ?drafts
  const preview = new URLSearchParams(location.search).has("drafts");
  const menu = Object.entries(I18N).filter(([, l]) => preview || !l.draft);
  if (!menu.some(([code]) => code === lang)) lang = "ar";

  function toast(msg, bad) {
    const el = document.createElement("div");
    el.className = "toast" + (bad ? " err" : ""); el.textContent = msg;
    $("toasts").appendChild(el); setTimeout(() => el.remove(), 3200);
  }

  function render() {
    const L = T[lang];
    S.n = clamp(S.n, 2, 30); S.k = clamp(S.k, 1, 60); S.done = clamp(S.done || 0, 0, TOTAL); if (S.p !== "week") S.p = "day";
    const rate = Math.min(TOTAL, S.n * S.k), per = Math.ceil(TOTAL / rate), dp = S.p === "day" ? 1 : 7;
    const totalDays = per * dp, rem = TOTAL - S.done, remPer = Math.ceil(rem / rate), remDays = remPer * dp, lastLoad = TOTAL - (per - 1) * rate;
    const fmt = (d) => new Intl.DateTimeFormat(I18N[lang].locale, { day: "numeric", month: "long", year: "numeric" }).format(d);

    $("peopleNum").textContent = S.n; $("peopleRange").value = S.n;
    if (document.activeElement !== $("perNum")) $("perNum").value = S.k;
    if (document.activeElement !== $("doneNum")) $("doneNum").value = S.done;
    document.querySelectorAll("#seg button").forEach((b) => b.classList.toggle("active", b.dataset.p === S.p));

    $("resDur").textContent = L.unit(per, S.p);
    const months = totalDays >= 45 ? L.mo((totalDays / 30.4).toFixed(1).replace(/\.0$/, "")) : "";
    $("resDurSub").textContent = [
      rem ? L.fin(fmt(new Date(Date.now() + remDays * 864e5))) : "",
      S.p === "week" ? `≈ ${L.unit(totalDays, "day")}` : "", // "30 days ≈ 30 days" says nothing
      months, lastLoad < rate ? L.last(lastLoad) : ""
    ].filter(Boolean).join(" · ");
    $("resLeft").textContent = rem === 0 ? L.finished : L.unit(remPer, S.p);
    $("resLeftSub").textContent = rem === 0 ? "" : L.hz(rem);
    $("resRate").textContent = L.hz(rate); $("resRateSub").textContent = `${L.per(S.p)} (${iso(S.n + " × " + S.k)})`;
    const lo = Math.floor(TOTAL / S.n), hi = Math.ceil(TOTAL / S.n);
    $("resEach").textContent = lo === hi ? L.hz(lo) : L.hzr(lo, hi); $("resEachSub").textContent = `${L.hz(S.k)} ${L.per(S.p)}`;
    const pct = Math.round((S.done / TOTAL) * 100);
    $("percent").textContent = pct + "%"; $("progressFill").style.width = pct + "%";

    document.querySelectorAll("#ticks .t").forEach((t, i) => t.setAttribute("class", "t" + (i < S.done ? " done" : i < S.done + rate ? " next" : "")));
    $("ringNum").textContent = L.unit(per, S.p); $("ringSub").textContent = L.ringSub;
    $("ringKey").textContent = rem ? L.ringKey(Math.min(rate, rem), S.p) : ""; // explains the gold marks
    $("planPill").innerHTML = `<span>${L.ppl(S.n)}</span><span>${L.hz(S.k)} ${L.per(S.p)}</span><b>${L.unit(per, S.p)}</b>`;

    $("optTitle").textContent = L.optTitle(S.n);
    const opt = (k, p) => `<button type="button" class="opt${k === S.k && p === S.p ? " active" : ""}" data-k2="${k}" data-p="${p}"><b>${L.hzn(k)}</b><small>${L.unit(Math.ceil(TOTAL / Math.min(TOTAL, S.n * k)), p)}</small></button>`;
    $("optDay").innerHTML = [1, 2, 3, 4, 5, 6].map((k) => opt(k, "day")).join("");
    $("optWeek").innerHTML = [1, 2, 3, 5, 7, 10, 14].map((k) => opt(k, "week")).join("");
    try { localStorage.setItem("sabili-calc", JSON.stringify(S)); } catch (e) {}
  }

  function applyLang() {
    document.documentElement.lang = lang; document.documentElement.dir = I18N[lang].dir;
    document.title = T[lang].title;
    $("langCode").textContent = I18N[lang].short; $("langSel").value = lang;
    document.querySelectorAll("[data-k]").forEach((el) => { const v = T[lang][el.dataset.k]; if (typeof v === "string") el.innerHTML = v; });
    document.querySelectorAll("[data-ph]").forEach((el) => { el.placeholder = T[lang][el.dataset.ph] || ""; });
    document.querySelectorAll("[data-al]").forEach((el) => el.setAttribute("aria-label", T[lang][el.dataset.al]));
    render(); subs.forEach((f) => f());
  }

  // build ring ticks
  $("ticks").innerHTML = Array.from({ length: TOTAL }, (_, i) => `<rect class="t" style="--i:${i}" x="197.5" y="14" width="5" height="26" rx="2.5" transform="rotate(${i * 6} 200 200)"/>`).join("");

  // events
  $("minus").onclick = () => { S.n--; render(); };
  $("plus").onclick = () => { S.n++; render(); };
  $("peopleRange").oninput = (e) => { S.n = +e.target.value; render(); };
  $("perNum").oninput = (e) => { S.k = +e.target.value; render(); };
  $("doneNum").oninput = (e) => { S.done = +e.target.value; render(); };
  $("seg").onclick = (e) => { const b = e.target.closest("button"); if (b) { S.p = b.dataset.p; render(); } };
  document.querySelector(".shell").addEventListener("click", (e) => { const b = e.target.closest(".opt[data-k2]"); if (b) { S.k = +b.dataset.k2; S.p = b.dataset.p; render(); } });
  $("resetBtn").onclick = () => { Object.assign(S, { n: 2, k: 1, p: "day", done: 0 }); $("perNum").blur(); $("doneNum").blur(); render(); };
  $("shareBtn").onclick = async () => {
    const url = `${location.origin}${location.pathname}#n=${S.n}&k=${S.k}&p=${S.p}`;
    try { await navigator.clipboard.writeText(url); toast(T[lang].shared); } catch (e) { toast(url); }
  };
  const makeGroup = () => { document.getElementById("groups").scrollIntoView({ behavior: "smooth" }); document.dispatchEvent(new CustomEvent("sabili:make-group")); };
  $("makeGroup").onclick = makeGroup; $("heroGroup").onclick = makeGroup;
  $("langSel").innerHTML = menu.map(([code, l]) => `<option value="${code}" lang="${code}">${l.name}</option>`).join("");
  $("langSel").onchange = (e) => { lang = e.target.value; localStorage.setItem("sabili-lang", lang); applyLang(); };
  $("themeBtn").onclick = () => { const d = document.documentElement.dataset.theme !== "dark"; document.documentElement.dataset.theme = d ? "dark" : "light"; localStorage.setItem("sabili-theme", d ? "dark" : "light"); };
  const th = localStorage.getItem("sabili-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  document.documentElement.dataset.theme = th;
  // small-screen menu: closes after a choice, a click elsewhere or Escape
  const mob = $("mobMenu");
  document.addEventListener("click", (e) => { if (mob.open && (!mob.contains(e.target) || e.target.closest("a"))) mob.open = false; });
  mob.addEventListener("keydown", (e) => { if (e.key === "Escape" && mob.open) { mob.open = false; mob.querySelector("summary").focus(); } });
  $("year").textContent = new Date().getFullYear();

  const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: 0.08 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  window.SABILI = { lang: () => lang, T: (k) => T[lang][k], plan: () => ({ n: S.n, k: S.k, p: S.p }), toast, onLang: (f) => subs.push(f), hash: () => new URLSearchParams(location.hash.slice(1)) };
  applyLang();
})();
