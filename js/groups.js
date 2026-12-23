// SABILI - account in the top bar + groups with Firebase
const S = window.SABILI, $ = (id) => document.getElementById(id);
const V = "10.12.0";
const AUTH = `https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`, FS = `https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`;
const TOTAL = 60;
let fb = null;
try {
  const cfg = await import("./firebase-config.js");
  fb = { auth: cfg.auth, db: cfg.db, A: await import(AUTH), F: await import(FS) };
} catch (e) { console.warn("Firebase unavailable:", e); }

let user = null, groups = [], cur = null, viewP = null, mode = "login", unsub = null;
let pendingJoin = S.hash().get("join") || "";

const G = {
  ar: { notCfg: "Firebase ØºÙŠØ± Ù…ÙØ¹Ù‘Ù„: Ø±Ø§Ø¬Ø¹ js/firebase-config.js", loginT: "Ø£Ù‡Ù„Ø§Ù‹ Ø¨Ø¹ÙˆØ¯ØªÙƒ", signupT: "Ø£Ù†Ø´Ø¦ Ø­Ø³Ø§Ø¨Ùƒ", logout: "ØªØ³Ø¬ÙŠÙ„ Ø§Ù„Ø®Ø±ÙˆØ¬", myGroups: "Ù…Ø¬Ù…ÙˆØ¹Ø§ØªÙŠ",
    lockT: "Ø§Ù„Ù…Ø¬Ù…ÙˆØ¹Ø§Øª Ù„Ù„Ø£Ø¹Ø¶Ø§Ø¡", lockP: "Ø³Ø¬Ù‘Ù„ Ø¯Ø®ÙˆÙ„Ùƒ Ù„Ø¥Ù†Ø´Ø§Ø¡ Ù…Ø¬Ù…ÙˆØ¹Ø© Ø£Ùˆ Ø§Ù„Ø§Ù†Ø¶Ù…Ø§Ù… Ø¥Ù„Ù‰ Ù…Ø¬Ù…ÙˆØ¹Ø© Ø£ØµØ¯Ù‚Ø§Ø¦Ùƒ.", createT: "Ø¥Ù†Ø´Ø§Ø¡ Ù…Ø¬Ù…ÙˆØ¹Ø©", gname: "Ø§Ø³Ù… Ø§Ù„Ù…Ø¬Ù…ÙˆØ¹Ø©", create: "Ø¥Ù†Ø´Ø§Ø¡ Ø§Ù„Ù…Ø¬Ù…ÙˆØ¹Ø©",
    or: "Ø£Ùˆ", joinT: "Ø§Ù„Ø§Ù†Ø¶Ù…Ø§Ù… Ø¨Ø±Ù…Ø²", join: "Ø§Ù†Ø¶Ù…Ø§Ù…", none: "Ù„Ø§ ØªÙˆØ¬Ø¯ Ù…Ø¬Ù…ÙˆØ¹Ø© Ø¨Ø¹Ø¯. Ø£Ù†Ø´Ø¦ ÙˆØ§Ø­Ø¯Ø© Ø£Ùˆ Ø§Ù†Ø¶Ù… Ø¨Ø±Ù…Ø² Ø§Ù„Ø¯Ø¹ÙˆØ©.", wait: "ÙÙŠ Ø§Ù†ØªØ¸Ø§Ø± Ø§ÙƒØªÙ…Ø§Ù„ Ø§Ù„Ø£Ø¹Ø¶Ø§Ø¡", ready: "Ø§ÙƒØªÙ…Ù„ Ø§Ù„Ø¹Ø¯Ø¯ØŒ ÙŠÙ…ÙƒÙ†Ùƒ Ø¨Ø¯Ø¡ Ø§Ù„Ø®ØªÙ…Ø©",
    start: "Ø§Ø¨Ø¯Ø£ Ø§Ù„Ø®ØªÙ…Ø©", members: "Ø£Ø¹Ø¶Ø§Ø¡", code: "Ø§Ù„Ø±Ù…Ø²", copyInv: "Ù†Ø³Ø® Ø±Ø§Ø¨Ø· Ø§Ù„Ø¯Ø¹ÙˆØ©", done: "Ø£Ù†Ø¬Ø²ØªÙ…", hizb: "Ø§Ù„Ø£Ø­Ø²Ø§Ø¨", prev: "Ø§Ù„Ø³Ø§Ø¨Ù‚", next: "Ø§Ù„ØªØ§Ù„ÙŠ", you: "Ø£Ù†Øª",
    plan: (n, k, p) => `Ø§Ù„Ø®Ø·Ø©: ${n} Ø£Ø´Ø®Ø§Øµ Ã— ${k} Ø­Ø²Ø¨ ${p === "day" ? "ÙŠÙˆÙ…ÙŠØ§Ù‹" : "Ø£Ø³Ø¨ÙˆØ¹ÙŠØ§Ù‹"}`, period: (p) => (p === "day" ? "Ø§Ù„ÙŠÙˆÙ…" : "Ø§Ù„Ø£Ø³Ø¨ÙˆØ¹"), created: "ØªÙ… Ø¥Ù†Ø´Ø§Ø¡ Ø§Ù„Ù…Ø¬Ù…ÙˆØ¹Ø© âœ“", joined: "ØªÙ… Ø§Ù„Ø§Ù†Ø¶Ù…Ø§Ù… âœ“",
    errs: { "auth/email-already-in-use": "Ø§Ù„Ø¨Ø±ÙŠØ¯ Ù…Ø³ØªØ®Ø¯Ù… Ù…Ù† Ù‚Ø¨Ù„", "auth/invalid-credential": "Ø§Ù„Ø¨Ø±ÙŠØ¯ Ø£Ùˆ ÙƒÙ„Ù…Ø© Ø§Ù„Ù…Ø±ÙˆØ± ØºÙŠØ± ØµØ­ÙŠØ­Ø©", "auth/invalid-email": "Ø¨Ø±ÙŠØ¯ ØºÙŠØ± ØµØ§Ù„Ø­", "auth/weak-password": "ÙƒÙ„Ù…Ø© Ø§Ù„Ù…Ø±ÙˆØ± Ø¶Ø¹ÙŠÙØ©", "auth/operation-not-allowed": "ÙØ¹Ù‘Ù„ Email/Password ÙÙŠ Firebase", "permission-denied": "Ù‚ÙˆØ§Ø¹Ø¯ Firestore ØªØ±ÙØ¶ Ø§Ù„Ø¹Ù…Ù„ÙŠØ©ØŒ Ø§Ù†Ø´Ø± Ø§Ù„Ù‚ÙˆØ§Ø¹Ø¯ Ø§Ù„Ø¬Ø¯ÙŠØ¯Ø©", "auth/network-request-failed": "ØªØ­Ù‚Ù‚ Ù…Ù† Ø§Ù„Ø§ØªØµØ§Ù„ Ø¨Ø§Ù„Ø¥Ù†ØªØ±Ù†Øª" },
    nf: "Ø§Ù„Ø±Ù…Ø² ØºÙŠØ± Ù…ÙˆØ¬ÙˆØ¯", st: "Ø¨Ø¯Ø£Øª Ø§Ù„Ø®ØªÙ…Ø©ØŒ Ù„Ø§ ÙŠÙ…ÙƒÙ† Ø§Ù„Ø§Ù†Ø¶Ù…Ø§Ù…", fu: "Ø§Ù„Ù…Ø¬Ù…ÙˆØ¹Ø© Ù…ÙƒØªÙ…Ù„Ø©" },
  en: { notCfg: "Firebase is not configured: check js/firebase-config.js", loginT: "Welcome back", signupT: "Create your account", logout: "Log out", myGroups: "My groups",
    lockT: "Groups are for members", lockP: "Log in to create a group or join your friends' group.", createT: "Create a group", gname: "Group name", create: "Create group",
    or: "or", joinT: "Join with a code", join: "Join", none: "No group yet. Create one or join with an invite code.", wait: "Waiting for all members", ready: "Group is full, you can start the khatma",
    start: "Start the khatma", members: "members", code: "Code", copyInv: "Copy invite link", done: "Done", hizb: "Hizb", prev: "Previous", next: "Next", you: "You",
    plan: (n, k, p) => `Plan: ${n} people Ã— ${k} hizb ${p === "day" ? "per day" : "per week"}`, period: (p) => (p === "day" ? "Day" : "Week"), created: "Group created âœ“", joined: "Joined âœ“",
    errs: { "auth/email-already-in-use": "Email already in use", "auth/invalid-credential": "Wrong email or password", "auth/invalid-email": "Invalid email", "auth/weak-password": "Weak password", "auth/operation-not-allowed": "Enable Email/Password in Firebase", "permission-denied": "Firestore rules denied this - publish the new rules", "auth/network-request-failed": "Check your internet connection" },
    nf: "Code not found", st: "The khatma already started", fu: "Group is full" }
};
const t = () => G[S.lang()];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const errText = (e) => t().errs[e.code] || e.message || String(e);
const uname = (u) => u.displayName || (u.email || "").split("@")[0];

// ---------- account (top bar) ----------
function renderAccount() {
  const el = $("account");
  if (!user) { el.innerHTML = `<button class="btn btn-gold" data-act="openAuth">${S.T("login")}</button>`; return; }
  el.innerHTML = `<button class="avatar-btn" data-act="menu" aria-label="Account">${esc((uname(user)[0] || "ØŸ").toUpperCase())}</button>
    <div class="menu" id="menu" hidden><div class="menu-head"><b>${esc(uname(user))}</b><small>${esc(user.email || "")}</small></div>
    <a href="#groups" data-act="closeMenu">${t().myGroups}</a><button data-act="logout">${t().logout}</button></div>`;
}

function openAuth(m) {
  mode = m || mode; const d = $("authDialog");
  $("authTitle").textContent = mode === "login" ? t().loginT : t().signupT;
  $("authSubmit").textContent = S.T(mode === "login" ? "login" : "signup");
  $("aName").hidden = mode === "login"; $("aPw").autocomplete = mode === "login" ? "current-password" : "new-password";
  document.querySelectorAll("#authTabs button").forEach((b) => b.classList.toggle("active", b.dataset.tab === mode));
  $("aMsg").textContent = ""; if (!d.open) d.showModal();
}

$("authForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!fb) { $("aMsg").textContent = t().notCfg; return; }
  const email = $("aEmail").value.trim(), pw = $("aPw").value, name = $("aName").value.trim();
  $("authSubmit").disabled = true; $("aMsg").textContent = "â€¦";
  try {
    if (mode === "signup") {
      const c = await fb.A.createUserWithEmailAndPassword(fb.auth, email, pw);
      await fb.A.updateProfile(c.user, { displayName: name || email.split("@")[0] }); user = fb.auth.currentUser;
    } else await fb.A.signInWithEmailAndPassword(fb.auth, email, pw);
    $("authDialog").close(); $("authForm").reset(); renderAccount(); renderGroups();
  } catch (x) { console.error(x); $("aMsg").textContent = errText(x); }
  $("authSubmit").disabled = false;
});
$("authClose").onclick = () => $("authDialog").close();
$("authTabs").onclick = (e) => { const b = e.target.closest("button"); if (b) openAuth(b.dataset.tab); };
$("pwEye").onclick = () => { $("aPw").type = $("aPw").type === "password" ? "text" : "password"; };

// ---------- groups ----------
function renderGroups() {
  const root = $("gRoot");
  if (!user) {
    root.innerHTML = `<div class="locked"><span class="lock">ðŸ”’</span><h3>${t().lockT}</h3><p class="muted">${t().lockP}</p><button class="btn btn-gold" data-act="openAuth">${S.T("login")}</button></div>`;
    return;
  }
  root.innerHTML = `<div class="g-grid"><aside class="panel" id="gSide"></aside><div id="gMain"></div></div>`;
  renderSide(); renderMain();
}

function renderSide() {
  const s = $("gSide"); if (!s) return;
  const p = S.plan();
  s.innerHTML = `<div class="form-stack"><h3>${t().createT}</h3><div class="plan-line" id="gPlan">${t().plan(p.n, p.k, p.p)}</div>
    <input id="gName" maxlength="40" placeholder="${t().gname}"><button class="btn btn-em full" data-act="create">${t().create}</button>
    <div class="divider">${t().or}</div><h3>${t().joinT}</h3>
    <input id="gCode" placeholder="SABILI-XXXXXX" value="${esc(pendingJoin)}"><button class="btn btn-ghost full" data-act="join">${t().join}</button></div>`;
}

function renderMain() {
  const box = $("gMain"); if (!box) return; const L = t();
  const g = groups.find((x) => x.code === cur);
  const chips = groups.length > 1 ? `<div class="opts" style="margin-bottom:12px">${groups.map((x) => `<button class="opt${x.code === cur ? " active" : ""}" data-act="pick" data-code="${x.code}"><b>${esc(x.name)}</b><small>${x.members.length}/${x.capacity}</small></button>`).join("")}</div>` : "";
  if (!g) { box.innerHTML = `<div class="empty"><span>âœ¦</span><p class="muted">${L.none}</p></div>`; return; }
  const n = g.capacity, k = g.perPeriod, dp = g.period === "day" ? 1 : 7, rate = Math.min(TOTAL, n * k), periods = Math.ceil(TOTAL / rate), started = !!g.started;
  const curP = started ? Math.min(periods, Math.floor((Date.now() - g.startDate) / (dp * 864e5)) + 1) : 0;
  const vp = Math.max(1, Math.min(periods, viewP ?? curP ?? 1));
  const done = g.done || {}, doneN = Object.keys(done).length, pct = Math.round((doneN / TOTAL) * 100), full = g.members.length >= n;
  const cards = g.members.map((uid, i) => {
    const s0 = (vp - 1) * rate + i * k + 1;
    const list = started ? Array.from({ length: k }, (_, j) => s0 + j).filter((h) => h <= TOTAL) : [];
    const mine = uid === user.uid, nm = (g.names && g.names[uid]) || "â€”";
    const hz = list.map((h) => `<button class="hizb-chip${done["h" + h] ? " done" : ""}" data-act="tick" data-h="${h}" ${mine ? "" : "disabled"}>${h}</button>`).join("");
    return `<div class="member-card${mine ? " mine" : ""}"><div class="member-top"><span class="av a${i % 4}">${esc((nm[0] || "ØŸ").toUpperCase())}</span><div><b>${esc(nm)}${mine ? ` <small style="display:inline">(${L.you})</small>` : ""}${uid === g.owner ? " â˜…" : ""}</b><small>${list.length ? `${L.hizb} ${list[0]}${list.length > 1 ? "â€“" + list[list.length - 1] : ""}` : ""}</small></div></div>${hz ? `<div class="hizb-grid">${hz}</div>` : ""}</div>`;
  }).join("");
  box.innerHTML = `${chips}<div class="panel"><div class="g-head" style="margin-top:0"><div><h3>${esc(g.name)}</h3><p class="muted">${L.code}: <b>${g.code}</b></p></div><div><span class="tag">${g.members.length}/${n} ${L.members}</span></div></div>
    <div class="progress-meta"><strong>${L.done}: ${doneN} / ${TOTAL}</strong><span>${pct}%</span></div><div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
    <div class="cta" style="margin-top:14px"><button class="btn btn-ghost sm" data-act="copyInv">${L.copyInv}</button>${!started && full && g.owner === user.uid ? `<button class="btn btn-gold sm" data-act="start">${L.start}</button>` : ""}</div>
    ${started ? `<div class="nav-p"><button class="btn btn-ghost sm" data-act="prevP" ${vp <= 1 ? "disabled" : ""}>${L.prev}</button><b>${L.period(g.period)} ${vp} / ${periods}</b><button class="btn btn-ghost sm" data-act="nextP" ${vp >= periods ? "disabled" : ""}>${L.next}</button></div>` : `<p class="hint" style="margin-top:12px">${full ? L.ready : L.wait}</p>`}
    <div class="members">${cards}</div></div>`;
}

function watchGroups() {
  if (unsub) unsub(); unsub = null; groups = []; cur = null;
  if (!fb || !user) return;
  const { collection, query, where, onSnapshot } = fb.F;
  unsub = onSnapshot(query(collection(fb.db, "groups"), where("members", "array-contains", user.uid)), (snap) => {
    groups = snap.docs.map((d) => ({ code: d.id, ...d.data() })).sort((a, b) => a.name.localeCompare(b.name));
    if (!groups.find((x) => x.code === cur)) { cur = groups[0] ? groups[0].code : null; viewP = null; }
    renderMain();
  }, (e) => S.toast(errText(e), true));
}

// ---------- actions ----------
document.addEventListener("click", async (e) => {
  const menu = $("menu"); if (menu && !e.target.closest(".account")) menu.hidden = true;
  const b = e.target.closest("[data-act]"); if (!b || b.disabled) return;
  const a = b.dataset.act, L = t();
  try {
    if (a === "openAuth") openAuth("login");
    else if (a === "menu") { $("menu").hidden = !$("menu").hidden; }
    else if (a === "closeMenu") { $("menu").hidden = true; }
    else if (a === "logout") { await fb.A.signOut(fb.auth); }
    else if (a === "pick") { cur = b.dataset.code; viewP = null; renderMain(); }
    else if (a === "prevP") { viewP = (viewP ?? 1) - 1; renderMain(); }
    else if (a === "nextP") { viewP = (viewP ?? 1) + 1; renderMain(); }
    else if (a === "copyInv") { await navigator.clipboard.writeText(`${location.origin}${location.pathname}#join=${cur}`); S.toast(S.T("copied")); }
    else if (a === "create") {
      const p = S.plan(), { doc, setDoc, serverTimestamp } = fb.F;
      const code = "SABILI-" + Math.random().toString(36).slice(2, 8).toUpperCase();
      await setDoc(doc(fb.db, "groups", code), { name: $("gName").value.trim() || (S.lang() === "ar" ? "Ù…Ø¬Ù…ÙˆØ¹ØªÙŠ" : "My group"), owner: user.uid, capacity: p.n, perPeriod: p.k, period: p.p,
        members: [user.uid], names: { [user.uid]: uname(user) }, started: false, startDate: 0, done: {}, createdAt: serverTimestamp() });
      cur = code; viewP = null; $("gName").value = ""; S.toast(L.created);
    } else if (a === "join") {
      const code = $("gCode").value.trim().toUpperCase(); if (!code) return;
      const { doc, getDoc, updateDoc, arrayUnion } = fb.F, ref = doc(fb.db, "groups", code), snap = await getDoc(ref);
      if (!snap.exists()) return S.toast(L.nf, true);
      const d = snap.data();
      if (!d.members.includes(user.uid)) {
        if (d.started) return S.toast(L.st, true);
        if (d.members.length >= d.capacity) return S.toast(L.fu, true);
        await updateDoc(ref, { members: arrayUnion(user.uid), [`names.${user.uid}`]: uname(user) });
      }
      cur = code; viewP = null; pendingJoin = ""; $("gCode").value = ""; S.toast(L.joined);
    } else if (a === "start") {
      await fb.F.updateDoc(fb.F.doc(fb.db, "groups", cur), { started: true, startDate: Date.now() });
    } else if (a === "tick") {
      const h = +b.dataset.h, { doc, updateDoc, deleteField } = fb.F, g = groups.find((x) => x.code === cur);
      await updateDoc(doc(fb.db, "groups", cur), { [`done.h${h}`]: g.done && g.done["h" + h] ? deleteField() : user.uid });
    }
  } catch (x) { console.error(x); S.toast(errText(x), true); }
});

document.addEventListener("sabili:make-group", () => { if (!user) openAuth("signup"); else { const i = $("gName"); if (i) setTimeout(() => i.focus(), 500); } });
setInterval(() => { const el = $("gPlan"); if (el) { const p = S.plan(); el.textContent = t().plan(p.n, p.k, p.p); } }, 700);
S.onLang(() => { renderAccount(); renderGroups(); });

renderAccount(); renderGroups();
if (pendingJoin) { S.toast(S.lang() === "ar" ? "Ø±Ø§Ø¨Ø· Ø¯Ø¹ÙˆØ©: Ø³Ø¬Ù‘Ù„ Ø¯Ø®ÙˆÙ„Ùƒ Ø«Ù… Ø§Ø¶ØºØ· Ø§Ù†Ø¶Ù…Ø§Ù…" : "Invite link: log in, then press Join"); }
if (fb) {
  fb.A.onAuthStateChanged(fb.auth, (u) => { user = u; renderAccount(); renderGroups(); watchGroups(); });
}