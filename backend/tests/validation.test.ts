import test from "node:test";
import assert from "node:assert/strict";
import { communicationSchema, followupSchema, organizationSchema, estadoSchema } from "../src/utils/validation";

test("RF-02: organización exige nombre y un contacto con teléfono", () => {
  const valid = organizationSchema.safeParse({
    nombre: "Empresa de Prueba", sector: "Tecnología", ambito: "Software",
    pais: "Colombia", ciudad: "Bogotá", tipo_organizacion: "Empresa",
    contacto: { nombre_contacto: "Ana Pérez", telefono: "3000000000" }
  });
  assert.equal(valid.success, true);
  const invalid = organizationSchema.safeParse({ nombre: "", contacto: {} });
  assert.equal(invalid.success, false);
});

test("RF-09: solo acepta los cinco estados documentados", () => {
  assert.equal(estadoSchema.safeParse("Vinculada").success, true);
  assert.equal(estadoSchema.safeParse("En proceso").success, false);
});

test("RF-06 y RF-07: comunicación exige canal, fecha y resultado", () => {
  assert.equal(communicationSchema.safeParse({
    organizacion_id: 1, tipo_comunicacion: "Llamada", fecha_comunicacion: "2026-12-11 10:00:00",
    canal: "Telefono", resultado: "Contestó", respuesta: "CON_RESPUESTA",
    observaciones: "Se explicó el proceso", es_borrador: false
  }).success, true);
});

test("RF-10: seguimiento exige fecha y observación", () => {
  assert.equal(followupSchema.safeParse({
    organizacion_id: 1, fecha_programada: "2026-12-20 09:00:00", observaciones: "Volver a contactar"
  }).success, true);
});
