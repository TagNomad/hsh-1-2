@echo off
start "User Management Backend" cmd /k "cd /d ""%~dp0backend"" && mvn spring-boot:run"
start "User Management Frontend" cmd /k "cd /d ""%~dp0frontend"" && if not exist node_modules npm install && npm run dev"
echo Backend:  http://localhost:18080
echo Frontend: http://127.0.0.1:15173
pause
