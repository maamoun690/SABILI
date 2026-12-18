# SABILI - groups upgrade (creator chooses 2-30 people and hizb per day)
# Run inside the SABILI folder:
#   powershell -ExecutionPolicy Bypass -File .\setup-groups.ps1

$ErrorActionPreference = "Stop"
$root = (Get-Location).Path
if (-not (Test-Path (Join-Path $root "index.html"))) { throw "Open PowerShell inside your SABILI folder first." }

# 1) Backup the old app.js (the new one is copied by you into js\app.js)
$app = Join-Path $root "js\app.js"
if (Test-Path $app) { Copy-Item $app (Join-Path $root "js\app.pairs.backup.js") -Force; Write-Host "Old app.js saved as js\app.pairs.backup.js" -ForegroundColor Yellow }

# 2) Add the group styles to css\style.css (only once)
$cssFile = Join-Path $root "css\style.css"
if (-not (Select-String -Path $cssFile -Pattern "SABILI groups" -Quiet)) {
$css = @'

/* SABILI groups */
.member-card{display:grid;gap:10px;padding:14px 16px;border-radius:20px;background:var(--card);border:1px solid var(--line);transition:.25s}
.member-card:hover{border-color:var(--gold);transform:translateY(-2px)}
.hizb-grid{display:flex;flex-wrap:wrap;gap:6px}
.hizb-chip{min-width:40px;height:36px;padding:0 10px;border-radius:12px;border:1.5px solid var(--line);background:transparent;color:var(--ink);font:700 .84rem Inter,Cairo;cursor:pointer;transition:.2s}
.hizb-chip:not(:disabled):hover{border-color:var(--gold);transform:translateY(-2px)}
.hizb-chip:disabled{cursor:default;opacity:.7}
.hizb-chip.done{color:var(--em);border-color:transparent;background:linear-gradient(135deg,var(--gold2),var(--gold));box-shadow:0 6px 14px -8px var(--gold)}
.section-actions .btn[hidden]{display:none}
'@
Add-Content -Path $cssFile -Value $css -Encoding UTF8
Write-Host "Group styles added to css\style.css" -ForegroundColor Green
}

# 3) New Firestore rules for groups
$rulesFile = Join-Path $root "firestore.rules"
if (Test-Path $rulesFile) { Copy-Item $rulesFile (Join-Path $root "firestore.rules.backup") -Force }
$rules = @'
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }

    match /groups/{code} {
      allow read: if request.auth != null;

      allow create: if request.auth != null
        && request.resource.data.owner == request.auth.uid
        && request.resource.data.members == [request.auth.uid]
        && request.resource.data.capacity is int
        && request.resource.data.capacity >= 2 && request.resource.data.capacity <= 30
        && request.resource.data.perDay is int
        && request.resource.data.perDay >= 1 && request.resource.data.perDay <= 3;

      allow update: if request.auth != null && (
        // owner: start the khatma, only when the group is full
        (request.auth.uid == resource.data.owner
          && resource.data.members.size() == resource.data.capacity
          && request.resource.data.diff(resource.data).affectedKeys()
               .hasOnly(['started','startDate']))
        // members: tick or untick hizb
        || (request.auth.uid in resource.data.members
          && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['done']))
        // join: before start, until the chosen capacity is reached
        || (!resource.data.started
          && resource.data.members.size() < resource.data.capacity
          && request.auth.uid in request.resource.data.members
          && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['members','names']))
      );
    }
  }
}
'@
[System.IO.File]::WriteAllText($rulesFile, $rules, (New-Object System.Text.UTF8Encoding($false)))
Write-Host "New rules written to firestore.rules (publish them in Firebase Console)" -ForegroundColor Green
Write-Host "`nNow copy the new app.js into the js folder, then refresh with Ctrl + F5." -ForegroundColor Cyan
