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

let user = null, groups = [], cur = null, viewP = null, mode = "login", unsub = null, ready = !fb, creating = false;
let pendingJoin = S.hash().get("join") || "";

const t = () => window.SABILI_I18N[S.lang()].groups;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const errText = (e) => t().errs[e.code] || e.message || String(e);
const uname = (u) => u.displayName || (u.email || "").split("@")[0];

// ---------- account (top bar) ----------
function renderAccount() {
  const el = $("account");
  if (!ready) { el.innerHTML = `<span class="skeleton"></span>`; return; }
  if (!user) { el.innerHTML = `<button class="btn btn-gold" data-act="openAuth">${S.T("login")}</button>`; return; }
  el.innerHTML = `<button class="avatar-btn" data-act="menu" aria-label="${t().account}">${esc((uname(user)[0] || "؟").toUpperCase())}</button>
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
  $("authSubmit").disabled = true; $("aMsg").textContent = "…";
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
  if (!ready) { root.innerHTML = ""; return; }
  if (!user) {
    root.innerHTML = `<div class="locked"><span class="lock">🔒</span><h3>${t().lockT}</h3><p class="muted">${t().lockP}</p><button class="btn btn-gold" data-act="openAuth">${S.T("login")}</button></div>`;
    return;
  }
  root.innerHTML = `<div class="g-grid"><aside class="panel" id="gSide"></aside><div id="gMain"></div></div>`;
  renderSide(); renderMain();
}

function renderSide() {
  const s = $("gSide"); if (!s) return;
  const p = S.plan();
  s.innerHTML = `<div class="form-stack"><h3>${t().createT}</h3><div class="plan-line" id="gPlan">${t().plan(p.n, p.k, p.p)}</div>
    <input id="gName" maxlength="40" required aria-label="${t().gname}" placeholder="${t().gname}" autocomplete="off"><button class="btn btn-em full" data-act="create" ${creating ? "disabled" : ""}>${creating ? t().creating : t().create}</button>
    <div class="divider">${t().or}</div><h3>${t().joinT}</h3>
    <input id="gCode" placeholder="SABILI-XXXXXX" value="${esc(pendingJoin)}"><button class="btn btn-ghost full" data-act="join">${t().join}</button></div>`;
}

function renderMain() {
  const box = $("gMain"); if (!box) return; const L = t();
  const g = groups.find((x) => x.code === cur);
  const chips = groups.length > 1 ? `<div class="opts" style="margin-bottom:12px">${groups.map((x) => `<button class="opt${x.code === cur ? " active" : ""}" data-act="pick" data-code="${x.code}"><b>${esc(x.name)}</b><small><bdi dir="ltr">${x.members.length} / ${x.capacity}</bdi></small></button>`).join("")}</div>` : "";
  if (!g) { box.innerHTML = `<div class="empty"><span>✦</span><p class="muted">${L.none}</p></div>`; return; }
  const n = g.capacity, k = g.perPeriod, dp = g.period === "day" ? 1 : 7, rate = Math.min(TOTAL, n * k), periods = Math.ceil(TOTAL / rate), started = !!g.started;
  const curP = started ? Math.min(periods, Math.floor((Date.now() - g.startDate) / (dp * 864e5)) + 1) : 0;
  const vp = Math.max(1, Math.min(periods, viewP ?? curP ?? 1));
  const done = g.done || {}, doneN = Object.keys(done).length, pct = Math.round((doneN / TOTAL) * 100), full = g.members.length >= n;
  const cards = g.members.map((uid, i) => {
    const s0 = (vp - 1) * rate + i * k + 1;
    const list = started ? Array.from({ length: k }, (_, j) => s0 + j).filter((h) => h <= TOTAL) : [];
    const mine = uid === user.uid, nm = (g.names && g.names[uid]) || "—";
    const hz = list.map((h) => `<span style="display:inline-flex;align-items:center;gap:4px;margin-inline-end:8px"><button class="hizb-chip${done["h" + h] ? " done" : ""}" data-act="tick" data-h="${h}" ${mine ? "" : "disabled"}>${h}</button><button class="btn btn-ghost sm" style="min-height:44px" data-act="read" data-h="${h}" aria-label="${L.read}: ${L.rng(h, h)}">${L.read}</button></span>`).join("");
    return `<div class="member-card${mine ? " mine" : ""}"><div class="member-top"><span class="av a${i % 4}">${esc((nm[0] || "؟").toUpperCase())}</span><div><b>${esc(nm)}${mine ? ` <small style="display:inline">(${L.you})</small>` : ""}${uid === g.owner ? " ★" : ""}</b><small>${list.length ? L.rng(list[0], list[list.length - 1]) : ""}</small></div></div>${hz ? `<div class="hizb-grid">${hz}</div>` : ""}</div>`;
  }).join("");
  box.innerHTML = `${chips}<div class="panel"><div class="g-head" style="margin-top:0"><div><h3>${esc(g.name)}</h3><p class="muted">${L.code}: <b><bdi dir="ltr">${g.code}</bdi></b></p></div><div><span class="tag">👥 <bdi dir="ltr">${g.members.length} / ${n}</bdi></span></div></div>
    <div class="progress-meta"><strong>${L.doneT(doneN)}</strong><span>${pct}%</span></div><div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
    <div class="cta" style="margin-top:14px"><button class="btn btn-ghost sm" data-act="copyInv">${L.copyInv}</button>${!started && full && g.owner === user.uid ? `<button class="btn btn-gold sm" data-act="start">${L.start}</button>` : ""}</div>
    ${started ? `<div class="nav-p"><button class="btn btn-ghost sm" data-act="prevP" ${vp <= 1 ? "disabled" : ""}>${L.prev}</button><b>${L.period(g.period)} ${vp} / ${periods}</b><button class="btn btn-ghost sm" data-act="nextP" ${vp >= periods ? "disabled" : ""}>${L.next}</button></div>` : `<p class="hint" style="margin-top:12px">${full ? L.ready : L.wait}</p>`}
    <div class="members">${cards}</div>${g.owner === user.uid ? `<div class="cta" style="margin-top:18px"><button class="btn btn-ghost sm" style="min-height:44px" data-act="delGroup">${L.del}</button></div>` : ""}</div>`;
}

function watchGroups() {
  if (unsub) unsub(); unsub = null; groups = []; cur = null;
  if (!fb || !user) return;
  const { collection, query, where, onSnapshot } = fb.F;
  unsub = onSnapshot(query(collection(fb.db, "groups"), where("members", "array-contains", user.uid)), (snap) => {
    groups = snap.docs.map((d) => ({ code: d.id, ...d.data() })).sort((a, b) => a.name.localeCompare(b.name));
    if (!groups.find((x) => x.code === cur)) { cur = groups[0] ? groups[0].code : null; viewP = null; }
    renderMain();
    document.dispatchEvent(new CustomEvent("sabili:groups-changed"));
  }, (e) => S.toast(errText(e), true));
}

// ---------- reader (loaded only when someone taps Read, so tracking never depends on it) ----------
// Same split as the member cards: the member whose hizb this is.
function ownerOf(g, h) {
  const rate = Math.min(TOTAL, g.capacity * g.perPeriod);
  return g.members[Math.floor(((h - 1) % rate) / g.perPeriod)];
}

async function openHizb(h) {
  const code = cur, uid = user.uid;
  const group = () => (user && user.uid === uid ? groups.find((x) => x.code === code) : null);
  const g = group(); if (!g) return;
  const owner = ownerOf(g, h);
  let reader;
  try { reader = await import("./quran/reader.js"); } catch (x) { console.error(x); S.toast(t().readErr, true); return; }
  const tracking = {
    mine: owner === uid,
    ownerName: (g.names && g.names[owner]) || "—",
    // null: the group is no longer available (logged out, for example)
    isDone: () => { const now = group(); return now ? !!(now.done && now.done["h" + h]) : null; },
    // Called only when the member taps the button in the reader.
    setDone: async (value) => {
      if (owner !== uid || !group()) throw new Error("not allowed");
      const { doc, updateDoc, deleteField } = fb.F;
      await updateDoc(doc(fb.db, "groups", code), { [`done.h${h}`]: value ? uid : deleteField() });
    },
    errorText: errText
  };
  const onClose = () => { const b = document.querySelector(`#gMain [data-act="read"][data-h="${h}"]`); if (b) b.focus({ preventScroll: true }); };
  try { await reader.openReader(h, { tracking, onClose }); } catch (x) { console.error(x); S.toast(t().readErr, true); }
}

// ---------- delete a group (owner only, after confirmation) ----------
function askDelete(code) {
  const L = t(), g = groups.find((x) => x.code === code);
  if (!g || g.owner !== user.uid) return;
  const d = document.createElement("dialog");
  d.className = "modal"; d.setAttribute("aria-labelledby", "delTitle");
  d.innerHTML = `<div class="modal-card"><h2 id="delTitle">${esc(L.delT(g.name))}</h2>
    <p class="muted"><bdi dir="ltr">${esc(code)}</bdi></p><p>${L.delP(g.members.length, Object.keys(g.done || {}).length)}</p>
    <button class="btn btn-gold full" id="delCancel" autofocus>${L.cancel}</button>
    <button class="btn full" id="delNow" style="background:#a32638;color:#fff">${L.delNow}</button><p class="hint" id="delMsg" role="status"></p></div>`;
  document.body.append(d);
  const now = d.querySelector("#delNow"), msg = d.querySelector("#delMsg");
  d.addEventListener("close", () => d.remove());
  d.querySelector("#delCancel").onclick = () => d.close();
  now.onclick = async () => {
    now.disabled = true; msg.textContent = L.deleting;
    try {
      await fb.F.deleteDoc(fb.F.doc(fb.db, "groups", code));
      d.close(); S.toast(L.deleted);
    } catch (x) { console.error(x); msg.textContent = errText(x); now.disabled = false; }
  };
  d.showModal();
}

// One group per tap: the button stays off until Firestore has answered.
async function createGroup(L) {
  if (creating) return;
  const input = $("gName"), name = input.value.trim();
  if (!name) { S.toast(L.needName, true); input.focus(); return; }
  const p = S.plan(), { doc, setDoc, serverTimestamp } = fb.F;
  const code = "SABILI-" + Math.random().toString(36).slice(2, 8).toUpperCase();
  const busy = (on) => { creating = on; const b = document.querySelector('[data-act="create"]'); if (b) { b.disabled = on; b.textContent = on ? t().creating : t().create; } };
  busy(true);
  try {
    await setDoc(doc(fb.db, "groups", code), { name, owner: user.uid, capacity: p.n, perPeriod: p.k, period: p.p,
      members: [user.uid], names: { [user.uid]: uname(user) }, started: false, startDate: 0, done: {}, createdAt: serverTimestamp() });
    cur = code; viewP = null; renderMain();
    const again = $("gName"); if (again) again.value = "";
    S.toast(L.created);
  } finally { busy(false); }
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
      await createGroup(L);
    } else if (a === "delGroup") {
      askDelete(cur);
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
    } else if (a === "read") {
      await openHizb(+b.dataset.h);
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
if (pendingJoin) { S.toast(t().invite); }
if (fb) {
  fb.A.onAuthStateChanged(fb.auth, (u) => { user = u; ready = true; renderAccount(); renderGroups(); watchGroups(); });
}
