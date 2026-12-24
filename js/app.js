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

  // Arabic number agreement helpers
  const arHz = (c) => (c === 1 ? "حزب واحد" : c === 2 ? "حزبان" : c <= 10 ? `${c} أحزاب` : `${c} حزباً`);
  const arPpl = (c) => (c === 2 ? "شخصان" : c <= 10 ? `${c} أشخاص` : `${c} شخصاً`);
  const arMonths = (m) => { const x = +m; if (Math.abs(x - 1) < 0.05) return "شهر واحد"; if (Number.isInteger(x)) return x === 2 ? "شهران" : x <= 10 ? `${x} أشهر` : `${x} شهراً`; return `${m} شهر`; };
  const iso = (s) => `\u2066${s}\u2069`; // keep "2 × 1" in a fixed order inside Arabic text
  const T = {
    ar: {
      navCalc: "الحاسبة", navOpt: "اقتراحات", navGroups: "المجموعات", eyebrow: "رفيقك في طريق الخير",
      heroTitle: "اختموا القرآن <em>معاً</em>،<br>بخطة تناسبكم.", heroText: "احسبوا مدة الختمة في ثوانٍ، ثم أنشئوا مجموعة وتابعوا الإنجاز لحظة بلحظة.",
      ctaCalc: "احسب ختمتك", ctaGroup: "أنشئ مجموعة", chip1: "من 2 إلى 30 شخصاً", chip2: "يومي أو أسبوعي", chip3: "متابعة مباشرة",
      calcEyebrow: "الحاسبة", calcTitle: "صمّموا خطتكم", people: "عدد الأشخاص", perLabel: "الأحزاب لكل شخص", day: "يومياً", week: "أسبوعياً",
      doneLabel: "الأحزاب المنجزة حتى الآن", reset: "إعادة الضبط", share: "مشاركة الخطة", makeGroup: "أنشئ مجموعة بهذه الخطة",
      resDur: "مدة الختمة", resLeft: "المتبقي", resRate: "قراءة المجموعة", resEach: "نصيب كل شخص", progress: "التقدّم", optEyebrow: "اقتراحات",
      gEyebrow: "المجموعات", gTitle: "ختمة جماعية، متابعة مباشرة", gSub: "سجّل دخولك، أنشئ مجموعة بخطة الحاسبة، وادعُ أصدقاءك برابط واحد.",
      footer: "رفيقك في طريق الخير", login: "تسجيل الدخول", signup: "حساب جديد", authSub: "احفظ مجموعاتك وتابعوا الإنجاز من أي جهاز.",
      name: "الاسم الظاهر", email: "البريد الإلكتروني", pw: "كلمة المرور (6 أحرف على الأقل)", hzs: "حزب", d1: "يوم", w1: "أسبوع",
      ringSub: "لإتمام الختمة", copied: "تم النسخ ✓", shared: "تم نسخ رابط الخطة ✓", finished: "تمّت الختمة 🎉",
      hz: arHz, ppl: arPpl, hzr: (lo, hi) => `من ${lo} إلى ${hi} ${hi <= 10 ? "أحزاب" : "حزباً"}`,
      unit: (c, p) => p === "day" ? (c === 1 ? "يوم واحد" : c === 2 ? "يومان" : c <= 10 ? `${c} أيام` : `${c} يوماً`) : (c === 1 ? "أسبوع واحد" : c === 2 ? "أسبوعان" : c <= 10 ? `${c} أسابيع` : `${c} أسبوعاً`),
      per: (p) => (p === "day" ? "يومياً" : "أسبوعياً"), mo: (m) => `≈ ${arMonths(m)}`, last: (x) => `الفترة الأخيرة فيها ${arHz(x)} فقط`, fin: (d) => `تنتهي في ${d}`,
      optTitle: (n) => `خيارات مقترحة لمجموعة من ${n === 2 ? "شخصين" : arPpl(n)}`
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
      ringSub: "to finish the khatma", copied: "Copied ✓", shared: "Plan link copied ✓", finished: "Khatma complete 🎉",
      hz: (c) => `${c} hizb`, ppl: (c) => `${c} people`, hzr: (lo, hi) => `${lo} to ${hi} hizb`, unit: (c, p) => `${c} ${p}${c === 1 ? "" : "s"}`,
      per: (p) => (p === "day" ? "per day" : "per week"), mo: (m) => `≈ ${m} months`, last: (x) => `the last period has only ${x} hizb`, fin: (d) => `ends ${d}`,
      optTitle: (n) => `Suggested options for ${n} people`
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
    const fmt = (d) => new Intl.DateTimeFormat(lang === "ar" ? "ar-u-nu-latn" : "en-GB", { day: "numeric", month: "long", year: "numeric" }).format(d);

    $("peopleNum").textContent = S.n; $("peopleRange").value = S.n;
    if (document.activeElement !== $("perNum")) $("perNum").value = S.k;
    if (document.activeElement !== $("doneNum")) $("doneNum").value = S.done;
    document.querySelectorAll("#seg button").forEach((b) => b.classList.toggle("active", b.dataset.p === S.p));

    $("resDur").textContent = L.unit(per, S.p);
    const months = totalDays >= 45 ? " · " + L.mo((totalDays / 30.4).toFixed(1).replace(/\.0$/, "")) : "";
    $("resDurSub").textContent = `≈ ${L.unit(totalDays, "day")}${months}` + (lastLoad < rate ? ` · ${L.last(lastLoad)}` : "");
    $("resLeft").textContent = rem === 0 ? L.finished : L.unit(remPer, S.p);
    $("resLeftSub").textContent = rem === 0 ? "" : `${L.hz(rem)} · ${L.fin(fmt(new Date(Date.now() + remDays * 864e5)))}`;
    $("resRate").textContent = L.hz(rate); $("resRateSub").textContent = `${L.per(S.p)} (${iso(S.n + " × " + S.k)})`;
    const lo = Math.floor(TOTAL / S.n), hi = Math.ceil(TOTAL / S.n);
    $("resEach").textContent = lo === hi ? L.hz(lo) : L.hzr(lo, hi); $("resEachSub").textContent = `${L.hz(S.k)} ${L.per(S.p)}`;
    const pct = Math.round((S.done / TOTAL) * 100);
    $("percent").textContent = pct + "%"; $("progressFill").style.width = pct + "%";

    document.querySelectorAll("#ticks .t").forEach((t, i) => t.setAttribute("class", "t" + (i < S.done ? " done" : i < S.done + rate ? " next" : "")));
    $("ringNum").textContent = L.unit(per, S.p); $("ringSub").textContent = L.ringSub;
    $("planPill").innerHTML = `<span>👥 ${S.n}</span><span>${S.k} ${L.hzs}/${S.p === "day" ? L.d1 : L.w1}</span><b>${L.unit(per, S.p)}</b>`;

    $("optTitle").textContent = L.optTitle(S.n);
    const opt = (k, p) => `<button type="button" class="opt${k === S.k && p === S.p ? " active" : ""}" data-k2="${k}" data-p="${p}"><b>${k} ${L.hzs}</b><small>${L.unit(Math.ceil(TOTAL / Math.min(TOTAL, S.n * k)), p)}</small></button>`;
    $("optDay").innerHTML = [1, 2, 3, 4, 5, 6].map((k) => opt(k, "day")).join("");
    $("optWeek").innerHTML = [1, 2, 3, 5, 7, 10, 14].map((k) => opt(k, "week")).join("");
    try { localStorage.setItem("sabili-calc", JSON.stringify(S)); } catch (e) {}
  }

  function applyLang() {
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    $("langBtn").textContent = lang === "ar" ? "EN" : "ع";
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
