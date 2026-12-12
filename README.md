# SectorLink — RETO B SENA

Sistema de Gestión de Vinculación de Organizaciones para Mesas Sectoriales.

Esta versión conserva el frontend React recibido e incorpora un backend REST con Express/TypeScript y una base de datos MySQL 8. La documentación de desarrollo se organiza bajo **SDD (Specification-Driven Development / desarrollo guiado por especificaciones)**.

## Estructura

- `frontend/`: interfaz React + Vite.
- `backend/`: API REST, autenticación JWT, validaciones y acceso a MySQL.
- `backend/database/`: esquema y datos iniciales de la base de datos.
- `docs/sdd/`: especificación del producto, criterios de aceptación, contratos, arquitectura, roadmap y matriz de verificación.

## Requisitos

- Node.js 20 LTS o superior.
- MySQL Server 8 en ejecución.
- MySQL Workbench recomendado para ejecutar los scripts SQL.

## Instalación inicial

1. Inicia MySQL Server y abre MySQL Workbench.
2. Si es una **base nueva**, ejecuta `backend/database/schema.sql` y después `backend/database/seed.sql`. Si ya tienes una base `sectorlink` creada con el esquema anterior, realiza primero un respaldo y ejecuta una sola vez `backend/database/migrate_from_original.sql` (no vuelvas a ejecutar el esquema nuevo encima de la base antigua).
3. Copia `backend/.env.example` como `backend/.env` y configura `DB_USER`, `DB_PASSWORD` y `JWT_SECRET` (mínimo 32 caracteres).
4. Desde esta carpeta raíz instala dependencias:

```powershell
npm install
```

5. Inicia frontend y backend juntos:

```powershell
npm run dev
```

Frontend: `http://localhost:5173`  
API health: `http://localhost:4000/api/health`  
API base: `http://localhost:4000/api/v1`

También puedes iniciar por separado: `npm run dev:api` y `npm run dev:web`.

## Estado de implementación

El backend y los scripts de base de datos están generados. Deben ejecutarse en el computador donde está instalado MySQL y validarse con las pruebas de aceptación. El frontend que venía en el ZIP original todavía conserva almacenamiento de demostración con `localStorage`; la conexión completa de sus pantallas a la API está identificada como etapa 8 del roadmap SDD. No se debe interpretar la pantalla demo como datos persistidos en MySQL.

## SDD — cómo continuar el proyecto

Antes de programar una mejora, revisa `docs/sdd/README.md`. Cada historia debe tener especificación, criterios Given/When/Then, contrato actualizado, tareas, pruebas y evidencia. La matriz `docs/sdd/tests/verification-matrix.md` diferencia código generado de pruebas realmente aprobadas.

## Seguridad

No compartas el archivo `backend/.env`, contraseñas ni tokens. Las cuentas creadas por registro público reciben rol `GESTOR`; no se permite escoger el rol privilegiado desde el formulario de registro. El administrador técnico se asigna manualmente desde MySQL después de verificar la cuenta.

## Nota funcional

SectorLink registra borradores y gestiones confirmadas. No envía correos ni realiza llamadas automáticamente, de acuerdo con las reglas de negocio del documento del reto.
