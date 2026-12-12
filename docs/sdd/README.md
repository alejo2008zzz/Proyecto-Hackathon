# SectorLink bajo SDD (Specification-Driven Development)

## Qué significa SDD en este proyecto

SDD significa **desarrollo guiado por especificaciones**. La especificación funcional y técnica es la referencia principal del trabajo. No se inicia una función solo porque “parece necesaria”: primero se define su comportamiento, reglas, contrato, criterios verificables y pruebas; después se implementa y se comprueba contra esos artefactos.

## Ciclo obligatorio por cada cambio

1. **Especificar:** crear o actualizar una especificación en `specs/` con propósito, actores, entradas, salidas, reglas y excepciones.
2. **Acordar criterios:** escribir escenarios verificables (Given/When/Then) y relacionarlos con RF/RNF y reglas de negocio.
3. **Diseñar contrato:** actualizar `contracts/api-contract.md`, modelo de datos o interfaz si aplica.
4. **Planificar:** dividir el cambio en tareas pequeñas en `plans/roadmap.md`.
5. **Implementar:** desarrollar únicamente el alcance aprobado en la especificación.
6. **Verificar:** ejecutar pruebas automatizadas y pruebas manuales; registrar evidencia en `tests/verification-matrix.md`.
7. **Actualizar:** si cambia una regla, actualizar primero la especificación y después código, contrato y pruebas.

## Regla de trazabilidad

Toda función debe poder recorrerse en ambos sentidos:

`RF/RNF → regla de negocio → criterio de aceptación → endpoint/pantalla → prueba → evidencia`.

Una tarea no se considera terminada si falta un criterio de aceptación o su prueba. No se debe marcar como implementada una función que solo tenga una pantalla de demostración.

## Estructura

- `specs/product-spec.md`: alcance, actores, requisitos y reglas del documento base.
- `specs/acceptance-criteria.md`: criterios comprobables por requisito.
- `contracts/api-contract.md`: rutas, autenticación, payloads y respuestas.
- `plans/roadmap.md`: etapas y tareas.
- `tests/verification-matrix.md`: trazabilidad y estado de verificación.
- `architecture.md`: arquitectura propuesta y decisiones.

## Flujo de trabajo Git recomendado

- `main`: versión estable y demostrable.
- `develop`: integración de funcionalidades aprobadas.
- `feat/RF-01-registro-organizaciones`: una rama por requisito o grupo pequeño.
- Commits sugeridos: `spec(RF-01): define criterios de registro`, `feat(RF-01): implementa registro`, `test(RF-01): verifica validación de contacto`.
- Antes de integrar: criterios revisados, pruebas ejecutadas, documentación sincronizada y revisión de otro integrante.

## Roles del equipo (según documentación del reto)

- Facilitador de Mesa Sectorial: registro, borradores de comunicación y programación de seguimientos.
- Gestor sectorial: registro de comunicaciones y actualización de información.
- Metodólogo: clasificación por ámbito y pertinencia.
- Coordinador de Mesa Sectorial: consulta de indicadores y reportes.

Para soporte técnico se define además `ADMIN`, que administra cuentas y permisos; no sustituye los cuatro actores del proceso.
