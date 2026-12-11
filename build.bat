@echo off
cd /d "%~dp0"
call npm run build || (echo [ERROR] Build failed & pause & exit /b 1)
echo Production build is in the dist folder
pause
