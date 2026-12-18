# SABILI - new design installer
# Run from the SABILI project folder:
#   powershell -ExecutionPolicy Bypass -File .\setup-design.ps1

$ErrorActionPreference = "Stop"
$root = (Get-Location).Path
$cssDir = Join-Path $root "css"
$cssFile = Join-Path $cssDir "style.css"

if (-not (Test-Path (Join-Path $root "index.html"))) {
    throw "index.html not found. Open PowerShell inside your SABILI folder first."
}
if (-not (Test-Path $cssDir)) { New-Item -ItemType Directory -Path $cssDir | Out-Null }
if (Test-Path $cssFile) {
    Copy-Item $cssFile (Join-Path $cssDir "style.backup.css") -Force
    Write-Host "Old design saved as css\style.backup.css" -ForegroundColor Yellow
}

$css = @'
/* SABILI - Emerald & Gold design */
:root{
  --bg:#f5efe2; --ink:#10261f; --muted:#5d6f68; --card:rgba(255,255,255,.74);
  --glass:rgba(245,239,226,.78); --line:rgba(18,63,53,.12);
  --em:#123f35; --em2:#1f7a5c; --gold:#d9a441; --gold2:#f3d58a; --gold-d:#9a6b12;
  --shadow:0 24px 50px -24px rgba(18,63,53,.45); --r:26px;
}
:root[data-theme="dark"]{
  --bg:#06130e; --ink:#eaf3ee; --muted:#9bb3a9; --card:rgba(18,48,40,.62);
  --glass:rgba(6,19,14,.72); --line:rgba(243,213,138,.16); --gold-d:#f3d58a;
  --shadow:0 24px 50px -24px rgba(0,0,0,.8);
}
*{box-sizing:border-box;margin:0}
html{scroll-behavior:smooth}
body{font-family:Cairo,Inter,system-ui,sans-serif;color:var(--ink);background:var(--bg);min-height:100vh;line-height:1.7;overflow-x:hidden;position:relative}
body::before{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;
  background:radial-gradient(600px 400px at 90% 5%,rgba(217,164,65,.22),transparent 70%),
             radial-gradient(700px 500px at 5% 60%,rgba(31,122,92,.2),transparent 70%),
             radial-gradient(circle at 1px 1px,rgba(217,164,65,.22) 1px,transparent 0) 0 0/30px 30px}
a{color:inherit;text-decoration:none}
:focus-visible{outline:3px solid var(--gold);outline-offset:3px;border-radius:12px}
h1,h2,h3{line-height:1.25}
.muted{color:var(--muted)}

/* top bar */
.topbar{position:sticky;top:0;z-index:20;display:flex;align-items:center;justify-content:space-between;gap:14px;
  padding:12px clamp(14px,4vw,34px);background:var(--glass);backdrop-filter:blur(16px) saturate(1.4);border-bottom:1px solid var(--line)}
.brand{display:flex;align-items:center;gap:10px}
.brand b{display:block;font-size:1.25rem;line-height:1}
.brand small{font:600 .62rem Inter;letter-spacing:.32em;color:var(--gold-d)}
.brand-mark{width:44px;height:44px;border-radius:15px;display:grid;place-items:center;font-weight:800;font-size:1.4rem;color:var(--em);
  background:linear-gradient(135deg,var(--gold2),var(--gold));box-shadow:0 8px 20px -8px var(--gold);transform:rotate(-6deg)}
.desktop-nav{display:flex;gap:6px;padding:5px;border-radius:99px;background:var(--card);border:1px solid var(--line)}
.desktop-nav a{padding:8px 18px;border-radius:99px;font-weight:600;font-size:.92rem;color:var(--muted);transition:.25s}
.desktop-nav a:hover{background:var(--em);color:var(--gold2)}
.top-actions{display:flex;align-items:center;gap:8px}
.icon-btn,.avatar{width:42px;height:42px;border-radius:50%;border:1px solid var(--line);background:var(--card);color:var(--ink);font:700 .82rem Inter,Cairo;cursor:pointer;transition:.25s}
.icon-btn:hover{transform:translateY(-2px) rotate(8deg);border-color:var(--gold)}
.avatar{background:linear-gradient(135deg,var(--em2),var(--em));color:var(--gold2);border:0;font-size:1.05rem}

/* layout */
.shell{max-width:1140px;margin:auto;padding:26px clamp(14px,3vw,24px) 70px}
.grid-layout{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:24px;align-items:start}
.main-column,.side-column{display:grid;gap:24px}
.side-column{position:sticky;top:90px}

/* hero */
.hero{position:relative;isolation:isolate;overflow:hidden;color:#fff;border-radius:36px;padding:clamp(28px,5vw,64px);margin-bottom:24px;
  display:grid;grid-template-columns:1.2fr .8fr;gap:20px;align-items:center;box-shadow:var(--shadow);
  background:radial-gradient(120% 140% at 85% 0%,#2a8a6a 0%,transparent 55%),linear-gradient(135deg,#0d332a,#123f35 55%,#0a2a22)}
.hero::before{content:"";position:absolute;inset:0;z-index:-1;opacity:.5;
  background:repeating-linear-gradient(45deg,rgba(243,213,138,.1) 0 1px,transparent 1px 26px),
             repeating-linear-gradient(-45deg,rgba(243,213,138,.1) 0 1px,transparent 1px 26px)}
.hero h1{font-size:clamp(2.2rem,5vw,3.9rem);margin:.35em 0 .25em}
.hero h1 em{font-style:normal;background:linear-gradient(90deg,var(--gold2),var(--gold));-webkit-background-clip:text;background-clip:text;color:transparent}
.hero p{color:rgba(255,255,255,.82);max-width:46ch;margin-bottom:22px;font-size:1.05rem}
.hero .eyebrow{color:var(--gold2);background:rgba(255,255,255,.1)}
.hero-art{position:relative;height:270px}
.arch{position:absolute;inset:auto 0 0;margin:auto;width:190px;height:250px;border-radius:999px 999px 0 0;border:2px solid var(--gold);
  background:linear-gradient(180deg,rgba(243,213,138,.18),rgba(243,213,138,0));box-shadow:0 0 60px rgba(217,164,65,.3),inset 0 0 40px rgba(217,164,65,.15)}
.arch::after{content:"";position:absolute;inset:14px;border-radius:999px 999px 0 0;border:1px dashed rgba(243,213,138,.5)}
.moon{position:absolute;z-index:2;inset:30px 0 auto;margin:auto;text-align:center;font-size:6.4rem;line-height:1;color:var(--gold2);
  text-shadow:0 0 40px rgba(243,213,138,.8);animation:float 6s ease-in-out infinite}
.star{position:absolute;color:var(--gold2);animation:twinkle 3s ease-in-out infinite}
.star-one{top:12px;inset-inline-start:12%;font-size:1.6rem}
.star-two{bottom:40px;inset-inline-end:8%;font-size:1.2rem;animation-delay:1.2s}

/* common bits */
.eyebrow{display:inline-block;font:700 .72rem/1 Inter,Cairo;letter-spacing:.14em;text-transform:uppercase;color:var(--gold-d);background:rgba(217,164,65,.15);padding:7px 12px;border-radius:99px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:13px 26px;border-radius:99px;border:1.5px solid transparent;font:700 .98rem Cairo,Inter;cursor:pointer;transition:.25s}
.btn:hover{transform:translateY(-3px)}
.btn:active{transform:scale(.97)}
.btn-primary{color:var(--gold2);background:linear-gradient(135deg,var(--em2),var(--em));box-shadow:0 14px 26px -14px var(--em)}
.btn-primary:hover{box-shadow:0 18px 30px -12px var(--em2)}
.btn-outline{color:var(--ink);background:transparent;border-color:var(--line)}
.btn-outline:hover{border-color:var(--gold);background:rgba(217,164,65,.1)}
.btn-light{color:var(--em);background:linear-gradient(135deg,var(--gold2),var(--gold));box-shadow:0 14px 28px -12px var(--gold)}
.btn.full{width:100%}
.btn:disabled{opacity:.5;cursor:not-allowed}

.welcome-row{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;margin:0 4px 22px}
.welcome-row h2{font-size:1.7rem}
.connection-pill{display:flex;align-items:center;gap:9px;padding:9px 16px;border-radius:99px;background:var(--card);border:1px solid var(--line);font-weight:600;font-size:.9rem}
.pulse{width:10px;height:10px;border-radius:50%;background:#2fc48d;box-shadow:0 0 0 0 rgba(47,196,141,.6);animation:pulse 2s infinite}

.panel{background:var(--card);backdrop-filter:blur(14px);border:1px solid var(--line);border-radius:var(--r);padding:clamp(20px,3vw,32px);box-shadow:var(--shadow);animation:rise .7s both}
.section-heading{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:12px}
.section-heading h2{font-size:1.55rem;margin-top:8px}
.tag{padding:7px 16px;border-radius:99px;font-weight:700;font-size:.85rem;color:var(--em);background:linear-gradient(135deg,var(--gold2),var(--gold))}

/* progress */
.progress-meta{display:flex;justify-content:space-between;align-items:baseline;margin:20px 0 10px}
.progress-meta strong{font-size:1.15rem}
.progress-meta span{font:800 1.9rem Inter;color:var(--gold-d)}
.progress-track{height:16px;border-radius:99px;background:rgba(18,63,53,.12);overflow:hidden;box-shadow:inset 0 2px 4px rgba(0,0,0,.12)}
.progress-fill{height:100%;width:0;border-radius:99px;transition:width 1s cubic-bezier(.2,.8,.2,1);
  background:linear-gradient(90deg,var(--em2),var(--gold),var(--gold2),var(--gold));background-size:200% 100%;animation:shimmer 3s linear infinite}

/* today */
.today-card{margin-top:24px;padding:22px;border-radius:22px;background:linear-gradient(160deg,rgba(18,63,53,.07),rgba(217,164,65,.1));border:1px solid var(--line)}
.today-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
.today-top h3{font-size:1.4rem}
.date-chip{padding:6px 14px;border-radius:12px;font:700 .85rem Inter;color:var(--gold2);background:var(--em)}
.partner-tasks{display:grid;gap:12px}
.task-row{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 16px;border-radius:18px;background:var(--card);border:1px solid var(--line);transition:.25s}
.task-row:hover{transform:translateX(-4px);border-color:var(--gold)}
[dir="ltr"] .task-row:hover{transform:translateX(4px)}
.task-person{display:flex;align-items:center;gap:12px}
.task-person b{display:block}
.task-person small{color:var(--muted);font-size:.82rem}
.person-icon{width:46px;height:46px;border-radius:16px;display:grid;place-items:center;font-weight:800;font-size:1.1rem;color:#fff;background:linear-gradient(135deg,var(--em2),var(--em))}
.person-icon.second{color:var(--em);background:linear-gradient(135deg,var(--gold2),var(--gold))}
.check-btn{width:48px;height:48px;border-radius:50%;border:2px solid var(--line);background:transparent;color:transparent;font-size:1.3rem;font-weight:800;cursor:pointer;transition:.3s}
.check-btn:not(:disabled):hover{border-color:var(--gold);color:var(--gold)}
.check-btn.done{border-color:transparent!important;color:var(--em)!important;background:linear-gradient(135deg,var(--gold2),var(--gold))!important;box-shadow:0 0 0 6px rgba(217,164,65,.2);transform:scale(1.05)}
.check-btn:disabled{opacity:.4;cursor:not-allowed}
.hint{margin-top:14px;font-size:.88rem;color:var(--muted)}
.section-actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:22px}

/* habits */
.habit-grid{display:grid;gap:12px;margin-top:8px}
.habit{display:flex;align-items:center;gap:14px;padding:14px 16px;border-radius:20px;background:var(--card);border:1px solid var(--line);transition:.25s}
.habit:hover{transform:translateY(-3px);box-shadow:var(--shadow)}
.habit>div{flex:1}
.habit b{display:block}
.habit small{color:var(--muted)}
.habit-icon{width:48px;height:48px;border-radius:16px;display:grid;place-items:center;font-size:1.4rem;color:var(--gold2);background:linear-gradient(135deg,var(--em2),var(--em))}
.mini-check{width:38px;height:38px;border-radius:50%;border:1.5px dashed var(--gold);background:transparent;color:var(--gold-d);font-size:1.1rem;font-weight:800;cursor:pointer;transition:.25s}
.mini-check:hover{background:rgba(217,164,65,.18)}
.mini-check[data-on="1"]{border-style:solid;border-color:transparent;color:var(--em);background:linear-gradient(135deg,var(--gold2),var(--gold))}

/* side column */
.partner-panel{text-align:center}
.partner-avatars{display:flex;justify-content:center;align-items:center;margin:18px 0}
.partner-avatars span{width:68px;height:68px;border-radius:50%;display:grid;place-items:center;font:800 1.6rem Cairo;color:#fff;background:linear-gradient(135deg,var(--em2),var(--em));border:4px solid var(--bg);box-shadow:var(--shadow)}
.partner-avatars .avatar-alt{color:var(--em);background:linear-gradient(135deg,var(--gold2),var(--gold))}
.partner-avatars i{z-index:2;margin:0 -10px;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;color:var(--em);background:var(--gold2);border:3px solid var(--bg)}
.partner-panel .muted{margin-bottom:16px;font-size:.92rem}
.code-area{margin-top:18px;padding:14px;border-radius:18px;border:1.5px dashed var(--gold);background:rgba(217,164,65,.08)}
.code-area small{color:var(--muted)}
.code-area div{display:flex;justify-content:center;align-items:center;gap:10px;margin-top:4px}
.code-area strong{font:700 1.15rem Inter;letter-spacing:.1em}
.code-area button{border:0;background:var(--em);color:var(--gold2);width:34px;height:34px;border-radius:10px;cursor:pointer}
.quote-card{position:relative;overflow:hidden;padding:30px 26px;border-radius:var(--r);color:#fff;box-shadow:var(--shadow);
  background:linear-gradient(145deg,#1f7a5c,#0d332a)}
.quote-card>span{position:absolute;top:-10px;inset-inline-end:14px;font-size:7rem;line-height:1;color:rgba(243,213,138,.25)}
.quote-card p{position:relative;font-size:1.2rem;font-weight:600;line-height:1.9}
.quote-card small{display:block;margin-top:12px;color:var(--gold2)}
.stats-panel{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.stats-panel h3{grid-column:1/-1;font-size:1.1rem}
.stat{text-align:center;padding:16px 8px;border-radius:18px;background:linear-gradient(160deg,rgba(18,63,53,.08),rgba(217,164,65,.14));border:1px solid var(--line)}
.stat b{display:block;font:800 2.4rem/1.1 Inter;color:var(--gold-d)}
.stat span{font-size:.84rem;color:var(--muted)}

/* setup */
.setup-panel{margin-top:24px}
.plan-picker{display:grid;gap:8px;margin:18px 0}
.plan-picker label,.modal-card label{font-weight:700;font-size:.9rem}
select,input{width:100%;padding:13px 16px;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink);font:500 1rem Cairo,Inter;transition:.25s}
select:focus,input:focus{outline:0;border-color:var(--gold);box-shadow:0 0 0 4px rgba(217,164,65,.2)}
.setup-actions,.modal-actions{display:flex;gap:12px;flex-wrap:wrap}

/* dialogs */
dialog.modal{border:0;padding:0;background:transparent;color:var(--ink);width:min(440px,92vw);margin:auto;overflow:visible}
dialog.modal::backdrop{background:rgba(5,20,15,.6);backdrop-filter:blur(8px)}
.modal-card{position:relative;display:grid;gap:10px;padding:32px 26px 26px;border-radius:30px;background:var(--bg);border:1px solid var(--gold);
  box-shadow:0 30px 80px -20px rgba(0,0,0,.6);animation:pop .35s cubic-bezier(.2,1.2,.3,1)}
.modal-card::before{content:"";position:absolute;inset:8px;border-radius:24px;border:1px dashed var(--line);pointer-events:none}
.modal-card h2{font-size:1.5rem}
.close{position:absolute;top:14px;inset-inline-end:14px;width:36px;height:36px;border-radius:50%;border:0;background:var(--card);color:var(--ink);font-size:1.4rem;cursor:pointer;z-index:2}
.close:hover{background:var(--gold);color:var(--em)}

footer{display:flex;flex-direction:column;align-items:center;gap:4px;padding:34px 16px 44px;color:var(--muted);text-align:center;border-top:1px solid var(--line)}
footer b{color:var(--ink);font-size:1.1rem}

/* motion */
@keyframes float{50%{transform:translateY(-14px)}}
@keyframes twinkle{50%{opacity:.25;transform:scale(.7) rotate(25deg)}}
@keyframes pulse{70%{box-shadow:0 0 0 10px rgba(47,196,141,0)}100%{box-shadow:0 0 0 0 rgba(47,196,141,0)}}
@keyframes shimmer{to{background-position:200% 0}}
@keyframes rise{from{opacity:0;transform:translateY(24px)}}
@keyframes pop{from{opacity:0;transform:scale(.85) translateY(20px)}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}

/* responsive */
@media (max-width:900px){
  .grid-layout{grid-template-columns:1fr}
  .side-column{position:static}
  .desktop-nav{display:none}
  .hero{grid-template-columns:1fr;text-align:center}
  .hero p{margin-inline:auto}
  .hero-art{height:200px;order:-1}
  .arch{height:190px;width:150px}
  .moon{font-size:4.6rem}
}
@media (max-width:520px){
  .section-actions .btn,.setup-actions .btn{flex:1 1 100%}
  .task-person small{font-size:.76rem}
}
'@

[System.IO.File]::WriteAllText($cssFile, $css, (New-Object System.Text.UTF8Encoding($false)))
Write-Host "`nNew SABILI design installed: $cssFile" -ForegroundColor Green
Write-Host "Refresh the browser with Ctrl + F5." -ForegroundColor Cyan
Write-Host "To go back: Copy-Item css\style.backup.css css\style.css -Force"
