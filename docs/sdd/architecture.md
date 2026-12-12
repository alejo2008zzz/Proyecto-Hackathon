# Arquitectura propuesta

## Capas

1. **Presentación:** React + Vite. Muestra pantallas, formularios, filtros y resultados.
2. **API / aplicación:** Express + TypeScript. Expone endpoints REST, autentica usuarios y valida solicitudes.
3. **Negocio:** reglas de vinculación, clasificación, historial, confirmación de gestiones y vencimientos.
4. **Persistencia:** PostgreSQL 14 mediante `pg`; consultas parametrizadas y transacciones.

## Flujo

`React → HTTP/JSON → Express middleware → rutas/validación → PostgreSQL → JSON → React`.

## Decisiones

- **ADR-001 — PostgreSQL:** se conserva PostgreSQL porque la entrega y el esquema inicial del proyecto lo establecen.
- **ADR-002 — REST/JSON:** contrato explícito para desacoplar frontend y backend.
- **ADR-003 — JWT:** token Bearer para rutas privadas; contraseñas con bcrypt.
- **ADR-004 — SDD:** los requisitos y criterios de aceptación preceden al código y son fuente de trazabilidad.
- **ADR-005 — Comunicaciones manuales:** SectorLink registra y confirma gestiones, pero no envía correos ni realiza llamadas automáticamente, conforme a las reglas de negocio.

## Estado real de integración

El backend y el esquema SQL se han incorporado. El frontend recibido conserva su modo de demostración con `localStorage`; sus servicios de API estaban vacíos en el ZIP original. Por eso la integración completa de las pantallas React con la API queda registrada como trabajo pendiente en el roadmap. No se afirma que el frontend ya consuma la base de datos.
