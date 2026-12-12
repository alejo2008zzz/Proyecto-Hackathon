# Roadmap SDD y tareas

| Etapa | Tareas | Resultado esperado | Estado |
|---|---|---|---|
| 0. Especificación | Revisar RF/RNF, actores, estados, reglas y criterios | Especificación base versionada | Preparado; validar con el instructor/equipo |
| 1. Persistencia | Crear PostgreSQL, tablas, claves, índices y datos semilla | Base `sectorlink` creada | SQL generado; pendiente ejecutar en el equipo |
| 2. API base | Configurar Express, variables, conexión, errores y health check | API inicia y conecta a PostgreSQL | Código generado; pendiente instalación y prueba local |
| 3. Seguridad | Registro, login, JWT, roles y validaciones | Acceso controlado | Código generado; pendiente pruebas locales |
| 4. Organizaciones | CRUD, contacto principal, duplicados, clasificación y estados | RF-01 a RF-04, RF-09 | Código generado; pendiente pruebas de aceptación |
| 5. Gestiones | Borradores, comunicaciones, confirmación e historial | RF-05 a RF-08 | Código generado; pendiente pruebas de aceptación |
| 6. Seguimientos | Programación, vencidos y cierre con resultado | RF-10 y RF-11 | Código generado; pendiente pruebas de aceptación |
| 7. Reportes | Indicadores y filtros | RF-12 | Código generado; pendiente validar filtros y exportación desde UI |
| 8. Integración frontend | Reemplazar localStorage por servicios API; adaptar login, registro, perfil y módulos | React conectado a API real | Pendiente |
| 9. Verificación | Pruebas unitarias, integración, seguridad, usabilidad y regresión | Matriz de evidencias completa | Pendiente |
| 10. Entrega | Manual técnico/usuario, despliegue, respaldo y demo | Versión candidata | Pendiente |

## Próximas tareas prioritarias

1. Instalar dependencias en la raíz y crear `backend/.env`.
2. Ejecutar `backend/database/schema.sql` y `seed.sql` en pgAdmin.
3. Iniciar ambos servidores y verificar `/api/health`.
4. Probar registro/login y cada endpoint con Thunder Client.
5. Conectar los servicios del frontend al contrato API; no borrar el modo demo hasta pasar las pruebas de integración.
6. Completar la matriz de verificación con fecha, responsable, resultado y evidencia.
