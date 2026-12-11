@echo off
cd /d "%~dp0"
echo Starting site at http://localhost:5173
call npm run dev
pause
