# SABILI project setup for Windows PowerShell
# Put sabili-website.zip in the same folder as this script, then run:
# powershell -ExecutionPolicy Bypass -File .\setup-sabili.ps1

$ErrorActionPreference = "Stop"
$Zip = Join-Path $PSScriptRoot "sabili-website.zip"
$Destination = Join-Path $PSScriptRoot "sabili"

if (-not (Test-Path $Zip)) {
    throw "Cannot find sabili-website.zip. Download it and place it beside this script."
}

if (Test-Path $Destination) {
    $answer = Read-Host "The folder '$Destination' already exists. Replace it? (y/n)"
    if ($answer -ne "y") { Write-Host "Cancelled."; exit }
    Remove-Item $Destination -Recurse -Force
}

Expand-Archive -Path $Zip -DestinationPath $PSScriptRoot -Force
Set-Location $Destination

Write-Host "`nSABILI project created successfully." -ForegroundColor Green
Write-Host "Project folder: $Destination"
Write-Host "`nNext steps:"
Write-Host "1. Open js\firebase-config.js and add your Firebase Web App configuration."
Write-Host "2. Publish firestore.rules in Firebase Console."
Write-Host "3. Open this folder in VS Code: code ."
Write-Host "4. Run with VS Code Live Server."
Write-Host "5. Create a GitHub repository and push the project."
Write-Host "6. Enable GitHub Pages: Settings > Pages > Deploy from branch > main > /(root)."
if (Get-Command code -ErrorAction SilentlyContinue) {
    $open = Read-Host "`nOpen the project in VS Code now? (y/n)"
    if ($open -eq "y") { code . }
}
