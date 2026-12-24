# SABILI - professional frontend (Firebase). IMPORTANT: this file is saved as UTF-8 with BOM so Arabic text is kept intact.
# Run inside the SABILI folder:
#   powershell -ExecutionPolicy Bypass -File .\setup-pro.ps1

$ErrorActionPreference = "Stop"
$root = (Get-Location).Path
if (-not (Test-Path (Join-Path $root "index.html"))) { throw "Open PowerShell inside your SABILI folder first." }
New-Item -ItemType Directory -Force -Path (Join-Path $root "js"), (Join-Path $root "css") | Out-Null
$utf8 = New-Object System.Text.UTF8Encoding($false)
function Save($rel, $text) {
  $p = Join-Path $root $rel
  if ((Test-Path $p) -and -not (Test-Path ($p + ".before-pro.bak"))) { Copy-Item $p ($p + ".before-pro.bak") -Force }
  [System.IO.File]::WriteAllText($p, $text, $utf8)
  Write-Host "written $rel" -ForegroundColor Green
}

# =============================== index.html ===============================
$html = @'
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="#0b2a22">
  <meta name="description" content="سبيلي - حاسبة الختمة والمجموعات">
  <title>سبيلي | رفيقك في طريق الخير</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <div class="aurora" aria-hidden="true"></div>

  <header class="topbar" id="top">
    <a class="brand" href="#top"><span class="brand-mark">س</span><span class="brand-text"><b>سبيلي</b><small>SABILI</small></span></a>
    <nav class="nav">
      <a href="#calc" data-k="navCalc"></a><a href="#options" data-k="navOpt"></a><a href="#groups" data-k="navGroups"></a>
    </nav>
    <div class="plan-pill" id="planPill" title="Plan"></div>
    <div class="top-actions">
      <button class="icon-btn" id="langBtn" aria-label="Language">EN</button>
      <button class="icon-btn" id="themeBtn" aria-label="Theme"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/></svg></button>
      <div class="account" id="account"></div>
    </div>
  </header>

  <main class="shell">
    <section class="hero">
      <div class="hero-copy">
        <span class="eyebrow" data-k="eyebrow"></span>
        <h1 data-k="heroTitle"></h1>
        <p data-k="heroText"></p>
        <div class="cta">
          <a class="btn btn-gold" href="#calc" data-k="ctaCalc"></a>
          <button class="btn btn-ghost" id="heroGroup" data-k="ctaGroup"></button>
        </div>
        <div class="chips"><span data-k="chip1"></span><span data-k="chip2"></span><span data-k="chip3"></span></div>
      </div>
      <div class="hero-ring" aria-hidden="true">
        <svg id="ring" viewBox="0 0 400 400">
          <circle cx="200" cy="200" r="150" fill="none" stroke="var(--tick)" stroke-width="1" stroke-dasharray="2 7"/>
          <circle cx="200" cy="200" r="118" fill="none" stroke="var(--gold)" stroke-opacity=".35" stroke-width="1"/>
          <g id="ticks"></g>
        </svg>
        <div class="ring-center"><span class="moon">☾</span><strong id="ringNum"></strong><small id="ringSub"></small></div>
      </div>
    </section>

    <section class="section reveal" id="calc">
      <div class="section-head"><span class="eyebrow" data-k="calcEyebrow"></span><h2 data-k="calcTitle"></h2></div>
      <div class="calc-grid">
        <article class="panel">
          <div class="field">
            <label data-k="people"></label>
            <div class="stepper"><button type="button" class="round" id="minus">−</button><output class="big-num" id="peopleNum">2</output><button type="button" class="round" id="plus">+</button></div>
            <input type="range" id="peopleRange" min="2" max="30" value="2">
          </div>
          <div class="field">
            <label data-k="perLabel"></label>
            <div class="row">
              <input type="number" id="perNum" min="1" max="60" value="1" inputmode="numeric">
              <div class="seg" id="seg"><button type="button" data-p="day" data-k="day"></button><button type="button" data-p="week" data-k="week"></button></div>
            </div>
          </div>
          <div class="field"><label data-k="doneLabel"></label><input type="number" id="doneNum" min="0" max="60" value="0" inputmode="numeric"></div>
          <div class="cta">
            <button type="button" class="btn btn-em" id="makeGroup" data-k="makeGroup"></button>
            <button type="button" class="btn btn-ghost" id="shareBtn" data-k="share"></button>
            <button type="button" class="btn btn-ghost" id="resetBtn" data-k="reset"></button>
          </div>
        </article>
        <aside class="results">
          <article class="res-main"><span data-k="resDur"></span><strong id="resDur"></strong><small id="resDurSub"></small></article>
          <div class="res-grid">
            <article class="res-card"><span data-k="resLeft"></span><strong id="resLeft"></strong><small id="resLeftSub"></small></article>
            <article class="res-card"><span data-k="resRate"></span><strong id="resRate"></strong><small id="resRateSub"></small></article>
            <article class="res-card"><span data-k="resEach"></span><strong id="resEach"></strong><small id="resEachSub"></small></article>
          </div>
          <article class="panel prog"><div class="progress-meta"><strong data-k="progress"></strong><span id="percent">0%</span></div><div class="progress-track"><div class="progress-fill" id="progressFill"></div></div></article>
        </aside>
      </div>
    </section>

    <section class="section reveal" id="options">
      <div class="section-head"><span class="eyebrow" data-k="optEyebrow"></span><h2 id="optTitle"></h2></div>
      <h3 class="opt-h" data-k="day"></h3><div class="opts" id="optDay"></div>
      <h3 class="opt-h" data-k="week"></h3><div class="opts" id="optWeek"></div>
    </section>

    <section class="section reveal" id="groups">
      <div class="section-head"><span class="eyebrow" data-k="gEyebrow"></span><h2 data-k="gTitle"></h2><p class="muted" data-k="gSub"></p></div>
      <div id="gRoot"></div>
    </section>
  </main>

  <footer><b>سبيلي | SABILI</b><span data-k="footer"></span><small>© <span id="year"></span> SABILI</small></footer>

  <dialog id="authDialog" class="modal">
    <div class="modal-card">
      <button class="close" id="authClose" aria-label="Close">×</button>
      <div class="auth-art"><span>☾</span></div>
      <h2 id="authTitle"></h2>
      <p class="muted" data-k="authSub"></p>
      <div class="seg" id="authTabs"><button type="button" data-tab="login" data-k="login"></button><button type="button" data-tab="signup" data-k="signup"></button></div>
      <form id="authForm" class="form-stack">
        <input id="aName" data-ph="name" autocomplete="name" hidden>
        <input id="aEmail" type="email" data-ph="email" required autocomplete="email">
        <div class="pw"><input id="aPw" type="password" minlength="6" data-ph="pw" required autocomplete="current-password"><button type="button" class="eye" id="pwEye" aria-label="Show password">◉</button></div>
        <button class="btn btn-gold full" id="authSubmit"></button>
        <p class="hint" id="aMsg"></p>
      </form>
    </div>
  </dialog>
  <div class="toasts" id="toasts"></div>

  <script src="js/app.js"></script>
  <script type="module" src="js/groups.js"></script>
</body>
</html>
'@
Save "index.html" $html

# =============================== css/style.css ===============================
$css = @'
/* SABILI - professional design */
:root{--bg:#f6f2e9;--ink:#0e2620;--muted:#5b6f67;--card:rgba(255,255,255,.7);--solid:#fff;--line:rgba(14,38,32,.1);--tick:rgba(14,38,32,.2);
  --em:#0f3a30;--em2:#1d7a5a;--em3:#36b98a;--gold:#d8a23a;--gold2:#f4d98f;--gold-d:#8f620e;--sh:0 30px 60px -32px rgba(15,58,48,.5);--r:26px;color-scheme:light}
:root[data-theme="dark"]{--bg:#06140f;--ink:#eaf4ee;--muted:#93aaa0;--card:rgba(16,44,36,.62);--solid:#0f2a22;--line:rgba(244,217,143,.14);--tick:rgba(147,170,160,.28);--gold-d:#f4d98f;--sh:0 30px 60px -32px rgba(0,0,0,.85);color-scheme:dark}
*{box-sizing:border-box;margin:0}
[hidden]{display:none!important}
html{scroll-behavior:smooth;scroll-padding-top:90px}
body{font-family:Cairo,Inter,system-ui,sans-serif;color:var(--ink);background:var(--bg);line-height:1.7;min-height:100vh;overflow-x:hidden}
.aurora{position:fixed;inset:0;z-index:-1;background:radial-gradient(900px 520px at 88% -6%,rgba(216,162,58,.26),transparent 60%),radial-gradient(900px 640px at -5% 38%,rgba(29,122,90,.26),transparent 60%),radial-gradient(circle at 1px 1px,rgba(216,162,58,.18) 1px,transparent 0) 0 0/28px 28px,var(--bg)}
a{color:inherit;text-decoration:none}
button,input,select{font:inherit;color:inherit}
button{cursor:pointer}
:focus-visible{outline:3px solid var(--gold);outline-offset:3px;border-radius:12px}
.muted{color:var(--muted)}
h1,h2,h3{line-height:1.25}

/* top bar */
.topbar{position:sticky;top:0;z-index:50;display:flex;align-items:center;gap:16px;padding:10px clamp(14px,4vw,36px);background:color-mix(in srgb,var(--bg) 78%,transparent);backdrop-filter:blur(18px) saturate(1.5);border-bottom:1px solid var(--line)}
.brand{display:flex;align-items:center;gap:10px}
.brand-mark{width:42px;height:42px;border-radius:14px;display:grid;place-items:center;font-weight:800;font-size:1.35rem;color:var(--em);background:linear-gradient(135deg,var(--gold2),var(--gold));box-shadow:0 10px 22px -10px var(--gold);transform:rotate(-6deg)}
.brand-text b{display:block;font-size:1.2rem;line-height:1}
.brand-text small{font:700 .6rem Inter;letter-spacing:.34em;color:var(--gold-d)}
.nav{display:flex;gap:4px;margin-inline-start:12px}
.nav a{padding:8px 14px;border-radius:99px;font-weight:600;font-size:.92rem;color:var(--muted);transition:.25s}
.nav a:hover{color:var(--ink);background:var(--card)}
.plan-pill{display:flex;align-items:center;gap:10px;margin-inline-start:auto;padding:7px 16px;border-radius:99px;font:700 .82rem Cairo,Inter;color:var(--gold2);background:var(--em);border:1px solid var(--line);white-space:nowrap;max-width:46vw;overflow:hidden;text-overflow:ellipsis}
.plan-pill span+span::before,.plan-pill b::before{content:"•";margin-inline-end:10px;opacity:.5}
.plan-pill b{font-weight:800}
.skeleton{display:block;width:120px;height:42px;border-radius:99px;background:linear-gradient(90deg,var(--line),var(--card),var(--line));background-size:200% 100%;animation:shimmer 1.4s linear infinite}
.icon-btn{display:grid;place-items:center}
.top-actions{display:flex;align-items:center;gap:8px}
.icon-btn{width:42px;height:42px;border-radius:50%;border:1px solid var(--line);background:var(--card);font-weight:700;font-size:.82rem;transition:.25s}
.icon-btn:hover{border-color:var(--gold);transform:translateY(-2px)}
.account{position:relative}
.avatar-btn{width:44px;height:44px;border-radius:50%;border:2px solid var(--gold);background:linear-gradient(135deg,var(--em2),var(--em));color:var(--gold2);font-weight:800;font-size:1.1rem}
.menu{position:absolute;inset-inline-end:0;top:54px;min-width:230px;padding:8px;border-radius:20px;background:var(--solid);border:1px solid var(--line);box-shadow:var(--sh);animation:pop .25s both}
.menu-head{display:grid;padding:10px 12px 12px;border-bottom:1px solid var(--line);margin-bottom:6px}
.menu-head small{color:var(--muted);overflow-wrap:anywhere}
.menu a,.menu button{display:block;width:100%;text-align:start;padding:10px 12px;border:0;background:none;border-radius:12px;font-weight:600}
.menu a:hover,.menu button:hover{background:var(--card)}

/* buttons */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:12px 24px;border-radius:99px;border:1.5px solid transparent;font:700 .95rem Cairo,Inter;transition:.25s}
.btn:hover{transform:translateY(-3px)}
.btn:active{transform:scale(.97)}
.btn:disabled{opacity:.45;cursor:not-allowed;transform:none}
.btn-gold{color:var(--em);background:linear-gradient(135deg,var(--gold2),var(--gold));box-shadow:0 14px 26px -14px var(--gold)}
.btn-em{color:var(--gold2);background:linear-gradient(135deg,var(--em2),var(--em));box-shadow:0 14px 26px -14px var(--em)}
.btn-ghost{background:transparent;border-color:var(--line);color:var(--ink)}
.btn-ghost:hover{border-color:var(--gold);background:rgba(216,162,58,.1)}
.btn.full{width:100%}
.btn{white-space:nowrap}
.top-actions .btn{padding:9px 18px;font-size:.9rem}
@media (max-width:520px){.topbar{gap:8px}.top-actions{gap:6px}.top-actions .btn{padding:8px 14px;font-size:.85rem}.icon-btn{width:38px;height:38px}.brand-text small{display:none}}
.btn.sm{padding:6px 14px;font-size:.85rem}

/* layout */
.shell{max-width:1140px;margin:auto;padding:26px clamp(14px,3vw,24px) 60px}
.section{margin-top:70px}
.section-head{margin-bottom:24px;display:grid;gap:8px}
.section-head h2{font-size:clamp(1.7rem,3.5vw,2.4rem)}
.eyebrow{justify-self:start;font-family:Cairo,Inter,sans-serif;font-weight:700;font-size:.8rem;line-height:1.6;color:var(--gold-d);background:rgba(216,162,58,.15);padding:4px 14px;border-radius:99px}
html[lang="en"] .eyebrow{letter-spacing:.12em;text-transform:uppercase;font-size:.72rem}
.panel{background:var(--card);backdrop-filter:blur(14px);border:1px solid var(--line);border-radius:var(--r);padding:clamp(20px,3vw,30px);box-shadow:var(--sh)}
.reveal{opacity:0;transform:translateY(28px);transition:opacity .8s,transform .8s cubic-bezier(.2,.8,.2,1)}
.reveal.in{opacity:1;transform:none}

/* hero */
.hero{display:grid;grid-template-columns:1.1fr .9fr;gap:30px;align-items:center;padding:clamp(10px,3vw,30px) 0}
.hero h1{font-size:clamp(2.3rem,5.4vw,4.2rem);margin:16px 0 14px}
.hero h1 em{font-style:normal;background:linear-gradient(90deg,var(--gold),var(--gold2),var(--em3));-webkit-background-clip:text;background-clip:text;color:transparent}
.hero p{color:var(--muted);font-size:1.1rem;max-width:48ch;margin-bottom:24px}
.cta{display:flex;gap:12px;flex-wrap:wrap}
.chips{display:flex;gap:10px;flex-wrap:wrap;margin-top:26px}
.chips span{padding:7px 14px;border-radius:99px;border:1px solid var(--line);background:var(--card);font-size:.85rem;font-weight:600;color:var(--muted)}
.hero-ring{position:relative;width:min(100%,420px);aspect-ratio:1;justify-self:center}
.hero-ring svg{width:100%;height:100%;animation:spin 120s linear infinite}
.t{fill:var(--tick);transition:fill .5s,opacity .5s;transition-delay:calc(var(--i)*9ms)}
.t.done{fill:var(--gold)}
.t.next{fill:var(--em3)}
.ring-center{position:absolute;inset:0;display:grid;place-content:center;text-align:center;gap:2px}
.ring-center .moon{font-size:3.4rem;line-height:1;color:var(--gold);text-shadow:0 0 36px rgba(216,162,58,.7);animation:float 6s ease-in-out infinite}
.ring-center strong{font:800 clamp(1.6rem,4vw,2.3rem)/1.2 Cairo,Inter}
.ring-center small{color:var(--muted);font-weight:600}

/* calculator */
.calc-grid{display:grid;grid-template-columns:1fr 1fr;gap:22px;align-items:start}
.field{display:grid;gap:10px;margin-bottom:24px}
.field label{font-weight:700}
.stepper{display:flex;align-items:center;justify-content:space-between;gap:12px}
.round{width:54px;height:54px;border-radius:50%;border:1.5px solid var(--line);background:var(--card);font-size:1.7rem;transition:.25s}
.round:hover{border-color:var(--gold);transform:scale(1.08)}
.big-num{font:800 3.6rem/1 Inter;background:linear-gradient(135deg,var(--gold),var(--em2));-webkit-background-clip:text;background-clip:text;color:transparent}
input[type=range]{width:100%;height:8px;accent-color:var(--gold);border-radius:99px;cursor:pointer}
input[type=number],input[type=text],input[type=email],input[type=password],.form-stack input,#gName,#gCode{width:100%;padding:13px 16px;border-radius:14px;border:1.5px solid var(--line);background:var(--solid);transition:.25s}
input:focus{outline:0;border-color:var(--gold);box-shadow:0 0 0 4px rgba(216,162,58,.2)}
.row{display:flex;gap:12px;align-items:center}
.row input{max-width:120px;font:800 1.4rem Inter;text-align:center}
.seg{display:flex;padding:5px;border-radius:99px;background:var(--card);border:1px solid var(--line);flex:1}
.seg button{flex:1;border:0;background:transparent;padding:9px 12px;border-radius:99px;font-weight:700;color:var(--muted);transition:.25s}
.seg button.active{color:var(--gold2);background:linear-gradient(135deg,var(--em2),var(--em));box-shadow:0 8px 18px -10px var(--em)}
.results{display:grid;gap:14px}
.res-main{display:grid;gap:4px;padding:28px;border-radius:var(--r);color:#fff;background:radial-gradient(120% 140% at 100% 0%,#2a8a6a,transparent 55%),linear-gradient(145deg,#145a45,#0a2a22);box-shadow:var(--sh)}
.res-main span,.res-main small{color:var(--gold2)}
.res-main strong{font:800 clamp(2.2rem,5vw,3.2rem)/1.15 Cairo,Inter}
.res-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.res-card{display:grid;gap:2px;padding:16px;border-radius:22px;background:var(--card);border:1px solid var(--line);backdrop-filter:blur(14px)}
.res-card span{font-size:.82rem;font-weight:700;color:var(--muted)}
.res-card strong{font:800 1.1rem/1.3 Cairo,Inter}
.res-card small{color:var(--muted);font-size:.8rem}
.prog{padding:20px}
.progress-meta{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:10px}
.progress-meta span{font:800 1.7rem Inter;color:var(--gold-d)}
.progress-track{height:14px;border-radius:99px;background:var(--line);overflow:hidden}
.progress-fill{height:100%;width:0;border-radius:99px;transition:width 1s cubic-bezier(.2,.8,.2,1);background:linear-gradient(90deg,var(--em2),var(--gold),var(--gold2),var(--gold));background-size:200% 100%;animation:shimmer 3s linear infinite}

/* options */
.opt-h{margin:18px 0 10px;color:var(--muted);font-size:1rem}
.opts{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:10px}
.opt{display:grid;gap:2px;padding:12px;border-radius:18px;border:1.5px solid var(--line);background:var(--card);text-align:center;transition:.25s}
.opt:hover{transform:translateY(-3px);border-color:var(--gold)}
.opt small{color:var(--muted)}
.opt.active{border-color:transparent;background:linear-gradient(135deg,var(--gold2),var(--gold));color:var(--em)}
.opt.active small{color:var(--em)}

/* groups */
.g-grid{display:grid;grid-template-columns:340px 1fr;gap:22px;align-items:start}
.form-stack{display:grid;gap:12px}
.divider{display:flex;align-items:center;gap:12px;color:var(--muted);font-size:.85rem;margin:6px 0}
.divider::before,.divider::after{content:"";flex:1;border-top:1px dashed var(--line)}
.plan-line{padding:10px 14px;border-radius:14px;background:rgba(216,162,58,.12);font-weight:600;font-size:.9rem}
.locked,.empty{display:grid;justify-items:center;gap:12px;text-align:center;padding:48px 20px;border-radius:var(--r);border:1.5px dashed var(--line);background:var(--card)}
.locked .lock,.empty>span{width:76px;height:76px;border-radius:50%;display:grid;place-items:center;font-size:2rem;color:var(--gold2);background:linear-gradient(135deg,var(--em2),var(--em));box-shadow:0 0 0 10px rgba(216,162,58,.12)}
.g-head{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;margin:18px 0 10px}
.tag{padding:7px 14px;border-radius:99px;font-weight:700;font-size:.85rem;color:var(--em);background:linear-gradient(135deg,var(--gold2),var(--gold))}
.member-card{display:grid;gap:10px;padding:14px 16px;border-radius:20px;background:var(--card);border:1px solid var(--line);transition:.25s}
.member-card.mine{border-color:var(--gold);box-shadow:0 0 0 4px rgba(216,162,58,.14)}
.member-top{display:flex;align-items:center;gap:12px}
.member-top small{display:block;color:var(--muted)}
.av{width:44px;height:44px;border-radius:15px;display:grid;place-items:center;font-weight:800;color:#fff;background:linear-gradient(135deg,var(--em2),var(--em))}
.av.a1{color:var(--em);background:linear-gradient(135deg,var(--gold2),var(--gold))}
.av.a2{background:linear-gradient(135deg,#3b7fd1,#1d4d8f)}
.av.a3{background:linear-gradient(135deg,#c2557a,#8a2e52)}
.hizb-grid{display:flex;flex-wrap:wrap;gap:6px}
.hizb-chip{min-width:42px;height:38px;padding:0 10px;border-radius:12px;border:1.5px solid var(--line);background:transparent;font:700 .85rem Inter;transition:.2s}
.hizb-chip:not(:disabled):hover{border-color:var(--gold);transform:translateY(-2px)}
.hizb-chip:disabled{cursor:default;opacity:.7}
.hizb-chip.done{color:var(--em);border-color:transparent;background:linear-gradient(135deg,var(--gold2),var(--gold))}
.members{display:grid;gap:10px;margin-top:16px}
.nav-p{display:flex;align-items:center;justify-content:center;gap:14px;margin-top:14px}

/* modal + toasts */
dialog.modal{border:0;padding:0;background:transparent;color:var(--ink);width:min(430px,92vw);margin:auto;overflow:visible}
dialog.modal::backdrop{background:rgba(3,14,10,.65);backdrop-filter:blur(10px)}
.modal-card{position:relative;display:grid;gap:14px;padding:34px 26px 26px;border-radius:32px;background:var(--solid);border:1px solid var(--gold);box-shadow:0 40px 90px -24px rgba(0,0,0,.7);animation:pop .4s cubic-bezier(.2,1.2,.3,1) both}
.auth-art{justify-self:center;width:76px;height:76px;border-radius:50%;display:grid;place-items:center;font-size:2.2rem;color:var(--gold2);background:linear-gradient(135deg,var(--em2),var(--em));box-shadow:0 0 0 10px rgba(216,162,58,.14)}
.modal-card h2,.modal-card>p{text-align:center}
.close{position:absolute;top:14px;inset-inline-end:14px;width:36px;height:36px;border-radius:50%;border:0;background:var(--card);font-size:1.4rem}
.close:hover{background:var(--gold);color:var(--em)}
.pw{position:relative}
.eye{position:absolute;top:50%;inset-inline-end:10px;transform:translateY(-50%);border:0;background:none;color:var(--muted);font-size:1.1rem}
.hint{font-size:.88rem;color:var(--muted);min-height:1.2em}
.toasts{position:fixed;bottom:20px;inset-inline:0;display:grid;justify-items:center;gap:8px;z-index:100;pointer-events:none}
.toast{padding:12px 20px;border-radius:16px;background:var(--em);color:var(--gold2);font-weight:700;box-shadow:var(--sh);animation:rise .4s both}
.toast.err{background:#7a1f2a;color:#fff}

footer{display:flex;flex-direction:column;align-items:center;gap:4px;padding:36px 16px 46px;color:var(--muted);text-align:center;border-top:1px solid var(--line)}
footer b{color:var(--ink);font-size:1.1rem}

@keyframes spin{to{transform:rotate(360deg)}}
@keyframes float{50%{transform:translateY(-10px)}}
@keyframes shimmer{to{background-position:200% 0}}
@keyframes rise{from{opacity:0;transform:translateY(16px)}}
@keyframes pop{from{opacity:0;transform:scale(.9) translateY(14px)}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.reveal{opacity:1;transform:none}}
@media (max-width:980px){.nav{display:none}.plan-pill{display:none}.top-actions{margin-inline-start:auto}}
@media (max-width:900px){.hero,.calc-grid,.g-grid{grid-template-columns:1fr}.hero{text-align:center}.hero p{margin-inline:auto}.hero .eyebrow{justify-self:center}.cta,.chips{justify-content:center}.hero-ring{order:-1;width:min(78%,320px)}}
@media (max-width:520px){.res-grid{grid-template-columns:1fr}.section{margin-top:50px}}
'@
Save "css\style.css" $css

# =============================== js/app.js (calculator + shell) ===============================
$app = @'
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
'@
Save "js\app.js" $app

# =============================== js/groups.js (Firebase) ===============================
$groups = @'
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

let user = null, groups = [], cur = null, viewP = null, mode = "login", unsub = null, ready = !fb;
let pendingJoin = S.hash().get("join") || "";

const G = {
  ar: { notCfg: "Firebase غير مفعّل: راجع js/firebase-config.js", loginT: "أهلاً بعودتك", signupT: "أنشئ حسابك", logout: "تسجيل الخروج", myGroups: "مجموعاتي",
    lockT: "المجموعات للأعضاء", lockP: "سجّل دخولك لإنشاء مجموعة أو الانضمام إلى مجموعة أصدقائك.", createT: "إنشاء مجموعة", gname: "اسم المجموعة", create: "إنشاء المجموعة",
    or: "أو", joinT: "الانضمام برمز", join: "انضمام", none: "لا توجد مجموعة بعد. أنشئ واحدة أو انضم برمز الدعوة.", wait: "في انتظار اكتمال الأعضاء", ready: "اكتمل العدد، يمكنك بدء الختمة",
    start: "ابدأ الختمة", members: "أعضاء", code: "الرمز", copyInv: "نسخ رابط الدعوة", done: "أنجزتم", hizb: "الأحزاب", prev: "السابق", next: "التالي", you: "أنت",
    plan: (n, k, p) => `الخطة: ${S.T("ppl")(n)} — ${S.T("hz")(k)} لكل شخص ${S.T("per")(p)}`,
    doneT: (d) => `أنجزتم ${d} من ${TOTAL} حزباً`, rng: (a, b) => (a === b ? `الحزب ${a}` : `الأحزاب من ${a} إلى ${b}`), period: (p) => (p === "day" ? "اليوم" : "الأسبوع"), created: "تم إنشاء المجموعة ✓", joined: "تم الانضمام ✓",
    errs: { "auth/email-already-in-use": "البريد مستخدم من قبل", "auth/invalid-credential": "البريد أو كلمة المرور غير صحيحة", "auth/invalid-email": "بريد غير صالح", "auth/weak-password": "كلمة المرور ضعيفة", "auth/operation-not-allowed": "فعّل Email/Password في Firebase", "permission-denied": "قواعد Firestore ترفض العملية، انشر القواعد الجديدة", "auth/network-request-failed": "تحقق من الاتصال بالإنترنت" },
    nf: "الرمز غير موجود", st: "بدأت الختمة، لا يمكن الانضمام", fu: "المجموعة مكتملة" },
  en: { notCfg: "Firebase is not configured: check js/firebase-config.js", loginT: "Welcome back", signupT: "Create your account", logout: "Log out", myGroups: "My groups",
    lockT: "Groups are for members", lockP: "Log in to create a group or join your friends' group.", createT: "Create a group", gname: "Group name", create: "Create group",
    or: "or", joinT: "Join with a code", join: "Join", none: "No group yet. Create one or join with an invite code.", wait: "Waiting for all members", ready: "Group is full, you can start the khatma",
    start: "Start the khatma", members: "members", code: "Code", copyInv: "Copy invite link", done: "Done", hizb: "Hizb", prev: "Previous", next: "Next", you: "You",
    plan: (n, k, p) => `Plan: ${S.T("ppl")(n)}, ${S.T("hz")(k)} each ${S.T("per")(p)}`,
    doneT: (d) => `Done ${d} of ${TOTAL} hizb`, rng: (a, b) => (a === b ? `Hizb ${a}` : `Hizb ${a}–${b}`), period: (p) => (p === "day" ? "Day" : "Week"), created: "Group created ✓", joined: "Joined ✓",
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
  if (!ready) { el.innerHTML = `<span class="skeleton"></span>`; return; }
  if (!user) { el.innerHTML = `<button class="btn btn-gold" data-act="openAuth">${S.T("login")}</button>`; return; }
  el.innerHTML = `<button class="avatar-btn" data-act="menu" aria-label="Account">${esc((uname(user)[0] || "؟").toUpperCase())}</button>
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
    <input id="gName" maxlength="40" placeholder="${t().gname}"><button class="btn btn-em full" data-act="create">${t().create}</button>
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
    const hz = list.map((h) => `<button class="hizb-chip${done["h" + h] ? " done" : ""}" data-act="tick" data-h="${h}" ${mine ? "" : "disabled"}>${h}</button>`).join("");
    return `<div class="member-card${mine ? " mine" : ""}"><div class="member-top"><span class="av a${i % 4}">${esc((nm[0] || "؟").toUpperCase())}</span><div><b>${esc(nm)}${mine ? ` <small style="display:inline">(${L.you})</small>` : ""}${uid === g.owner ? " ★" : ""}</b><small>${list.length ? L.rng(list[0], list[list.length - 1]) : ""}</small></div></div>${hz ? `<div class="hizb-grid">${hz}</div>` : ""}</div>`;
  }).join("");
  box.innerHTML = `${chips}<div class="panel"><div class="g-head" style="margin-top:0"><div><h3>${esc(g.name)}</h3><p class="muted">${L.code}: <b><bdi dir="ltr">${g.code}</bdi></b></p></div><div><span class="tag">👥 <bdi dir="ltr">${g.members.length} / ${n}</bdi></span></div></div>
    <div class="progress-meta"><strong>${L.doneT(doneN)}</strong><span>${pct}%</span></div><div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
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
      await setDoc(doc(fb.db, "groups", code), { name: $("gName").value.trim() || (S.lang() === "ar" ? "مجموعتي" : "My group"), owner: user.uid, capacity: p.n, perPeriod: p.k, period: p.p,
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
if (pendingJoin) { S.toast(S.lang() === "ar" ? "رابط دعوة: سجّل دخولك ثم اضغط انضمام" : "Invite link: log in, then press Join"); }
if (fb) {
  fb.A.onAuthStateChanged(fb.auth, (u) => { user = u; ready = true; renderAccount(); renderGroups(); watchGroups(); });
}
'@
Save "js\groups.js" $groups

# =============================== firestore.rules ===============================
$rules = @'
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /groups/{code} {
      allow read: if request.auth != null;

      allow create: if request.auth != null
        && request.resource.data.owner == request.auth.uid
        && request.resource.data.members == [request.auth.uid]
        && request.resource.data.capacity is int
        && request.resource.data.capacity >= 2 && request.resource.data.capacity <= 30
        && request.resource.data.perPeriod is int
        && request.resource.data.perPeriod >= 1 && request.resource.data.perPeriod <= 60
        && request.resource.data.period in ['day', 'week'];

      allow update: if request.auth != null && (
        // owner starts the khatma once the group is full
        (request.auth.uid == resource.data.owner
          && resource.data.members.size() == resource.data.capacity
          && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['started', 'startDate']))
        // members tick / untick hizb after the start
        || (request.auth.uid in resource.data.members && resource.data.started == true
          && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['done']))
        // join before the start, up to the chosen capacity
        || (resource.data.started == false
          && resource.data.members.size() < resource.data.capacity
          && request.auth.uid in request.resource.data.members
          && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['members', 'names']))
      );
    }
  }
}
'@
Save "firestore.rules" $rules

# ---- Arabic encoding self-check ----
$probe = -join ([char[]](0x0633,0x0628,0x064A,0x0644,0x064A))
$written = [System.IO.File]::ReadAllText((Join-Path $root "index.html"), [System.Text.Encoding]::UTF8)
if ($written.Contains($probe)) { Write-Host "Arabic text check: OK" -ForegroundColor Green }
else { Write-Host "ENCODING PROBLEM: Arabic text is garbled. Use the ready-made folder (sabili-pro.zip) instead of this script." -ForegroundColor Red }

Write-Host "`nSABILI pro frontend installed (old files kept as *.before-pro.bak)." -ForegroundColor Cyan
Write-Host "1) Firebase Console > Firestore > Rules: paste firestore.rules > Publish"
Write-Host "2) Refresh the page with Ctrl + F5 (Live Server)"
