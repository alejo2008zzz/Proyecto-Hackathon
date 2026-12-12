# Criterios de aceptación — SectorLink

Los escenarios son la condición mínima para considerar aceptada una función. Están derivados de RF-01 a RF-12, reglas de negocio y criterios PA-01 a PA-06 del documento base.

| ID | Dado | Cuando | Entonces | Trazabilidad |
|---|---|---|---|---|
| AC-01 | Usuario autenticado y datos válidos | Registra una organización con contacto | Se guarda la organización y su contacto | RF-01, RF-02, RN-01, PA-01 |
| AC-02 | Ya existe organización con mismo nombre y país | Intenta registrar otra | El sistema advierte posible duplicado y permite revisar | RF-02, RN-02 |
| AC-03 | Formulario sin nombre o sin contacto | Intenta guardar | Se rechaza y se informa qué dato falta | RF-02, RN-01 |
| AC-04 | Organización registrada | Metodólogo asigna tipo, ámbito, mesa y pertinencia | La clasificación queda almacenada | RF-03, RF-04, RN-03 |
| AC-05 | Usuario prepara un acercamiento | Guarda como borrador | Queda editable y no se marca como realizada | RF-05, RN-04, RN-05 |
| AC-06 | Existe borrador o registro de comunicación | Usuario confirma explícitamente la gestión | Se guarda fecha, canal, resultado y responsable; no se envía correo automáticamente | RF-06, RF-07, RN-04 a RN-06, PA-02 |
| AC-07 | Organización con gestiones anteriores | Consulta historial | Se muestran gestiones anteriores en orden cronológico y no se pierden | RF-08, RN-07 |
| AC-08 | Organización con estado actual | Usuario autorizado cambia estado | Se actualiza estado y se registra anterior, nuevo, fecha y responsable | RF-09 |
| AC-09 | Organización y responsable disponibles | Programa seguimiento con fecha | Queda pendiente y asignado | RF-10, RN-08, PA-03 |
| AC-10 | Seguimiento pendiente vencido | Consulta seguimientos | Se identifica como vencido | RF-11 |
| AC-11 | Seguimiento pendiente | Usuario registra cierre y resultado | Queda realizado y conserva fecha y resultado | RF-11, RN-09 |
| AC-12 | Hay registros para el período/filtros | Coordinador consulta reporte | Los totales y la lista corresponden a los filtros y pueden exportarse | RF-12, RN-10, PA-05, PA-06 |

## Reglas para aprobar una historia SDD

- Todos los escenarios relacionados pasan.
- La validación de entrada ocurre en servidor, no solo en la interfaz.
- Las operaciones que cambian varios registros usan transacción.
- Se conserva la trazabilidad de estados y gestiones.
- La documentación de especificación, contrato y pruebas queda sincronizada.
