@echo off
where node >nul 2>nul || (echo [ERROR] Node.js not found. Install the LTS version from https://nodejs.org then re-run. & pause & exit /b 1)
cd /d "%~dp0"
if not exist .env copy .env.example .env >nul
call npm install || (echo [ERROR] npm install failed & pause & exit /b 1)
echo Setup complete. Run run.bat to start.
pause
