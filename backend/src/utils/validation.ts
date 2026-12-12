import { z } from "zod";

export const estadoSchema = z.enum(["Identificada", "Contactada", "En seguimiento", "Vinculada", "No interesada"]);
export const organizationSchema = z.object({
  nombre: z.string().trim().min(2).max(200),
  sector: z.string().trim().min(2).max(120),
  ambito: z.string().trim().min(2).max(120),
  pais: z.string().trim().min(2).max(100),
  ciudad: z.string().trim().min(2).max(100),
  direccion: z.string().trim().max(255).default("No registrada"),
  tipo_organizacion: z.enum(["Empresa", "Academia", "Gobierno"]),
  mesa_sectorial_id: z.coerce.number().int().positive().nullable().optional(),
  pertinencia: z.enum(["Alta", "Media", "Baja"]).nullable().optional(),
  observaciones: z.string().max(2000).optional().default(""),
  contacto: z.object({
    nombre_contacto: z.string().trim().min(2).max(150),
    cargo: z.string().max(120).optional().default(""),
    correo: z.string().email().max(150).optional().or(z.literal("")),
    telefono: z.string().trim().min(5).max(40)
  })
});
export const communicationSchema = z.object({
  organizacion_id: z.coerce.number().int().positive(),
  tipo_comunicacion: z.enum(["Llamada", "Correo", "Reunion", "Observacion"]),
  fecha_comunicacion: z.string().min(10),
  canal: z.enum(["Telefono", "Correo", "Presencial", "Virtual", "Otro"]),
  resultado: z.string().trim().min(2).max(150),
  respuesta: z.enum(["CON_RESPUESTA", "SIN_RESPUESTA", "PENDIENTE"]),
  observaciones: z.string().trim().min(2).max(4000),
  es_borrador: z.boolean().default(false)
});
export const followupSchema = z.object({
  organizacion_id: z.coerce.number().int().positive(),
  fecha_programada: z.string().min(10),
  observaciones: z.string().trim().min(2).max(2000),
  usuario_responsable_id: z.coerce.number().int().positive().optional()
});
