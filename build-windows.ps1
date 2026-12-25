$ErrorActionPreference = 'Stop'
$env:GOOS = 'windows'
$env:GOARCH = 'amd64'
$env:CGO_ENABLED = '0'
New-Item -ItemType Directory -Force -Path 'dist', 'installer/payload' | Out-Null
if (!(Test-Path 'icon_windows_amd64.syso') -or !(Test-Path 'installer/icon_windows_amd64.syso')) {
    python tools/make_windows_icon_resource.py assets/NForge.ico icon_windows_amd64.syso
    python tools/make_windows_icon_resource.py assets/NForge.ico installer/icon_windows_amd64.syso
}
Copy-Item 'assets/NForge.ico' 'installer/payload/NForge.ico' -Force
Write-Host 'Running source tests...'
if (Get-Command node -ErrorAction SilentlyContinue) { node --test tests/board-selection.test.cjs } else { Write-Warning 'Node.js not found; JavaScript unit tests were skipped.' }
Remove-Item Env:GOOS -ErrorAction SilentlyContinue
Remove-Item Env:GOARCH -ErrorAction SilentlyContinue
go test ./...
$env:GOOS = 'windows'
$env:GOARCH = 'amd64'
Write-Host 'Building N Forge desktop application (Windows x64)...'
go build -trimpath -ldflags '-s -w -H windowsgui' -o 'dist/NForge.exe' .
Copy-Item 'dist/NForge.exe' 'installer/payload/NForge.exe' -Force
Write-Host 'Building the N Forge setup wizard (Windows x64)...'
go build -trimpath -ldflags '-s -w -H windowsgui' -o 'dist/NForge-Setup.exe' ./installer
Write-Host 'Build complete: dist/NForge.exe and dist/NForge-Setup.exe'
