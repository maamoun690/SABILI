// SABILI - app.js
// The creator chooses: number of people (2-30) and hizb per person per day (1-3).
// Khatma length = ceil(60 / (people x hizbPerDay)).  2 people x 1 = 30 days, 30 people x 2 = 1 day.
const $ = (id) => document.getElementById(id);
const TOTAL = 60, MAXM = 30, MINM = 2, V = "10.12.0";
const AUTH_URL = `https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`;
const FS_URL = `https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`;

let fb = null, user = null, unsub = null, pendingName = "", viewDay = null;
let lang = localStorage.getItem("sabili-lang") || "ar";

// ---------- schedule maths ----------
const daysFor = (n, k) => Math.ceil(TOTAL / (n * k));
const dayHizb = (d, i, n, k) => {           // hizb of member #i on day d
  const s = (d - 1) * n * k + i * k + 1;
  return Array.from({ length: k }, (_, j) => s + j).filter((h) => h <= TOTAL);
};
function demoState() {
  const members = ["d1", "d2", "d3", "d4", "d5"];
  return { name: "Demo", owner: "d1", capacity: 5, perDay: 2, members, names: { d1: "أنا", d2: "أحمد", d3: "مريم", d4: "يوسف", d5: "سارة" },
    started: true, startDate: Date.now(), done: { h1: "d1", h3: "d2" }, code: "SABILI-DEMO" };
}
const emptyState = () => ({ empty: true, capacity: 2, perDay: 1, members: [], names: {}, started: false, done: {}, code: "" });
let state = demoState();
const me = () => (user ? user.uid : "d1");
const live = () => fb && user && state.code;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const totalDays = () => daysFor(state.capacity || 2, state.perDay || 1);
const curDay = () => (state.started ? Math.min(totalDays(), Math.floor((Date.now() - state.startDate) / 864e5) + 1) : 0);
const shownDay = () => Math.max(1, Math.min(totalDays(), viewDay ?? curDay() ?? 1));

// ---------- i18n ----------
const AR = {
  partnerTitle: "مجموعتي", partnerDesc: "أنشئ مجموعة من 2 إلى 30 شخصاً واختر كم حزباً يقرأ كل واحد يومياً.",
  pairButton: "إنشاء أو الانضمام لمجموعة", connectPartner: "مجموعة الختمة",
  pairExplain: "أنشئ مجموعة جديدة، أو أدخل رمز دعوة للانضمام إلى مجموعة.", join: "انضم إلى المجموعة",
  today: "ورد اليوم", completedDays: "أحزاب منجزة", remainingDays: "أحزاب متبقية", completeBtn: "أنجزت ورد اليوم",
  quranIntro: "نتقاسم الأحزاب الستين بين أعضاء المجموعة حتى نختم معاً."
};
const EN = {
  navHome: "Home", navChallenge: "Challenge", navOther: "Other challenges", eyebrow: "A small journey, a big impact",
  heroTitle: "Goodness is better <em>together.</em>", heroText: "Make a daily appointment with goodness, and encourage each other to stay consistent.",
  start: "Start your journey", welcome: "Welcome to Sabili", sharedGoal: "Our shared goal", quranChallenge: "Complete the Holy Quran",
  quranIntro: "We share the 60 hizb among the group members until we finish together.", today: "Today's portion",
  completeBtn: "I finished today's portion", smallHabits: "Daily steps", otherChallenges: "Goodness challenges",
  adhkar: "Morning & evening adhkar", adhkarDesc: "Keep your daily remembrance", goodDeed: "A good deed", goodDeedDesc: "Something kind, however small",
  reflection: "Reflect on a verse", reflectionDesc: "Ponder a verse today", together: "Together", partnerTitle: "My group",
  partnerDesc: "Create a group of 2 to 30 people and choose how many hizb each reads per day.", pairButton: "Create or join a group",
  inviteCode: "Invite code", quote: "The most beloved deeds to Allah are the most consistent, even if small.", quoteSource: "Prophetic hadith",
  yourJourney: "Our journey in numbers", completedDays: "Hizb completed", remainingDays: "Hizb remaining", setupEyebrow: "Get started",
  accountSetup: "Account & groups", login: "Log in / Sign up", firebaseGuide: "Firebase setup",
  footer: "Your companion on the path of goodness", account: "Your Sabili account", email: "Email", password: "Password",
  displayName: "Display name", signup: "Sign up", loginOnly: "Log in", connectPartner: "Khatma group",
  pairExplain: "Create a new group, or enter an invite code to join one.", join: "Join the group"
};
const D = {
  ar: { hizb: "الأحزاب", day: "اليوم", days: "يوماً", unit: "حزب", on: "متصل", off: "غير مسجّل", demo: "وضع المعاينة", guest: "ضيفنا الكريم",
    noGroup: "أنشئ مجموعة أو انضم إليها من زر «إنشاء أو الانضمام لمجموعة».", wait: "في انتظار اكتمال الأعضاء", ready: "اكتمل العدد، يبدأ المنشئ الختمة",
    target: "المطلوب حتى اليوم", done: "أنجزتم", startBtn: "ابدأ الختمة", prev: "اليوم السابق", next: "اليوم التالي", members: "أشخاص",
    gname: "اسم المجموعة", capLabel: "عدد الأشخاص (من 2 إلى 30)", perLabel: "عدد الأحزاب لكل شخص يومياً", create: "إنشاء مجموعة جديدة",
    empty: "لا يوجد أعضاء بعد", calc: (n, k, d) => `المدة: ${d} ${d === 1 ? "يوم" : d <= 10 ? "أيام" : "يوماً"} · المجموعة تقرأ ${Math.min(TOTAL, n * k)} حزباً يومياً` },
  en: { hizb: "Hizb", day: "Day", days: "days", unit: "hizb", on: "Connected", off: "Signed out", demo: "Demo mode", guest: "Dear guest",
    noGroup: "Create a group or join one with the \"Create or join a group\" button.", wait: "waiting for all members", ready: "group is full - the owner starts the khatma",
    target: "Target so far", done: "Done", startBtn: "Start the khatma", prev: "Previous day", next: "Next day", members: "people",
    gname: "Group name", capLabel: "Number of people (2 to 30)", perLabel: "Hizb per person per day", create: "Create a new group",
    empty: "No members yet", calc: (n, k, d) => `Duration: ${d} day${d === 1 ? "" : "s"} · the group reads ${Math.min(TOTAL, n * k)} hizb per day` }
};
const ERR = {
  "auth/email-already-in-use": ["البريد مستخدم من قبل", "Email already in use"],
  "auth/invalid-credential": ["البريد أو كلمة المرور غير صحيحة", "Wrong email or password"],
  "auth/invalid-email": ["بريد غير صالح", "Invalid email"],
  "auth/weak-password": ["كلمة المرور ضعيفة (6 أحرف على الأقل)", "Weak password (min 6 chars)"],
  "auth/operation-not-allowed": ["فعّل Email/Password في Firebase", "Enable Email/Password in Firebase"],
  "permission-denied": ["قواعد Firestore ترفض العملية (انشر القواعد الجديدة)", "Firestore rules denied this (publish the new rules)"]
};
const errText = (e) => { const m = ERR[e.code]; return m ? m[lang === "ar" ? 0 : 1] : (e.code || e.message); };

function injectUi() {
  $("planSelect").closest(".plan-picker").hidden = true;      // plan is now computed per group
  const form = $("pairDialog").querySelector("form");
  const box = document.createElement("div");
  box.style.cssText = "display:grid;gap:10px";
  box.innerHTML = `<label id="gnLabel"></label><input id="groupName" maxlength="40">
    <label id="capLabel"></label><input id="groupCap" type="number" min="2" max="30" value="2">
    <label id="perLabel"></label><select id="groupPer"><option>1</option><option>2</option><option>3</option></select>
    <p class="hint" id="groupCalc"></p>
    <button class="btn btn-primary full" id="createGroupBtn" type="button"></button>
    <hr style="border:0;border-top:1px dashed var(--line);margin:6px 0">`;
  form.insertBefore(box, $("pairCodeInput"));
  const start = document.createElement("button");
  start.className = "btn btn-light"; start.id = "startBtn"; start.hidden = true;
  const prev = document.createElement("button");
  prev.className = "btn btn-outline"; prev.id = "prevDayBtn";
  const actions = document.querySelector(".section-actions");
  actions.prepend(start);
  actions.insertBefore(prev, $("nextDayBtn"));
  $("nextDayBtn").removeAttribute("data-i18n");
  document.querySelector(".today-card .hint").removeAttribute("data-i18n");
}
const readForm = () => ({ n: Math.max(MINM, Math.min(MAXM, parseInt($("groupCap").value, 10) || MINM)), k: parseInt($("groupPer").value, 10) || 1 });
function updateCalc() { const { n, k } = readForm(); $("groupCalc").textContent = D[lang].calc(n, k, daysFor(n, k)); }

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  $("langBtn").textContent = lang === "ar" ? "EN" : "ع";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    if (!el.dataset.ar) el.dataset.ar = el.innerHTML;
    const k = el.dataset.i18n;
    el.innerHTML = lang === "ar" ? (AR[k] ?? el.dataset.ar) : (EN[k] ?? el.dataset.ar);
  });
  const t = D[lang];
  $("gnLabel").textContent = t.gname; $("capLabel").textContent = t.capLabel; $("perLabel").textContent = t.perLabel;
  $("createGroupBtn").textContent = t.create; $("startBtn").textContent = t.startBtn; $("prevDayBtn").textContent = t.prev;
  updateCalc(); render();
}

// ---------- rendering ----------
function render() {
  const t = D[lang], s = state;
  const members = s.members || [], n = members.length, cap = s.capacity || 2, k = s.perDay || 1;
  const done = s.done || {};
  const doneN = Object.values(done).filter(Boolean).length;
  const pct = Math.round((doneN / TOTAL) * 100);
  const total = totalDays(), vd = shownDay(), cd = curDay();
  const expected = s.started ? Math.min(TOTAL, cd * cap * k) : 0;

  $("planLabel").textContent = `${total} ${t.days}`;
  $("totalProgress").textContent = `${doneN} / ${TOTAL} ${t.unit}`;
  $("percent").textContent = pct + "%";
  $("progressFill").style.width = pct + "%";
  $("dayTitle").textContent = s.started ? `${t.day} ${vd}` : "—";
  $("dayCount").textContent = s.started ? `${vd} / ${total}` : `${n} / ${cap}`;
  $("doneDays").textContent = doneN;
  $("remaining").textContent = TOTAL - doneN;
  $("inviteCode").textContent = s.code || "—";

  const hint = document.querySelector(".today-card .hint");
  hint.textContent = s.empty ? t.noGroup
    : !s.started ? `${s.name} · ${n}/${cap} ${t.members} - ${n < cap ? t.wait : t.ready}`
    : `${s.name} · ${t.target}: ${expected} ${t.unit} · ${t.done}: ${doneN}`;

  $("startBtn").hidden = !(live() && !s.started && s.owner === user.uid && n === cap);
  $("prevDayBtn").textContent = t.prev; $("nextDayBtn").textContent = t.next;
  $("prevDayBtn").disabled = !s.started || vd <= 1;
  $("nextDayBtn").disabled = !s.started || vd >= total;
  $("completeBtn").disabled = !s.started;

  $("dailyTasks").innerHTML = n === 0 ? `<p class="muted">${s.empty ? t.noGroup : t.empty}</p>` : members.map((uid, i) => {
    const name = (s.names && s.names[uid]) || "—";
    const list = s.started ? dayHizb(vd, i, cap, k) : [];
    const mDone = list.filter((h) => done["h" + h]).length;
    const can = !live() || uid === me();
    const chips = list.length ? `<div class="hizb-grid">${list.map((h) => `<button class="hizb-chip${done["h" + h] ? " done" : ""}" data-h="${h}" ${can ? "" : "disabled"}>${h}</button>`).join("")}</div>` : "";
    const sub = list.length ? `${t.hizb} ${list[0]}${list.length > 1 ? "–" + list[list.length - 1] : ""} · ${mDone}/${list.length}` : (s.started ? "—" : "");
    return `<div class="member-card"><div class="task-person"><span class="person-icon${i % 2 ? " second" : ""}">${esc(name[0] || "؟")}</span><span><b>${esc(name)}${uid === me() ? " ✦" : ""}${uid === s.owner ? " ★" : ""}</b><small>${sub}</small></span></div>${chips}</div>`;
  }).join("");

  if (user) {
    $("welcomeName").textContent = user.displayName || pendingName || (user.email || "").split("@")[0];
    $("connectionText").textContent = t.on;
  } else {
    $("welcomeName").textContent = t.guest;
    $("connectionText").textContent = fb ? t.off : t.demo;
  }
}

// ---------- Firebase ----------
async function initFirebase() {
  try {
    const cfg = await import("./firebase-config.js");
    if (!cfg.auth || !cfg.db) throw new Error("firebase-config.js must export auth and db");
    const A = await import(AUTH_URL), F = await import(FS_URL);
    fb = { auth: cfg.auth, db: cfg.db, A, F };
    A.onAuthStateChanged(cfg.auth, onUser);
  } catch (e) { console.warn("Firebase not available - demo mode:", e); }
}

async function onUser(u) {
  user = u;
  if (u) {
    if ($("authDialog").open) $("authDialog").close();
    try { await loadUserGroup(u); } catch (e) { console.error(e); $("connectionText").textContent = errText(e); }
  } else {
    if (unsub) unsub(); unsub = null; state = demoState(); viewDay = null;
  }
  render();
}

async function loadUserGroup(u) {
  const { doc, getDoc, setDoc } = fb.F;
  const uref = doc(fb.db, "users", u.uid);
  const snap = await getDoc(uref);
  const name = pendingName || u.displayName || (u.email || "user").split("@")[0];
  if (!snap.exists()) await setDoc(uref, { displayName: name, email: u.email });
  const code = snap.exists() ? snap.data().groupId : null;
  if (code) watchGroup(code); else state = emptyState();
}

function watchGroup(code) {
  if (unsub) unsub();
  viewDay = null;
  const { doc, onSnapshot } = fb.F;
  unsub = onSnapshot(doc(fb.db, "groups", code), (snap) => {
    state = snap.exists() ? { ...snap.data(), code } : emptyState();
    render();
  }, (e) => { $("connectionText").textContent = errText(e); });
}
const groupRef = () => fb.F.doc(fb.db, "groups", state.code);

// ---------- actions ----------
async function setHizb(list, value) {
  if (!list.length) return;
  if (live()) {
    const upd = {}; list.forEach((h) => { upd[`done.h${h}`] = value; });
    try { await fb.F.updateDoc(groupRef(), upd); } catch (e) { alert(errText(e)); }
  } else { list.forEach((h) => { state.done["h" + h] = value; }); render(); }
}
const toggleHizb = (h) => setHizb([h], state.done && state.done["h" + h] ? "" : me());
function completeToday() {
  const i = state.members.indexOf(me());
  if (i < 0) return;
  const list = dayHizb(shownDay(), i, state.capacity, state.perDay);
  const allDone = list.every((h) => state.done["h" + h]);
  setHizb(list, allDone ? "" : me());
}
async function startGroup() {
  try { await fb.F.updateDoc(groupRef(), { started: true, startDate: Date.now() }); } catch (e) { alert(errText(e)); }
}
const goDay = (d) => { viewDay = d; render(); };

async function authAction(mode) {
  const msg = $("authMessage");
  if (!fb) { msg.textContent = lang === "ar" ? "Firebase غير مفعّل: راجع js/firebase-config.js" : "Firebase not configured: check js/firebase-config.js"; return; }
  const email = $("email").value.trim(), pw = $("password").value, name = $("displayName").value.trim();
  if (!email || pw.length < 6) { msg.textContent = lang === "ar" ? "أدخل بريداً وكلمة مرور (6 أحرف على الأقل)" : "Enter an email and a password (6+ chars)"; return; }
  msg.textContent = "…";
  try {
    if (mode === "signup") {
      pendingName = name || email.split("@")[0];
      const cred = await fb.A.createUserWithEmailAndPassword(fb.auth, email, pw);
      await fb.A.updateProfile(cred.user, { displayName: pendingName });
    } else await fb.A.signInWithEmailAndPassword(fb.auth, email, pw);
    msg.textContent = "";
  } catch (e) { console.error(e); msg.textContent = errText(e); }
}

async function createGroup() {
  const msg = $("pairMessage");
  if (!fb || !user) { msg.textContent = lang === "ar" ? "سجّل الدخول أولاً" : "Log in first"; return; }
  const { doc, setDoc, serverTimestamp } = fb.F;
  const { n, k } = readForm();
  const name = $("groupName").value.trim() || (lang === "ar" ? "مجموعتي" : "My group");
  const code = "SABILI-" + Math.random().toString(36).slice(2, 8).toUpperCase();
  const uname = user.displayName || (user.email || "").split("@")[0];
  try {
    await setDoc(doc(fb.db, "groups", code), { name, owner: user.uid, capacity: n, perDay: k, members: [user.uid],
      names: { [user.uid]: uname }, started: false, startDate: 0, done: {}, createdAt: serverTimestamp() });
    await setDoc(doc(fb.db, "users", user.uid), { groupId: code }, { merge: true });
    watchGroup(code);
    msg.textContent = (lang === "ar" ? "تم إنشاء المجموعة ✓ رمز الدعوة: " : "Group created ✓ Invite code: ") + code;
  } catch (e) { console.error(e); msg.textContent = errText(e); }
}

async function joinGroup() {
  const msg = $("pairMessage");
  const code = $("pairCodeInput").value.trim().toUpperCase();
  if (!fb || !user) { msg.textContent = lang === "ar" ? "سجّل الدخول أولاً" : "Log in first"; return; }
  if (!code) return;
  try {
    const { doc, getDoc, updateDoc, setDoc, arrayUnion } = fb.F;
    const ref = doc(fb.db, "groups", code);
    const snap = await getDoc(ref);
    if (!snap.exists()) { msg.textContent = lang === "ar" ? "الرمز غير موجود" : "Code not found"; return; }
    const d = snap.data();
    if (!d.members.includes(user.uid)) {
      if (d.started) { msg.textContent = lang === "ar" ? "بدأت الختمة، لا يمكن الانضمام" : "The khatma already started"; return; }
      if (d.members.length >= d.capacity) { msg.textContent = lang === "ar" ? `المجموعة مكتملة (${d.capacity} أشخاص)` : `Group is full (${d.capacity} people)`; return; }
      await updateDoc(ref, { members: arrayUnion(user.uid), [`names.${user.uid}`]: user.displayName || (user.email || "").split("@")[0] });
    }
    await setDoc(doc(fb.db, "users", user.uid), { groupId: code }, { merge: true });
    watchGroup(code);
    msg.textContent = lang === "ar" ? "تم الانضمام ✓" : "Joined ✓";
    setTimeout(() => $("pairDialog").close(), 800);
  } catch (e) { console.error(e); msg.textContent = errText(e); }
}

// ---------- wiring ----------
injectUi();
$("dailyTasks").addEventListener("click", (e) => {
  const b = e.target.closest(".hizb-chip");
  if (b && !b.disabled) toggleHizb(+b.dataset.h);
});
$("completeBtn").onclick = completeToday;
$("prevDayBtn").onclick = () => goDay(shownDay() - 1);
$("nextDayBtn").onclick = () => goDay(shownDay() + 1);
$("startBtn").onclick = startGroup;
$("groupCap").oninput = updateCalc;
$("groupPer").onchange = updateCalc;
$("signupBtn").onclick = () => authAction("signup");
$("loginBtn").onclick = () => authAction("login");
$("createGroupBtn").onclick = createGroup;
$("joinPairBtn").onclick = joinGroup;
$("authBtn").onclick = () => $("authDialog").showModal();
$("settingsBtn").onclick = () => $("guideDialog").showModal();
$("pairBtn").onclick = () => (user ? $("pairDialog").showModal() : $("authDialog").showModal());
$("profileBtn").onclick = async () => {
  if (user && confirm(lang === "ar" ? "تسجيل الخروج؟" : "Sign out?")) await fb.A.signOut(fb.auth);
  else if (!user) $("authDialog").showModal();
};
$("copyCode").onclick = () => navigator.clipboard && navigator.clipboard.writeText($("inviteCode").textContent);
$("langBtn").onclick = () => { lang = lang === "ar" ? "en" : "ar"; localStorage.setItem("sabili-lang", lang); applyLang(); };
$("themeBtn").onclick = () => {
  const dark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  localStorage.setItem("sabili-theme", dark ? "dark" : "light");
};
document.querySelectorAll(".mini-check").forEach((b) => b.addEventListener("click", () => {
  const on = b.dataset.on !== "1"; b.dataset.on = on ? "1" : "0"; b.textContent = on ? "✓" : "＋";
}));
$("year").textContent = new Date().getFullYear();
if (localStorage.getItem("sabili-theme") === "dark") document.documentElement.dataset.theme = "dark";
applyLang();
initFirebase().then(render);
