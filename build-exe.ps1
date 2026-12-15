Write-Host "=======================================================" -ForegroundColor Gold
Write-Host "  KingTube Desktop - Building Release .exe Installer" -ForegroundColor Cyan
Write-Host "  By Pangeran Pramuka Dev" -ForegroundColor Green
Write-Host "=======================================================" -ForegroundColor Gold
Write-Host ""

$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Definition
Set-Location $scriptPath

Write-Host "Running pnpm tauri build..." -ForegroundColor Yellow
pnpm tauri build

Write-Host ""
Write-Host "=======================================================" -ForegroundColor Gold
Write-Host "Build complete! Your installer .exe is located at:" -ForegroundColor Green
Write-Host "src-tauri\target\release\bundle\nsis\KingTube_0.1.0-beta4_x64-setup.exe" -ForegroundColor White
Write-Host "=======================================================" -ForegroundColor Gold
