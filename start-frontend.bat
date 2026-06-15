@echo off
cd /d "%~dp0frontend"
if not exist node_modules (
  echo Installing frontend dependencies...
  npm install
)
echo Starting Vite frontend at http://127.0.0.1:15173
npm run dev
pause
