# Contrato API — SectorLink v1

Base URL local: `http://localhost:4000/api/v1`  
Formato: JSON UTF-8. Las rutas privadas requieren `Authorization: Bearer <token>`.

## Convenciones

Éxito: `{ "success": true, "data": ... }`  
Error: `{ "success": false, "message": "..." }` (validaciones pueden incluir `errors`).  
Los identificadores son enteros. Fechas de hora se envían en formato ISO 8601 o `YYYY-MM-DD HH:mm:ss`.

## Autenticación

| Método | Ruta | Acceso | Propósito |
|---|---|---|---|
| POST | `/auth/register` | Público | Crear cuenta; el rol público queda como GESTOR. |
| POST | `/auth/login` | Público | Iniciar sesión y recibir JWT. |
| GET | `/auth/me` | JWT | Consultar usuario autenticado. |

Registro: `{ "nombre":"Nombre Apellido", "correo":"persona@ejemplo.com", "password":"mínimo 8 caracteres" }`.

## Catálogos

| Método | Ruta | Propósito |
|---|---|---|
| GET | `/mesas` | Listar Mesas Sectoriales para los formularios. |

## Organizaciones

| Método | Ruta | Propósito |
|---|---|---|
| GET | `/organizations?q=&estado=&sector=&pais=&mesa=&page=1&limit=10` | Buscar, filtrar y paginar. |
| POST | `/organizations` | Crear organización con contacto principal. |
| GET | `/organizations/:id` | Consultar detalle, contactos e historial. |
| PUT | `/organizations/:id` | Actualizar datos parciales. |
| DELETE | `/organizations/:id` | Eliminar (solo ADMIN). |
| PATCH | `/organizations/:id/status` | Actualizar estado y registrar historial. |
| GET | `/organizations/:id/history` | Consultar historial de estados. |
| GET | `/organizations/:id/contacts` | Listar contactos. |
| POST | `/organizations/:id/contacts` | Agregar contacto. |

Crear organización (campos obligatorios indicados):

```json
{
  "nombre": "Organización Ejemplo S.A.S.",
  "sector": "Tecnologías de la información",
  "ambito": "Desarrollo de software",
  "pais": "Colombia",
  "ciudad": "Bogotá",
  "direccion": "Dirección de ejemplo",
  "tipo_organizacion": "Empresa",
  "mesa_sectorial_id": 1,
  "pertinencia": "Alta",
  "observaciones": "Observación inicial",
  "contacto": {
    "nombre_contacto": "Ana Pérez",
    "cargo": "Coordinadora",
    "correo": "ana@ejemplo.com",
    "telefono": "3000000000"
  }
}
```

Estados permitidos: `Identificada`, `Contactada`, `En seguimiento`, `Vinculada`, `No interesada`.

## Comunicaciones y gestiones

| Método | Ruta | Propósito |
|---|---|---|
| GET | `/communications` | Consultar comunicaciones. |
| POST | `/communications` | Crear borrador o registrar gestión. |
| PATCH | `/communications/:id/confirm` | Confirmar explícitamente que la gestión se realizó. |

La confirmación registra la acción, no transmite correo ni realiza llamadas. Canales: `Telefono`, `Correo`, `Presencial`, `Virtual`, `Otro`. Tipos: `Llamada`, `Correo`, `Reunion`, `Observacion`. Respuesta: `CON_RESPUESTA`, `SIN_RESPUESTA`, `PENDIENTE`.

## Seguimientos

| Método | Ruta | Propósito |
|---|---|---|
| GET | `/followups?estado=Pendiente` | Listar y detectar vencidos. |
| POST | `/followups` | Programar fecha, organización y responsable. |
| PATCH | `/followups/:id/complete` | Cerrar con resultado. |

## Indicadores y reportes

| Método | Ruta | Acceso | Propósito |
|---|---|---|---|
| GET | `/dashboard` | JWT | Indicadores resumidos y organizaciones recientes. |
| GET | `/reports/summary` | ADMIN, METODOLOGO, COORDINADOR | Totales por estado y respuesta. |
| GET | `/reports/organizations?estado=&sector=&pais=&mesa=&desde=&hasta=` | ADMIN, METODOLOGO, COORDINADOR | Listado filtrado exportable desde cliente. |

## Códigos HTTP

- 200: consulta o actualización correcta.
- 201: recurso creado.
- 400: validación o datos incorrectos.
- 401: token ausente, inválido o expirado.
- 403: rol sin autorización.
- 404: recurso inexistente.
- 409: correo duplicado u otro conflicto.
- 500: error interno; no exponer detalles de base de datos al cliente.
