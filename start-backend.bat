@echo off
cd /d "%~dp0backend"
echo Starting Spring Boot backend at http://localhost:18080
mvn spring-boot:run
pause
