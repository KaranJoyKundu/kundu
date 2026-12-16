# Kundu.tech redesign handoff

This bundle contains the uploaded boss redesign assets and a PowerShell helper.

## GitHub / PR
- Repository: https://github.com/KaranJoyKundu/kundu
- Preview branch: `feat/boss-redesign-preview-2026-12-17`
- PR: https://github.com/KaranJoyKundu/kundu/pull/1

## Get the full project ZIP on Windows
1. Install Git for Windows and Node.js 24.x.
2. Open PowerShell.
3. Run:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
& "$HOME\Downloads\kundu-redesign-handoff\Get-Full-Project-And-Push.ps1"
```

The script clones/updates the preview branch, runs `npm ci` and `npm run build`, then creates `kundu-tech-full-source.zip` on your Desktop. It excludes `.git`, `node_modules`, `.next`, `.vercel`, and coverage output so the ZIP is portable.

## Push additional edits
From the repository folder:

```powershell
git add -A
git commit -m "Describe your changes"
git push origin feat/boss-redesign-preview-2026-12-17
```

Do not push this preview branch to `main` until the preview is reviewed and accepted.

## Scope
The uploaded patch is a portfolio visual redesign (animated circuit background + dark styling). It does not itself migrate Kundu Electronics routes under `/shop`. The shop-repository safety branch is separate:
`backup/main-before-kundu-shop-migration-2026-12-17`.
