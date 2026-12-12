# Especificación del producto — SectorLink

**Versión:** 1.0.0  
**Base:** Documento “Documentacion - SectorLink” del RETO B, fechado 11/12/2026.  
**Propósito:** centralizar organizaciones, contactos y gestiones para controlar el proceso de vinculación a Mesas Sectoriales.

## Problema y objetivo

La información de organizaciones interesadas está dispersa. Esto dificulta consultar datos, conocer los contactos realizados y hacer seguimiento. SectorLink centraliza organizaciones, clasificación, comunicaciones, seguimientos, estados e indicadores.

## Alcance

Incluye registro y clasificación de organizaciones, contactos, pertinencia, borradores y registro de comunicaciones, gestiones y respuestas, historial, estados, programación y cierre de seguimientos, alertas de vencimiento, indicadores y reportes descargables.

## Actores y permisos

| Actor | Responsabilidad funcional | Permiso previsto |
|---|---|---|
| Facilitador de Mesa Sectorial | Registrar organizaciones, preparar comunicaciones y programar seguimientos. | Crear organizaciones, contactos, borradores y seguimientos. |
| Gestor sectorial | Registrar comunicaciones y actualizar información relacionada con la gestión. | Registrar gestiones y actualizar organizaciones. |
| Metodólogo | Clasificar organizaciones por ámbito y pertinencia. | Actualizar ámbito y pertinencia. |
| Coordinador de Mesa Sectorial | Consultar indicadores y reportes. | Lectura de reportes e indicadores. |
| Administrador técnico (adicional) | Gestionar accesos y soporte de plataforma. | Administración técnica. |

## Requisitos funcionales

| Código | Requisito | Especificación verificable |
|---|---|---|
| RF-01 | Registrar organizaciones | Permitir guardar los datos básicos de una organización. |
| RF-02 | Validar información | Exigir nombre y al menos un medio de contacto; advertir posibles duplicados por nombre y país. |
| RF-03 | Clasificar organizaciones | Clasificar por tipo de entidad, ámbito y Mesa Sectorial. |
| RF-04 | Registrar pertinencia | Guardar la valoración de pertinencia. |
| RF-05 | Preparar comunicaciones | Crear borradores revisables y editables por el usuario. |
| RF-06 | Registrar comunicaciones | Guardar fecha y canal de comunicaciones realizadas. |
| RF-07 | Registrar gestiones y respuestas | Guardar fecha, tipo de gestión, observaciones y responsable. |
| RF-08 | Consultar historial | Conservar y mostrar las gestiones anteriores por organización. |
| RF-09 | Actualizar estado | Permitir actualizar el estado de vinculación. |
| RF-10 | Programar seguimientos | Asignar fecha y responsable a próximos contactos. |
| RF-11 | Controlar seguimientos | Identificar vencidos y cerrarlos como realizados conservando fecha y resultado. |
| RF-12 | Consultar indicadores y reportes | Mostrar totales identificadas, contactadas, con respuesta, sin respuesta y vinculadas; filtrar por Mesa, sector, país, estado y período; descargar resultados. |

## Requisitos no funcionales

- RNF-01 Usabilidad: interfaz sencilla y fácil de utilizar.
- RNF-02 Seguridad: acceso limitado a usuarios autorizados.
- RNF-03 Integridad: información correcta y organizada.
- RNF-04 Rendimiento: consultas en tiempos adecuados.
- RNF-05 Disponibilidad: sistema disponible durante su operación.
- RNF-06 Mantenimiento: permitir futuras mejoras y ajustes.

## Estados de vinculación

1. **Identificada:** registrada y aún sin confirmar un contacto.
2. **Contactada:** se realizó un primer acercamiento.
3. **En seguimiento:** se realizan nuevas gestiones o se esperan avances.
4. **Vinculada:** completó el proceso de vinculación.
5. **No interesada:** manifestó que no desea participar.

## Reglas de negocio

- RN-01 Toda organización debe tener nombre y al menos un medio de contacto.
- RN-02 Advertir posibles duplicados por nombre y país; no bloquear automáticamente el registro.
- RN-03 Toda organización debe clasificarse por tipo de entidad y ámbito.
- RN-04 Una comunicación solo se considera realizada cuando el usuario confirma esa acción.
- RN-05 No enviar comunicaciones sin acción explícita del usuario. La versión actual registra la actividad, no envía correos ni realiza llamadas.
- RN-06 Cada gestión conserva fecha, tipo, observación y responsable.
- RN-07 El historial previo no se elimina al agregar una gestión.
- RN-08 Todo seguimiento tiene fecha y responsable.
- RN-09 Al cerrar un seguimiento se conserva fecha y resultado.
- RN-10 Los indicadores corresponden a registros y filtros seleccionados.

## Entidades principales

Usuario, Mesa Sectorial, Organización, Contacto, Comunicación/Gestión, Seguimiento e Historial de estados. El detalle de campos y relaciones se encuentra en `backend/database/schema.sql`.

## Fuera del alcance actual

- Envío automático de correos, llamadas o mensajes.
- Integración con plataformas externas de mensajería.
- Aplicación móvil nativa.
- Automatización de decisiones de pertinencia.
