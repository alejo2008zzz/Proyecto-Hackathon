# SectorLink — RETO B SENA

Sistema de Gestión de Vinculación de Organizaciones para Mesas Sectoriales.

Esta versión conserva el frontend React recibido e incorpora un backend REST con Express/TypeScript y una base de datos **PostgreSQL**. La documentación de desarrollo se organiza bajo **SDD (Specification-Driven Development / desarrollo guiado por especificaciones)**.

## Estructura

- `frontend/`: interfaz React + Vite.
- `backend/`: API REST, autenticación JWT, validaciones y acceso a PostgreSQL.
- `backend/database/`: esquema y datos iniciales de la base de datos.
- `docs/sdd/`: especificación del producto, criterios de aceptación, contratos, arquitectura, roadmap y matriz de verificación.

## Requisitos

- Node.js 20 LTS o superior.
- PostgreSQL instalado y en ejecución.
- pgAdmin 4 recomendado para administrar la base de datos y ejecutar los scripts SQL.

## Instalación inicial

1. Inicia el servicio de PostgreSQL y abre pgAdmin 4.
2. Crea una base de datos llamada `sectorlink`.
3. Abre **Query Tool** sobre la base de datos `sectorlink` y ejecuta `backend/database/schema.sql`. Después ejecuta `backend/database/seed.sql` para insertar los datos iniciales de las mesas sectoriales.
4. Copia `backend/.env.example` como `backend/.env` y configura `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` y `JWT_SECRET` (mínimo 32 caracteres).
5. Desde esta carpeta raíz instala las dependencias:

```powershell
npm install
```

6. Inicia frontend y backend juntos:

```powershell
npm run dev
```

Frontend: `http://localhost:5173`  
API health: `http://localhost:4000/api/health`  
API base: `http://localhost:4000/api/v1`

También puedes iniciar por separado: `npm run dev:api` y `npm run dev:web`.

## Estado de implementación

El backend utiliza PostgreSQL y los scripts de base de datos se encuentran en `backend/database/`. Ejecuta y valida la aplicación en el computador donde está instalado PostgreSQL. Consulta `docs/sdd/tests/verification-matrix.md` para distinguir las funcionalidades implementadas de las pruebas que aún deben validarse.

## SDD — cómo continuar el proyecto

Antes de programar una mejora, revisa `docs/sdd/README.md`. Cada historia debe tener especificación, criterios Given/When/Then, contrato actualizado, tareas, pruebas y evidencia. La matriz `docs/sdd/tests/verification-matrix.md` diferencia código generado de pruebas realmente aprobadas.

## Seguridad

No compartas el archivo `backend/.env`, contraseñas ni tokens. Asegúrate de que `.env` esté incluido en `.gitignore` y no se suba a GitHub. Las cuentas creadas por registro público reciben rol `GESTOR`; no se permite escoger el rol privilegiado desde el formulario de registro. El administrador técnico se asigna manualmente desde pgAdmin después de verificar la cuenta.

## Nota funcional

SectorLink registra borradores y gestiones confirmadas. No envía correos ni realiza llamadas automáticamente, de acuerdo con las reglas de negocio del documento del reto.
