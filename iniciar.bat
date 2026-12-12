@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (echo Instala Node.js 20 LTS o superior y vuelve a ejecutar este archivo.& pause & exit /b 1)
if not exist backend\.env (
  echo Falta backend\.env. Copia backend\.env.example como backend\.env y configura PostgreSQL y JWT_SECRET.
  pause
  exit /b 1
)
if not exist node_modules (
  echo Instalando dependencias...
  npm install
)
echo Iniciando API y frontend...
npm run dev
pause
