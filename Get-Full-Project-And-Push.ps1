$ErrorActionPreference = "Stop"

$RepoUrl = "https://github.com/KaranJoyKundu/kundu.git"
$Branch = "feat/boss-redesign-preview-2026-12-17"
$RepoRoot = Join-Path $HOME "source\kundu-tech"
$DesktopZip = Join-Path ([Environment]::GetFolderPath("Desktop")) "kundu-tech-full-source.zip"
$Stage = Join-Path $env:TEMP "kundu-tech-zip-stage"

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    throw "Git is not installed. Install Git for Windows first."
}
if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
    throw "Node.js/npm is not installed. Install Node.js 24.x first."
}

if (-not (Test-Path (Join-Path $RepoRoot ".git"))) {
    New-Item -ItemType Directory -Force -Path (Split-Path $RepoRoot) | Out-Null
    git clone --branch $Branch $RepoUrl $RepoRoot
} else {
    Set-Location $RepoRoot
    git fetch origin
    git checkout $Branch
    git pull --ff-only origin $Branch
}

Set-Location $RepoRoot

Write-Host "`nInstalling dependencies..." -ForegroundColor Cyan
npm ci

Write-Host "`nRunning production build..." -ForegroundColor Cyan
npm run build

Write-Host "`nPreparing a clean full-source ZIP (excluding Git metadata and generated dependencies)..." -ForegroundColor Cyan
if (Test-Path $Stage) { Remove-Item $Stage -Recurse -Force }
New-Item -ItemType Directory -Force -Path $Stage | Out-Null

robocopy $RepoRoot $Stage /E /XD .git node_modules .next .vercel coverage /XF *.log | Out-Null
$RobocopyCode = $LASTEXITCODE
if ($RobocopyCode -ge 8) { throw "robocopy failed with exit code $RobocopyCode" }

if (Test-Path $DesktopZip) { Remove-Item $DesktopZip -Force }
Compress-Archive -Path (Join-Path $Stage "*") -DestinationPath $DesktopZip -CompressionLevel Optimal

Write-Host "`nFull project ZIP created:" -ForegroundColor Green
Write-Host $DesktopZip

Write-Host "`nTo commit and push any additional local changes to the preview branch:" -ForegroundColor Cyan
Write-Host 'git add -A'
Write-Host 'git commit -m "Describe your changes"'
Write-Host "git push origin $Branch"

Write-Host "`nCurrent branch and working tree:" -ForegroundColor Cyan
git status --short --branch
