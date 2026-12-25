$ErrorActionPreference = 'Stop'
$RepoUrl = 'https://github.com/rezorezoreza905-arch/N-Forge.2.git'
$Tag = 'v2.0.9'

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    throw 'Git is required. Install Git for Windows, then run this script again.'
}

if (Test-Path '.git') {
    throw 'This folder already contains a .git directory. Use a clean extraction of the source ZIP.'
}

Write-Host 'Preparing N Forge 2.0.9 repository...' -ForegroundColor Cyan
git init
git branch -M main
if (-not (git config user.name)) { git config user.name 'N Forge Release Publisher' }
if (-not (git config user.email)) { git config user.email 'nforge-release@users.noreply.github.com' }
git add -A
git commit -m 'Initial release: N Forge 2.0.9'

$existing = git remote 2>$null
if ($existing -contains 'origin') { git remote remove origin }
git remote add origin $RepoUrl

Write-Host 'Pushing source to the separate N-Forge.2 repository...' -ForegroundColor Cyan
git push -u origin main

Write-Host "Creating release tag $Tag ..."
git tag -a $Tag -m 'N Forge 2.0.9'
git push origin $Tag

Write-Host 'Done. GitHub Actions will build the Windows release and attach it to the GitHub Release.' -ForegroundColor Green
Write-Host 'Repository: https://github.com/rezorezoreza905-arch/N-Forge.2'
