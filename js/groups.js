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
// What the creator picks in the form: the first hizb of the khatma, and how hizbs are shared:
// "owner" (the creator gives them out), "auto" or "free" (each member chooses).
let formFirst = 1, formSplit = "owner";
let sel = null;   // hizb selected in the grid
let share = null; // creator's unsaved sharing: { code, to: member being served, map: { hizb: member or null } }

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

// ---------- order and sharing of the hizbs ----------
// Groups made before this option have neither "first" nor "split": they start at hizb 1 and are shared automatically.
const firstOf = (g) => (Number.isInteger(g.first) && g.first >= 1 && g.first <= TOTAL ? g.first : 1);
const isFree = (g) => g.split === "free";
const byOwner = (g) => g.split === "owner";
const isPicked = (g) => isFree(g) || byOwner(g) || !!g.old; // each hizb has its own member, no days

// Groups saved by the first versions of SABILI. They are only read differently here; Firestore keeps them as they are.
//  - "perDay" instead of "perPeriod" and "period": same split as today, one period per day.
//  - "assign" { member: [hizbs] } and no "capacity": each member keeps the hizbs given at that time.
function readGroup(code, data) {
  const g = { ...data, code };
  if (Number.isInteger(g.capacity) && !Number.isInteger(g.perPeriod) && Number.isInteger(g.perDay)) { g.perPeriod = g.perDay; g.period = "day"; }
  if (!Number.isInteger(g.capacity) || !Number.isInteger(g.perPeriod)) {
    g.old = {};
    for (const [uid, list] of Object.entries(g.assign || {})) if (Array.isArray(list)) list.forEach((h) => { g.old[h] = uid; });
    g.capacity = g.members.length;
  }
  return g;
}
const hizbAt = (g, place) => ((firstOf(g) + place - 2) % TOTAL) + 1; // place 1 to 60 in the khatma -> hizb
const placeOf = (g, h) => ((h - firstOf(g) + TOTAL) % TOTAL) + 1;    // hizb -> place in the khatma
// In "done", h5 means hizb 5 is read; r5 (free choice, or shared by the creator) means it is reserved for a member. The value is the member.
const readCount = (g) => Object.keys(g.done || {}).filter((x) => x[0] === "h").length;
const takerOf = (g, h) => { const d = g.done || {}; return d["h" + h] || d["r" + h] || (g.old && g.old[h]) || null; };
// The member whose hizb this is; null when nobody has taken it yet. Used by the cards and by the reader.
function ownerOf(g, h) {
  if (isPicked(g)) return takerOf(g, h);
  const rate = Math.min(TOTAL, g.capacity * g.perPeriod);
  return g.members[Math.floor(((placeOf(g, h) - 1) % rate) / g.perPeriod)];
}
// "Hizbs 59 to 60 · Hizbs 1 to 2" when the list passes the end of the Quran.
function rangeText(L, list) {
  const parts = [];
  for (const h of list) { const p = parts[parts.length - 1]; if (p && h === p[1] + 1) p[1] = h; else parts.push([h, h]); }
  return parts.map(([a, b]) => L.rng(a, b)).join(" · ");
}
const nameOf = (g, uid) => (g.names && g.names[uid]) || "—";

// ---------- groups ----------
function renderGroups() {
  const root = $("gRoot");
  if (!ready) { root.innerHTML = ""; return; }
  if (!user) {
    root.innerHTML = `<div class="locked"><span class="lock"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span><h3>${t().lockT}</h3><p class="muted">${t().lockP}</p><button class="btn btn-gold" data-act="openAuth">${S.T("login")}</button></div>`;
    return;
  }
  root.innerHTML = `<div class="g-grid"><aside class="panel" id="gSide"></aside><div id="gMain"></div></div>`;
  renderSide(); renderMain();
}

function renderSide() {
  const s = $("gSide"); if (!s) return;
  const p = S.plan();
  s.innerHTML = `<div class="form-stack"><h3>${t().createT}</h3><div class="plan-line" id="gPlan">${t().plan(p.n, p.k, p.p)}</div>
    <input id="gName" maxlength="40" required aria-label="${t().gname}" placeholder="${t().gname}" autocomplete="off">
    <label class="g-field"><span>${t().firstL}</span><select id="gFirst">${Array.from({ length: TOTAL }, (_, i) => `<option value="${i + 1}"${formFirst === i + 1 ? " selected" : ""}>${t().rng(i + 1, i + 1)}</option>`).join("")}</select></label>
    <label class="g-field"><span>${t().splitL}</span><select id="gSplit">${[["owner", t().splitOwner], ["auto", t().splitAuto], ["free", t().splitFree]].map(([v, x]) => `<option value="${v}"${formSplit === v ? " selected" : ""}>${x}</option>`).join("")}</select></label>
    <button class="btn btn-em full" data-act="create" ${creating ? "disabled" : ""}>${creating ? t().creating : t().create}</button>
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
  const free = isPicked(g), done = g.done || {}, doneN = readCount(g), pct = Math.round((doneN / TOTAL) * 100), full = g.members.length >= n;
  const cards = g.members.map((uid, i) => {
    const s0 = (vp - 1) * rate + i * k + 1;
    const places = free ? Array.from({ length: TOTAL }, (_, j) => j + 1) : Array.from({ length: k }, (_, j) => s0 + j).filter((x) => x <= TOTAL);
    const list = started ? places.map((x) => hizbAt(g, x)).filter((h) => !free || takerOf(g, h) === uid) : [];
    const mine = uid === user.uid, nm = nameOf(g, uid);
    const hz = list.map((h) => `<span style="display:inline-flex;align-items:center;gap:4px;margin-inline-end:8px"><button class="hizb-chip${done["h" + h] ? " done" : ""}" data-act="tick" data-h="${h}" ${mine ? "" : "disabled"}>${h}</button><button class="btn btn-ghost sm" style="min-height:44px" data-act="read" data-h="${h}" aria-label="${L.read}: ${L.rng(h, h)}">${L.read}</button></span>`).join("");
    return `<div class="member-card${mine ? " mine" : ""}"><div class="member-top"><span class="av a${i % 4}">${esc((nm[0] || "؟").toUpperCase())}</span><div><b>${esc(nm)}${mine ? ` <small style="display:inline">(${L.you})</small>` : ""}${uid === g.owner ? " ★" : ""}</b><small>${free && started ? (isFree(g) ? L.took : L.given)(list.length) : rangeText(L, list)}</small></div></div>${hz ? `<div class="hizb-grid">${hz}</div>` : ""}</div>`;
  }).join("");
  box.innerHTML = `${chips}<div class="panel"><div class="g-head" style="margin-top:0"><div><h3>${esc(g.name)}</h3><p class="muted">${L.code}: <b><bdi dir="ltr">${g.code}</bdi></b></p>${free || firstOf(g) > 1 ? `<p class="muted">${[firstOf(g) > 1 ? `${L.firstL}${L.colon} ${firstOf(g)}` : "", byOwner(g) ? L.splitOwner : isFree(g) ? L.splitFree : ""].filter(Boolean).join(" · ")}</p>` : ""}</div><div><span class="tag"><bdi dir="ltr">${g.members.length} / ${n}</bdi></span></div></div>
    <div class="progress-meta"><strong>${L.doneT(doneN)}</strong><span>${pct}%</span></div><div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
    <div class="cta" style="margin-top:14px"><button class="btn btn-ghost sm" data-act="copyInv">${L.copyInv}</button>${!started && full && !g.old && g.owner === user.uid ? `<button class="btn btn-gold sm" data-act="start">${L.start}</button>` : ""}</div>
    ${started && free ? "" : started ? `<div class="nav-p"><button class="btn btn-ghost sm" data-act="prevP" ${vp <= 1 ? "disabled" : ""}>${L.prev}</button><b>${L.period(g.period)} ${vp} / ${periods}</b><button class="btn btn-ghost sm" data-act="nextP" ${vp >= periods ? "disabled" : ""}>${L.next}</button></div>` : `<p class="hint" style="margin-top:12px">${g.old ? L.oldGroup : full ? L.ready : L.wait}${byOwner(g) ? `<br>${L.later}` : ""}</p>`}
    <div class="members">${cards}</div>${started && free && !g.old ? (byOwner(g) && g.owner === user.uid ? shareGrid(g) : pickGrid(g)) : ""}${g.owner === user.uid ? `<div class="cta" style="margin-top:18px"><button class="btn btn-ghost sm" style="min-height:44px" data-act="delGroup">${L.del}</button></div>` : ""}</div>`;
}

// ---------- the creator gives out the hizbs ----------
const draftOf = (g) => (share && share.code === g.code ? share : (share = { code: g.code, to: g.members[0], map: {} }));
const isRead = (g, h) => !!(g.done && g.done["h" + h]);
const sharedTo = (g, h) => { const m = draftOf(g).map; return h in m && !isRead(g, h) ? m[h] : takerOf(g, h); };
// Only real changes, and never a hizb that has been read in the meantime.
const changesOf = (g) => Object.entries(draftOf(g).map).filter(([h, who]) => !isRead(g, h) && who !== takerOf(g, h));

function shareGrid(g) {
  const L = t(), d = draftOf(g), order = Array.from({ length: TOTAL }, (_, i) => hizbAt(g, i + 1));
  const count = (uid) => order.filter((h) => sharedTo(g, h) === uid).length, left = count(null), changed = changesOf(g).length;
  const people = g.members.map((uid) => `<button class="opt${uid === d.to ? " active" : ""}" data-act="shareTo" data-i="${g.members.indexOf(uid)}" aria-pressed="${uid === d.to}"><b>${esc(nameOf(g, uid))}</b><small>${L.given(count(uid))}</small></button>`).join("");
  const cells = order.map((h) => {
    const who = sharedTo(g, h), read = isRead(g, h);
    return `<button class="pick${who === null ? "" : who === d.to ? " is-mine" : " is-taken"}${read ? " is-read" : ""}" data-act="shareSet" data-h="${h}" aria-pressed="${who !== null && who === d.to}" aria-label="${esc(`${L.rng(h, h)}, ${who === null ? L.unset : L.to(nameOf(g, who))}${read ? " ✓" : ""}`)}" ${read ? "disabled" : ""}><b>${h}</b><small>${read ? "✓ " : ""}${who === null ? "" : esc(nameOf(g, who))}</small></button>`;
  }).join("");
  return `<div class="pick-box is-share"><h3>${L.shareT}</h3><p class="muted">${L.ownP}</p><div class="opts" role="group" aria-label="${L.members}">${people}</div><div class="pick-grid">${cells}</div>
    <div class="pick-bar"><p><b>${L.left(left)}</b></p><div class="cta"><button class="btn btn-gold sm" data-act="shareSave" ${changed ? "" : "disabled"}>${L.save}</button>${left ? `<button class="btn btn-ghost sm" data-act="shareRest">${L.rest}</button>` : ""}${changed ? `<button class="btn btn-ghost sm" data-act="shareUndo">${L.undoAll}</button>` : ""}</div></div></div>`;
}

// Gives the hizbs that nobody has to the members who have fewest, in the order of the khatma.
function shareRest(g) {
  const d = draftOf(g), n = g.members.length, all = Array.from({ length: TOTAL }, (_, i) => hizbAt(g, i + 1));
  const has = new Map(g.members.map((uid) => [uid, all.filter((h) => sharedTo(g, h) === uid).length]));
  let free = all.filter((h) => sharedTo(g, h) === null);
  const want = new Map(has);
  free.forEach(() => { const uid = g.members.reduce((a, b) => (want.get(b) < want.get(a) ? b : a)); want.set(uid, want.get(uid) + 1); });
  for (const uid of g.members) { const more = want.get(uid) - has.get(uid); free.slice(0, more).forEach((h) => { d.map[h] = uid; }); free = free.slice(more); }
}

// ---------- "free choice": the 60 hizbs, and what can be done with the selected one ----------
// Also shown to the members when the creator shares the hizbs, without the buttons to take or give back.
function pickGrid(g) {
  const own = byOwner(g), L = own ? { ...t(), free: t().unset, by: t().to, pickT: t().shareT, pickP: t().shareP } : t(), R = window.SABILI_I18N[S.lang()].reader, me = user.uid;
  const cells = Array.from({ length: TOTAL }, (_, i) => {
    const h = hizbAt(g, i + 1), who = takerOf(g, h), read = !!(g.done && g.done["h" + h]);
    const state = who === null ? L.free : who === me ? L.mineT : L.by(nameOf(g, who));
    return `<button class="pick${who === null ? "" : who === me ? " is-mine" : " is-taken"}${read ? " is-read" : ""}" data-act="sel" data-h="${h}" aria-pressed="${sel === h}" aria-label="${esc(`${L.rng(h, h)}, ${state}${read ? " ✓" : ""}`)}"><b>${h}</b><small>${read ? "✓ " : ""}${who === null ? "" : esc(who === me ? L.you : nameOf(g, who))}</small></button>`;
  }).join("");
  let bar = "";
  if (sel) {
    const who = takerOf(g, sel), read = !!(g.done && g.done["h" + sel]), btn = (act, text, cls) => `<button class="btn ${cls} sm" data-act="${act}" data-h="${sel}">${text}</button>`;
    bar = `<div class="pick-bar" role="group" aria-label="${L.rng(sel, sel)}"><p><b>${L.rng(sel, sel)}</b> <span>${who === null ? L.free : who === me ? L.mineT : esc(L.by(nameOf(g, who)))}</span></p><div class="cta">
      ${who === null && !own ? btn("take", L.take, "btn-gold") : ""}${who === me ? btn("tick", read ? R.undoMark : R.mark, read ? "btn-ghost" : "btn-gold") : ""}${btn("read", L.read, "btn-ghost")}${who === me && !read && !own ? btn("give", L.give, "btn-ghost") : ""}</div></div>`;
  }
  return `<div class="pick-box"><h3>${L.pickT}</h3><p class="muted">${L.pickP}</p><div class="pick-grid">${cells}</div>${bar}</div>`;
}

// Two members tapping the same hizb: the first one gets it, the other is told.
async function takeHizb(code, h) {
  const { doc, runTransaction } = fb.F, ref = doc(fb.db, "groups", code), uid = user.uid;
  const got = await runTransaction(fb.db, async (tx) => {
    const snap = await tx.get(ref), who = snap.exists() ? takerOf(snap.data(), h) : "";
    if (who !== null) return who === uid;
    tx.update(ref, { [`done.r${h}`]: uid });
    return true;
  });
  if (!got) S.toast(t().tooLate, true);
}

function watchGroups() {
  if (unsub) unsub(); unsub = null; groups = []; cur = null;
  if (!fb || !user) return;
  const { collection, query, where, onSnapshot } = fb.F;
  unsub = onSnapshot(query(collection(fb.db, "groups"), where("members", "array-contains", user.uid)), (snap) => {
    groups = snap.docs.map((d) => readGroup(d.id, d.data())).sort((a, b) => a.name.localeCompare(b.name));
    if (!groups.find((x) => x.code === cur)) { cur = groups[0] ? groups[0].code : null; viewP = null; sel = null; share = null; }
    renderMain();
    document.dispatchEvent(new CustomEvent("sabili:groups-changed"));
  }, (e) => S.toast(errText(e), true));
}

// ---------- reader (loaded only when someone taps Read, so tracking never depends on it) ----------
// Outside automatic sharing, the hizb stays yours when you undo the mark.
const markChange = (g, h, value) => ({ [`done.h${h}`]: value, ...(isFree(g) || byOwner(g) ? { [`done.r${h}`]: user.uid } : {}) });

async function openHizb(h) {
  const code = cur, uid = user.uid;
  const group = () => (user && user.uid === uid ? groups.find((x) => x.code === code) : null);
  const g = group(); if (!g) return;
  const owner = ownerOf(g, h);
  let reader;
  try { reader = await import("./quran/reader.js"); } catch (x) { console.error(x); S.toast(t().readErr, true); return; }
  const tracking = {
    mine: owner === uid,
    free: owner === null, byCreator: byOwner(g), // free: nobody has it yet
    ownerName: nameOf(g, owner),
    // null: the group is no longer available (logged out, for example)
    isDone: () => { const now = group(); return now ? !!(now.done && now.done["h" + h]) : null; },
    // Called only when the member taps the button in the reader.
    setDone: async (value) => {
      const now = group();
      if (!now || ownerOf(now, h) !== uid) throw new Error("not allowed");
      const { doc, updateDoc, deleteField } = fb.F;
      await updateDoc(doc(fb.db, "groups", code), markChange(now, h, value ? uid : deleteField()));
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
    <p class="muted"><bdi dir="ltr">${esc(code)}</bdi></p><p>${L.delP(g.members.length, readCount(g))}</p>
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
      members: [user.uid], names: { [user.uid]: uname(user) }, started: false, startDate: 0, done: {}, createdAt: serverTimestamp(),
      ...(formFirst > 1 ? { first: formFirst } : {}), ...(formSplit === "auto" ? {} : { split: formSplit }) });
    cur = code; viewP = null; sel = null; renderMain();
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
    else if (a === "pick") { cur = b.dataset.code; viewP = null; sel = null; renderMain(); }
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
      cur = code; viewP = null; sel = null; pendingJoin = ""; $("gCode").value = ""; S.toast(L.joined);
    } else if (a === "start") {
      await fb.F.updateDoc(fb.F.doc(fb.db, "groups", cur), { started: true, startDate: Date.now() });
    } else if (a === "sel") {
      const h = +b.dataset.h; sel = sel === h ? null : h; renderMain();
      const again = document.querySelector(`.pick[data-h="${h}"]`); if (again) again.focus({ preventScroll: true });
    } else if (a.startsWith("share")) {
      const g = groups.find((x) => x.code === cur); if (!g || g.owner !== user.uid) return;
      const d = draftOf(g);
      if (a === "shareTo") d.to = g.members[+b.dataset.i];
      else if (a === "shareSet") { const h = +b.dataset.h; d.map[h] = sharedTo(g, h) === d.to ? null : d.to; }
      else if (a === "shareRest") shareRest(g);
      else if (a === "shareUndo") d.map = {};
      else if (a === "shareSave") {
        const { doc, updateDoc, deleteField } = fb.F;
        b.disabled = true;
        try { await updateDoc(doc(fb.db, "groups", g.code), Object.fromEntries(changesOf(g).map(([h, who]) => [`done.r${h}`, who === null ? deleteField() : who]))); }
        catch (x) { b.disabled = false; throw x; }
        if (share === d) d.map = {};
        S.toast(L.saved);
      }
      renderMain();
      const again = document.querySelector(a === "shareTo" ? `[data-act="shareTo"][data-i="${b.dataset.i}"]` : a === "shareSet" ? `.pick[data-h="${b.dataset.h}"]` : ".is-share .opt.active");
      if (again) again.focus({ preventScroll: true });
    } else if (a === "take") {
      b.disabled = true;
      try { await takeHizb(cur, +b.dataset.h); } finally { b.disabled = false; }
    } else if (a === "give") {
      const h = +b.dataset.h, { doc, updateDoc, deleteField } = fb.F;
      await updateDoc(doc(fb.db, "groups", cur), { [`done.r${h}`]: deleteField() });
    } else if (a === "read") {
      await openHizb(+b.dataset.h);
    } else if (a === "tick") {
      const h = +b.dataset.h, { doc, updateDoc, deleteField } = fb.F, g = groups.find((x) => x.code === cur);
      await updateDoc(doc(fb.db, "groups", cur), markChange(g, h, g.done && g.done["h" + h] ? deleteField() : user.uid));
    }
  } catch (x) { console.error(x); S.toast(errText(x), true); }
});

document.addEventListener("change", (e) => {
  if (e.target.id === "gFirst") formFirst = +e.target.value;
  if (e.target.id === "gSplit") formSplit = e.target.value;
});
document.addEventListener("sabili:make-group", () => { if (!user) openAuth("signup"); else { const i = $("gName"); if (i) setTimeout(() => i.focus(), 500); } });
setInterval(() => { const el = $("gPlan"); if (el) { const p = S.plan(); el.textContent = t().plan(p.n, p.k, p.p); } }, 700);
S.onLang(() => { renderAccount(); renderGroups(); });

renderAccount(); renderGroups();
if (pendingJoin) { S.toast(t().invite); }
if (fb) {
  fb.A.onAuthStateChanged(fb.auth, (u) => { user = u; ready = true; renderAccount(); renderGroups(); watchGroups(); });
}
