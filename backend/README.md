# Backend SectorLink

API REST construida con Node.js, Express, TypeScript y PostgreSQL. El backend registra organizaciones, contactos, comunicaciones, seguimientos y reportes. No envía correos ni realiza llamadas automáticamente.

## Configuración

1. Instala PostgreSQL y asegúrate de que el servicio esté iniciado.
2. En pgAdmin crea una base de datos llamada `sectorlink`.
3. Abre Query Tool sobre esa base y ejecuta `database/schema.sql`; después ejecuta `database/seed.sql`.
4. Copia `.env.example` como `.env` dentro de `backend` y configura la contraseña de PostgreSQL y un `JWT_SECRET` de mínimo 32 caracteres.
5. Desde la carpeta raíz ejecuta `npm install`.
6. Inicia el proyecto con `npm run dev`.

API: `http://localhost:4000/api/v1`  
Comprobación: `http://localhost:4000/api/health`

## Variables de entorno

`DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD` y `DB_NAME` configuran PostgreSQL. No compartas el archivo `.env` ni subas tus credenciales al repositorio.

## Usuario administrador

El registro público crea usuarios con rol `GESTOR`. Para asignar el rol `ADMIN`, hazlo manualmente en pgAdmin después de verificar la cuenta:

```sql
UPDATE usuarios SET rol = 'ADMIN' WHERE correo = 'tu_correo@ejemplo.com';
```

## Endpoints principales

- `POST /auth/register`, `POST /auth/login`, `GET /auth/me`
- `GET|POST /organizations`, `GET|PUT|DELETE /organizations/:id`
- `PATCH /organizations/:id/status`, `GET /organizations/:id/history`
- `GET|POST /organizations/:id/contacts`
- `GET|POST /communications`, `PATCH /communications/:id/confirm`
- `GET|POST /followups`, `PATCH /followups/:id/complete`
- `GET /dashboard`, `GET /reports/summary`, `GET /reports/organizations`

Las rutas privadas requieren `Authorization: Bearer <token>`.
