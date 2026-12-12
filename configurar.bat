@echo off
cd /d "%~dp0"
echo ==================================================
echo SECTORLINK - CONFIGURACION
echo ==================================================
echo 1. Instala PostgreSQL y abre pgAdmin.
echo 2. Crea una base de datos llamada sectorlink.
echo 3. En pgAdmin ejecuta backend\database\schema.sql sobre sectorlink.
echo 4. Ejecuta backend\database\seed.sql.
echo 5. Copia backend\.env.example como backend\.env.
echo 6. Configura DB_PASSWORD y JWT_SECRET en backend\.env.
echo 7. Ejecuta npm install desde esta carpeta.
echo 8. Ejecuta iniciar.bat.
echo.
echo Consulta docs\sdd\README.md para la documentacion SDD.
pause
