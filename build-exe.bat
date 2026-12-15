@echo off
echo =======================================================
echo   KingTube Desktop - Building Release .exe Installer
echo   By Pangeran Pramuka Dev
echo =======================================================
echo.
cd /d "%~dp0"
echo Running pnpm tauri build...
call pnpm tauri build
echo.
echo =======================================================
echo Build complete! Your installer .exe is located at:
echo src-tauri\target\release\bundle\nsis\KingTube_0.1.0-beta4_x64-setup.exe
echo =======================================================
pause
