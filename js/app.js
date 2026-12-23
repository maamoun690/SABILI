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

  const T = {
    ar: {
      navCalc: "Ø§Ù„Ø­Ø§Ø³Ø¨Ø©", navOpt: "Ø§Ù‚ØªØ±Ø§Ø­Ø§Øª", navGroups: "Ø§Ù„Ù…Ø¬Ù…ÙˆØ¹Ø§Øª", eyebrow: "Ø±ÙÙŠÙ‚Ùƒ ÙÙŠ Ø·Ø±ÙŠÙ‚ Ø§Ù„Ø®ÙŠØ±",
      heroTitle: "Ø§Ø®ØªÙ…ÙˆØ§ Ø§Ù„Ù‚Ø±Ø¢Ù† <em>Ù…Ø¹Ø§Ù‹</em>ØŒ<br>Ø¨Ø®Ø·Ø© ØªÙ†Ø§Ø³Ø¨ÙƒÙ….", heroText: "Ø§Ø­Ø³Ø¨ÙˆØ§ Ù…Ø¯Ø© Ø§Ù„Ø®ØªÙ…Ø© ÙÙŠ Ø«ÙˆØ§Ù†ÙØŒ Ø«Ù… Ø£Ù†Ø´Ø¦ÙˆØ§ Ù…Ø¬Ù…ÙˆØ¹Ø© ÙˆØªØ§Ø¨Ø¹ÙˆØ§ Ø§Ù„Ø¥Ù†Ø¬Ø§Ø² Ù„Ø­Ø¸Ø© Ø¨Ù„Ø­Ø¸Ø©.",
      ctaCalc: "Ø§Ø­Ø³Ø¨ Ø®ØªÙ…ØªÙƒ", ctaGroup: "Ø£Ù†Ø´Ø¦ Ù…Ø¬Ù…ÙˆØ¹Ø©", chip1: "Ù…Ù† 2 Ø¥Ù„Ù‰ 30 Ø´Ø®ØµØ§Ù‹", chip2: "ÙŠÙˆÙ…ÙŠ Ø£Ùˆ Ø£Ø³Ø¨ÙˆØ¹ÙŠ", chip3: "Ù…ØªØ§Ø¨Ø¹Ø© Ù…Ø¨Ø§Ø´Ø±Ø©",
      calcEyebrow: "Ø§Ù„Ø­Ø§Ø³Ø¨Ø©", calcTitle: "ØµÙ…Ù‘Ù…ÙˆØ§ Ø®Ø·ØªÙƒÙ…", people: "Ø¹Ø¯Ø¯ Ø§Ù„Ø£Ø´Ø®Ø§Øµ", perLabel: "Ø§Ù„Ø£Ø­Ø²Ø§Ø¨ Ù„ÙƒÙ„ Ø´Ø®Øµ", day: "ÙŠÙˆÙ…ÙŠØ§Ù‹", week: "Ø£Ø³Ø¨ÙˆØ¹ÙŠØ§Ù‹",
      doneLabel: "Ø§Ù„Ø£Ø­Ø²Ø§Ø¨ Ø§Ù„Ù…Ù†Ø¬Ø²Ø© Ø­ØªÙ‰ Ø§Ù„Ø¢Ù†", reset: "Ø¥Ø¹Ø§Ø¯Ø© Ø§Ù„Ø¶Ø¨Ø·", share: "Ù…Ø´Ø§Ø±ÙƒØ© Ø§Ù„Ø®Ø·Ø©", makeGroup: "Ø£Ù†Ø´Ø¦ Ù…Ø¬Ù…ÙˆØ¹Ø© Ø¨Ù‡Ø°Ù‡ Ø§Ù„Ø®Ø·Ø©",
      resDur: "Ù…Ø¯Ø© Ø§Ù„Ø®ØªÙ…Ø©", resLeft: "Ø§Ù„Ù…ØªØ¨Ù‚ÙŠ", resRate: "Ù‚Ø±Ø§Ø¡Ø© Ø§Ù„Ù…Ø¬Ù…ÙˆØ¹Ø©", resEach: "Ù†ØµÙŠØ¨ ÙƒÙ„ Ø´Ø®Øµ", progress: "Ø§Ù„ØªÙ‚Ø¯Ù‘Ù…", optEyebrow: "Ø§Ù‚ØªØ±Ø§Ø­Ø§Øª",
      gEyebrow: "Ø§Ù„Ù…Ø¬Ù…ÙˆØ¹Ø§Øª", gTitle: "Ø®ØªÙ…Ø© Ø¬Ù…Ø§Ø¹ÙŠØ©ØŒ Ù…ØªØ§Ø¨Ø¹Ø© Ù…Ø¨Ø§Ø´Ø±Ø©", gSub: "Ø³Ø¬Ù‘Ù„ Ø¯Ø®ÙˆÙ„ÙƒØŒ Ø£Ù†Ø´Ø¦ Ù…Ø¬Ù…ÙˆØ¹Ø© Ø¨Ø®Ø·Ø© Ø§Ù„Ø­Ø§Ø³Ø¨Ø©ØŒ ÙˆØ§Ø¯Ø¹Ù Ø£ØµØ¯Ù‚Ø§Ø¡Ùƒ Ø¨Ø±Ø§Ø¨Ø· ÙˆØ§Ø­Ø¯.",
      footer: "Ø±ÙÙŠÙ‚Ùƒ ÙÙŠ Ø·Ø±ÙŠÙ‚ Ø§Ù„Ø®ÙŠØ±", login: "ØªØ³Ø¬ÙŠÙ„ Ø§Ù„Ø¯Ø®ÙˆÙ„", signup: "Ø­Ø³Ø§Ø¨ Ø¬Ø¯ÙŠØ¯", authSub: "Ø§Ø­ÙØ¸ Ù…Ø¬Ù…ÙˆØ¹Ø§ØªÙƒ ÙˆØªØ§Ø¨Ø¹ÙˆØ§ Ø§Ù„Ø¥Ù†Ø¬Ø§Ø² Ù…Ù† Ø£ÙŠ Ø¬Ù‡Ø§Ø².",
      name: "Ø§Ù„Ø§Ø³Ù… Ø§Ù„Ø¸Ø§Ù‡Ø±", email: "Ø§Ù„Ø¨Ø±ÙŠØ¯ Ø§Ù„Ø¥Ù„ÙƒØªØ±ÙˆÙ†ÙŠ", pw: "ÙƒÙ„Ù…Ø© Ø§Ù„Ù…Ø±ÙˆØ± (6 Ø£Ø­Ø±Ù Ø¹Ù„Ù‰ Ø§Ù„Ø£Ù‚Ù„)", hzs: "Ø­Ø²Ø¨", d1: "ÙŠÙˆÙ…", w1: "Ø£Ø³Ø¨ÙˆØ¹",
      ringSub: "Ù„Ø¥ØªÙ…Ø§Ù… Ø§Ù„Ø®ØªÙ…Ø©", copied: "ØªÙ… Ø§Ù„Ù†Ø³Ø® âœ“", shared: "ØªÙ… Ù†Ø³Ø® Ø±Ø§Ø¨Ø· Ø§Ù„Ø®Ø·Ø© âœ“", finished: "ØªÙ…Ù‘Øª Ø§Ù„Ø®ØªÙ…Ø© ðŸŽ‰",
      hz: (c) => (c === 1 ? "Ø­Ø²Ø¨ ÙˆØ§Ø­Ø¯" : c === 2 ? "Ø­Ø²Ø¨Ø§Ù†" : c <= 10 ? `${c} Ø£Ø­Ø²Ø§Ø¨` : `${c} Ø­Ø²Ø¨Ø§Ù‹`),
      ppl: (c) => (c === 2 ? "Ø´Ø®ØµØ§Ù†" : c <= 10 ? `${c} Ø£Ø´Ø®Ø§Øµ` : `${c} Ø´Ø®ØµØ§Ù‹`),
      unit: (c, p) => p === "day" ? (c === 1 ? "ÙŠÙˆÙ… ÙˆØ§Ø­Ø¯" : c === 2 ? "ÙŠÙˆÙ…Ø§Ù†" : c <= 10 ? `${c} Ø£ÙŠØ§Ù…` : `${c} ÙŠÙˆÙ…Ø§Ù‹`) : (c === 1 ? "Ø£Ø³Ø¨ÙˆØ¹ ÙˆØ§Ø­Ø¯" : c === 2 ? "Ø£Ø³Ø¨ÙˆØ¹Ø§Ù†" : c <= 10 ? `${c} Ø£Ø³Ø§Ø¨ÙŠØ¹` : `${c} Ø£Ø³Ø¨ÙˆØ¹Ø§Ù‹`),
      per: (p) => (p === "day" ? "ÙŠÙˆÙ…ÙŠØ§Ù‹" : "Ø£Ø³Ø¨ÙˆØ¹ÙŠØ§Ù‹"), mo: (m) => `â‰ˆ ${m} Ø´Ù‡Ø±`, last: (x) => `Ø§Ù„ÙØªØ±Ø© Ø§Ù„Ø£Ø®ÙŠØ±Ø© ÙÙŠÙ‡Ø§ ${x} ÙÙ‚Ø·`, fin: (d) => `ØªÙ†ØªÙ‡ÙŠ ÙÙŠ ${d}`,
      optTitle: (n) => `Ø®ÙŠØ§Ø±Ø§Øª Ù…Ù‚ØªØ±Ø­Ø© Ù„Ù€ ${n}`
    },
    en: {
      navCalc: "Calculator", navOpt: "Suggestions", navGroups: "Groups", eyebrow: "Your companion on the path of goodness",
      heroTitle: "Complete the Quran <em>together</em>,<br>with a plan that fits.", heroText: "Work out the khatma duration in seconds, then create a group and follow progress live.",
      ctaCalc: "Calculate", ctaGroup: "Create a group", chip1: "2 to 30 people", chip2: "Daily or weekly", chip3: "Live tracking",
      calcEyebrow: "Calculator", calcTitle: "Design your plan", people: "Number of people", perLabel: "Hizb per person", day: "Daily", week: "Weekly",
      doneLabel: "Hizb completed so far", reset: "Reset", share: "Share plan", makeGroup: "Create a group with this plan",
      resDur: "Khatma duration", resLeft: "Remaining", resRate: "Group reading", resEach: "Each person", progress: "Progress", optEyebrow: "Suggestions",
      gEyebrow: "Groups", gTitle: "A shared khatma, tracked live", gSub: "Log in, create a group with the calculator plan, and invite friends with one link.",
      footer: "Your companion on the path of goodness", login: "Log in", signup: "Sign up", authSub: "Keep your groups and follow progress from any device.",
      name: "Display name", email: "Email", pw: "Password (min 6 chars)", hzs: "hizb", d1: "day", w1: "week",
      ringSub: "to finish the khatma", copied: "Copied âœ“", shared: "Plan link copied âœ“", finished: "Khatma complete ðŸŽ‰",
      hz: (c) => `${c} hizb`, ppl: (c) => `${c} people`, unit: (c, p) => `${c} ${p}${c === 1 ? "" : "s"}`,
      per: (p) => (p === "day" ? "per day" : "per week"), mo: (m) => `â‰ˆ ${m} months`, last: (x) => `last period has only ${x} hizb`, fin: (d) => `ends ${d}`,
      optTitle: (n) => `Suggested options for ${n}`
    }
  };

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
    const fmt = (d) => new Intl.DateTimeFormat(lang === "ar" ? "ar" : "en-GB", { day: "numeric", month: "long", year: "numeric" }).format(d);

    $("peopleNum").textContent = S.n; $("peopleRange").value = S.n;
    if (document.activeElement !== $("perNum")) $("perNum").value = S.k;
    if (document.activeElement !== $("doneNum")) $("doneNum").value = S.done;
    document.querySelectorAll("#seg button").forEach((b) => b.classList.toggle("active", b.dataset.p === S.p));

    $("resDur").textContent = L.unit(per, S.p);
    const months = totalDays >= 45 ? " Â· " + L.mo((totalDays / 30.4).toFixed(1).replace(/\.0$/, "")) : "";
    $("resDurSub").textContent = `â‰ˆ ${L.unit(totalDays, "day")}${months}` + (lastLoad < rate ? ` Â· ${L.last(lastLoad)}` : "");
    $("resLeft").textContent = rem === 0 ? L.finished : L.unit(remPer, S.p);
    $("resLeftSub").textContent = rem === 0 ? "" : `${L.hz(rem)} Â· ${L.fin(fmt(new Date(Date.now() + remDays * 864e5)))}`;
    $("resRate").textContent = L.hz(rate); $("resRateSub").textContent = `${L.per(S.p)} (${S.n} Ã— ${S.k})`;
    const lo = Math.floor(TOTAL / S.n), hi = Math.ceil(TOTAL / S.n);
    $("resEach").textContent = lo === hi ? L.hz(lo) : `${lo}â€“${hi} ${L.hzs}`; $("resEachSub").textContent = `${L.hz(S.k)} ${L.per(S.p)}`;
    const pct = Math.round((S.done / TOTAL) * 100);
    $("percent").textContent = pct + "%"; $("progressFill").style.width = pct + "%";

    document.querySelectorAll("#ticks .t").forEach((t, i) => t.setAttribute("class", "t" + (i < S.done ? " done" : i < S.done + rate ? " next" : "")));
    $("ringNum").textContent = L.unit(per, S.p); $("ringSub").textContent = L.ringSub;
    $("planPill").textContent = `ðŸ‘¥ ${S.n} Â· ${S.k} ${L.hzs}/${S.p === "day" ? L.d1 : L.w1} Â· ${L.unit(per, S.p)}`;

    $("optTitle").textContent = L.optTitle(L.ppl(S.n));
    const opt = (k, p) => `<button type="button" class="opt${k === S.k && p === S.p ? " active" : ""}" data-k2="${k}" data-p="${p}"><b>${k} ${L.hzs}</b><small>${L.unit(Math.ceil(TOTAL / Math.min(TOTAL, S.n * k)), p)}</small></button>`;
    $("optDay").innerHTML = [1, 2, 3, 4, 5, 6].map((k) => opt(k, "day")).join("");
    $("optWeek").innerHTML = [1, 2, 3, 5, 7, 10, 14].map((k) => opt(k, "week")).join("");
    try { localStorage.setItem("sabili-calc", JSON.stringify(S)); } catch (e) {}
  }

  function applyLang() {
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    $("langBtn").textContent = lang === "ar" ? "EN" : "Ø¹";
    document.querySelectorAll("[data-k]").forEach((el) => { const v = T[lang][el.dataset.k]; if (typeof v === "string") el.innerHTML = v; });
    document.querySelectorAll("[data-ph]").forEach((el) => { el.placeholder = T[lang][el.dataset.ph] || ""; });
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
  $("langBtn").onclick = () => { lang = lang === "ar" ? "en" : "ar"; localStorage.setItem("sabili-lang", lang); applyLang(); };
  $("themeBtn").onclick = () => { const d = document.documentElement.dataset.theme !== "dark"; document.documentElement.dataset.theme = d ? "dark" : "light"; localStorage.setItem("sabili-theme", d ? "dark" : "light"); };
  const th = localStorage.getItem("sabili-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  document.documentElement.dataset.theme = th;
  $("year").textContent = new Date().getFullYear();

  const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: 0.08 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  window.SABILI = { lang: () => lang, T: (k) => T[lang][k], plan: () => ({ n: S.n, k: S.k, p: S.p }), toast, onLang: (f) => subs.push(f), hash: () => new URLSearchParams(location.hash.slice(1)) };
  applyLang();
})();