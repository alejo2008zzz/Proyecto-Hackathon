# Matriz de trazabilidad y verificación

| Requisito | Criterio | Componente backend | Prueba necesaria | Estado |
|---|---|---|---|---|
| RF-01 | AC-01 | POST `/organizations` | Crear organización y verificar fila + contacto | Implementación generada; ejecución pendiente |
| RF-02 | AC-02, AC-03 | Zod + búsqueda duplicados | Sin nombre/contacto; mismo nombre y país | Implementación generada; ejecución pendiente |
| RF-03 | AC-04 | `organizaciones` | Guardar tipo, ámbito y mesa | Implementación generada; ejecución pendiente |
| RF-04 | AC-04 | `organizaciones.pertinencia` | Guardar Alta/Media/Baja | Implementación generada; ejecución pendiente |
| RF-05 | AC-05 | POST `/communications` | Crear borrador y comprobar `enviado=0` | Implementación generada; ejecución pendiente |
| RF-06, RF-07 | AC-06 | POST y PATCH `/communications` | Confirmar y verificar fecha/canal/responsable | Implementación generada; ejecución pendiente |
| RF-08 | AC-07 | historial / comunicaciones | Crear gestiones sucesivas y comprobar conservación | Implementación generada; ejecución pendiente |
| RF-09 | AC-08 | PATCH `/organizations/:id/status` | Cambiar estado y comprobar historial | Implementación generada; ejecución pendiente |
| RF-10 | AC-09 | POST `/followups` | Programar fecha y responsable | Implementación generada; ejecución pendiente |
| RF-11 | AC-10, AC-11 | GET/PATCH `/followups` | Vencido y cierre con resultado | Implementación generada; ejecución pendiente |
| RF-12 | AC-12 | `/reports/*` | Filtros y totales comparados con SQL | Implementación generada; ejecución pendiente |
| RNF-01 | Usabilidad | Frontend | Prueba con usuarios y revisión de mensajes | Pendiente |
| RNF-02 | Seguridad | Auth/JWT/roles | Token ausente, expirado y rol no permitido | Código generado; pruebas pendientes |
| RNF-03 | Integridad | SQL/transacciones | Claves foráneas, datos inválidos y rollback | Código generado; pruebas pendientes |
| RNF-04 | Rendimiento | Consultas SQL | Medir tiempos con volumen de datos acordado | Pendiente |
| RNF-05 | Disponibilidad | Servidores/BD | Reinicio y comprobación de salud | Pendiente |
| RNF-06 | Mantenimiento | Estructura/SDD | Revisión de modularidad y trazabilidad | Preparado; revisión pendiente |

**Importante:** “Implementación generada” no significa “prueba aprobada”. Cambiar a **Aprobado** solo después de ejecutar y guardar evidencia real.
