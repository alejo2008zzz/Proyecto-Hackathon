import { Router } from "express";
import { z } from "zod";
import { pool } from "../config/database";
import { allowRoles } from "../middlewares/auth";
import { asyncHandler, httpError } from "../utils/asyncHandler";
import { communicationSchema, followupSchema, organizationSchema, estadoSchema } from "../utils/validation";

const router = Router();

// Catalogs
router.get("/mesas", asyncHandler(async (_req,res)=>{
  const [rows]=await pool.query<any[]>("SELECT id,codigo,nombre,sector,regional FROM mesas_sectoriales ORDER BY nombre");
  res.json({success:true,data:rows});
}));

// Dashboard / reports
router.get("/dashboard", asyncHandler(async (_req, res) => {
  const [totals] = await pool.query<any[]>(`SELECT COUNT(*) total,
    COUNT(*) FILTER (WHERE estado_vinculacion='Identificada') identificadas,
    COUNT(*) FILTER (WHERE estado_vinculacion='Contactada') contactadas,
    COUNT(*) FILTER (WHERE estado_vinculacion='En seguimiento') en_seguimiento,
    COUNT(*) FILTER (WHERE estado_vinculacion='Vinculada') vinculadas,
    COUNT(*) FILTER (WHERE estado_vinculacion='No interesada') no_interesadas
    FROM organizaciones`);
  const [followups] = await pool.query<any[]>(`SELECT COUNT(*) pendientes,
    COUNT(*) FILTER (WHERE fecha_programada < NOW()) vencidos FROM seguimientos WHERE estado_seguimiento='Pendiente'`);
  const [recent] = await pool.query<any[]>(`SELECT o.id,o.nombre,o.sector,o.estado_vinculacion,o.creado_en
    FROM organizaciones o ORDER BY o.creado_en DESC LIMIT 6`);
  res.json({ success: true, data: { totals: totals[0], followups: followups[0], recent } });
}));

// Organizations
router.get("/organizations", asyncHandler(async (req, res) => {
  const { q = "", estado = "", sector = "", pais = "", mesa = "", page = "1", limit = "10" } = req.query as Record<string,string>;
  const p = Math.max(1, Number(page) || 1), size = Math.min(100, Math.max(1, Number(limit) || 10));
  const where: string[] = []; const values: any[] = [];
  if (q) { where.push("(o.nombre LIKE ? OR o.sector LIKE ? OR c.nombre_contacto LIKE ?)"); values.push(`%${q}%`,`%${q}%`,`%${q}%`); }
  if (estado) { where.push("o.estado_vinculacion=?"); values.push(estado); }
  if (sector) { where.push("o.sector=?"); values.push(sector); }
  if (pais) { where.push("o.pais=?"); values.push(pais); }
  if (mesa) { where.push("o.mesa_sectorial_id=?"); values.push(Number(mesa)); }
  const clause = where.length ? `WHERE ${where.join(" AND ")}` : "";
  const [rows] = await pool.query<any[]>(`SELECT DISTINCT o.*,m.nombre AS mesa_sectorial,
    u.nombre AS responsable,(SELECT c2.correo FROM contactos c2 WHERE c2.organizacion_id=o.id ORDER BY c2.es_principal DESC,c2.id LIMIT 1) AS correo
    FROM organizaciones o LEFT JOIN mesas_sectoriales m ON m.id=o.mesa_sectorial_id
    LEFT JOIN usuarios u ON u.id=o.usuario_responsable_id LEFT JOIN contactos c ON c.organizacion_id=o.id
    ${clause} ORDER BY o.creado_en DESC LIMIT ? OFFSET ?`, [...values, size, (p-1)*size]);
  const [count] = await pool.query<any[]>(`SELECT COUNT(DISTINCT o.id) total FROM organizaciones o LEFT JOIN contactos c ON c.organizacion_id=o.id ${clause}`, values);
  res.json({ success: true, data: rows, pagination: { page:p, limit:size, total:count[0].total, pages:Math.ceil(count[0].total/size) } });
}));
router.post("/organizations", allowRoles("ADMIN","FACILITADOR","GESTOR"), asyncHandler(async (req,res) => {
  const d = organizationSchema.parse(req.body);
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const [dupes] = await conn.query<any[]>("SELECT id,nombre,pais FROM organizaciones WHERE LOWER(nombre)=LOWER(?) AND LOWER(pais)=LOWER(?)", [d.nombre,d.pais]);
    const [result] = await conn.execute<any>(`INSERT INTO organizaciones
      (nombre,sector,ambito,pais,ciudad,direccion,tipo_organizacion,mesa_sectorial_id,usuario_responsable_id,pertinencia,observaciones)
      VALUES(?,?,?,?,?,?,?,?,?,?,?)`, [d.nombre,d.sector,d.ambito,d.pais,d.ciudad,d.direccion,d.tipo_organizacion,d.mesa_sectorial_id ?? null,req.user!.id,d.pertinencia ?? null,d.observaciones]);
    await conn.execute("INSERT INTO contactos(organizacion_id,nombre_contacto,cargo,correo,telefono,es_principal) VALUES(?,?,?,?,?,1)",
      [result.insertId,d.contacto.nombre_contacto,d.contacto.cargo,d.contacto.correo || null,d.contacto.telefono]);
    await conn.execute("INSERT INTO historial_estados(organizacion_id,usuario_responsable_id,estado_anterior,estado_nuevo,observaciones) VALUES(?,?,NULL,'Identificada','Registro inicial')",[result.insertId,req.user!.id]);
    await conn.commit();
    res.status(201).json({ success:true, data:{ id:result.insertId, posibles_duplicados:dupes } });
  } catch(e) { await conn.rollback(); throw e; } finally { conn.release(); }
}));
router.get("/organizations/:id", asyncHandler(async (req,res) => {
  const id=Number(req.params.id);
  const [org] = await pool.execute<any[]>("SELECT o.*,m.nombre mesa_sectorial,u.nombre responsable FROM organizaciones o LEFT JOIN mesas_sectoriales m ON m.id=o.mesa_sectorial_id LEFT JOIN usuarios u ON u.id=o.usuario_responsable_id WHERE o.id=?",[id]);
  if(!org[0]) throw httpError("Organización no encontrada.",404);
  const [contacts] = await pool.execute<any[]>("SELECT * FROM contactos WHERE organizacion_id=? ORDER BY es_principal DESC,id",[id]);
  const [history] = await pool.execute<any[]>("SELECT h.*,u.nombre responsable FROM historial_estados h JOIN usuarios u ON u.id=h.usuario_responsable_id WHERE h.organizacion_id=? ORDER BY h.cambiado_en DESC",[id]);
  const [communications] = await pool.execute<any[]>("SELECT c.*,u.nombre responsable FROM comunicaciones c JOIN usuarios u ON u.id=c.usuario_responsable_id WHERE c.organizacion_id=? ORDER BY c.fecha_comunicacion DESC",[id]);
  res.json({success:true,data:{...org[0],contactos:contacts,historial:history,comunicaciones:communications}});
}));
router.put("/organizations/:id", allowRoles("ADMIN","FACILITADOR","GESTOR","METODOLOGO"), asyncHandler(async(req,res)=>{
  const d=organizationSchema.omit({contacto:true}).partial().parse(req.body);
  const id=Number(req.params.id);
  const [result]=await pool.execute<any>(`UPDATE organizaciones SET
    nombre=COALESCE(?,nombre),sector=COALESCE(?,sector),ambito=COALESCE(?,ambito),pais=COALESCE(?,pais),
    ciudad=COALESCE(?,ciudad),direccion=COALESCE(?,direccion),tipo_organizacion=COALESCE(?,tipo_organizacion),
    mesa_sectorial_id=COALESCE(?,mesa_sectorial_id),pertinencia=COALESCE(?,pertinencia),observaciones=COALESCE(?,observaciones)
    WHERE id=?`,[d.nombre??null,d.sector??null,d.ambito??null,d.pais??null,d.ciudad??null,d.direccion??null,d.tipo_organizacion??null,d.mesa_sectorial_id??null,d.pertinencia??null,d.observaciones??null,id]);
  if(!result.affectedRows) throw httpError("Organización no encontrada.",404);
  res.json({success:true,message:"Organización actualizada."});
}));
router.patch("/organizations/:id/status", allowRoles("ADMIN","FACILITADOR","GESTOR"), asyncHandler(async(req,res)=>{
  const {estado,observaciones=""}=req.body as {estado:string;observaciones?:string};
  const next=estadoSchema.parse(estado), id=Number(req.params.id);
  const conn=await pool.getConnection();
  try {
    await conn.beginTransaction();
    const [rows]=await conn.execute<any[]>("SELECT estado_vinculacion FROM organizaciones WHERE id=? FOR UPDATE",[id]);
    if(!rows[0]) throw httpError("Organización no encontrada.",404);
    const prev=rows[0].estado_vinculacion;
    await conn.execute("UPDATE organizaciones SET estado_vinculacion=? WHERE id=?",[next,id]);
    await conn.execute("INSERT INTO historial_estados(organizacion_id,usuario_responsable_id,estado_anterior,estado_nuevo,observaciones) VALUES(?,?,?,?,?)",[id,req.user!.id,prev,next,observaciones]);
    await conn.commit();
    res.json({success:true,message:"Estado actualizado y guardado en el historial."});
  } catch(e){await conn.rollback();throw e;} finally{conn.release();}
}));
router.delete("/organizations/:id", allowRoles("ADMIN"), asyncHandler(async(req,res)=>{
  const [result]=await pool.execute<any>("DELETE FROM organizaciones WHERE id=?",[Number(req.params.id)]);
  if(!result.affectedRows) throw httpError("Organización no encontrada.",404);
  res.json({success:true,message:"Organización eliminada."});
}));
router.get("/organizations/:id/history", asyncHandler(async(req,res)=>{
  const [rows]=await pool.execute<any[]>(`SELECT * FROM (
    SELECT h.id,h.organizacion_id,'ESTADO' tipo,h.estado_anterior,h.estado_nuevo,h.observaciones,h.cambiado_en fecha,h.usuario_responsable_id,u.nombre responsable
    FROM historial_estados h JOIN usuarios u ON u.id=h.usuario_responsable_id WHERE h.organizacion_id=?
    UNION ALL
    SELECT c.id,c.organizacion_id,'COMUNICACION' tipo,NULL estado_anterior,c.tipo_comunicacion estado_nuevo,c.observaciones,c.fecha_comunicacion fecha,c.usuario_responsable_id,u.nombre responsable
    FROM comunicaciones c JOIN usuarios u ON u.id=c.usuario_responsable_id WHERE c.organizacion_id=?
  ) historial ORDER BY fecha DESC`,[Number(req.params.id),Number(req.params.id)]);
  res.json({success:true,data:rows});
}));
router.post("/organizations/:id/contacts", allowRoles("ADMIN","FACILITADOR","GESTOR"), asyncHandler(async(req,res)=>{
  const d = zContact.parse(req.body);
  const [result]=await pool.execute<any>("INSERT INTO contactos(organizacion_id,nombre_contacto,cargo,correo,telefono,es_principal) VALUES(?,?,?,?,?,?)",[Number(req.params.id),d.nombre_contacto,d.cargo||null,d.correo||null,d.telefono,d.es_principal?1:0]);
  res.status(201).json({success:true,data:{id:result.insertId}});
}));
router.get("/organizations/:id/contacts", asyncHandler(async(req,res)=>{
  const [rows]=await pool.execute<any[]>("SELECT * FROM contactos WHERE organizacion_id=? ORDER BY es_principal DESC,id",[Number(req.params.id)]);
  res.json({success:true,data:rows});
}));

// Communications: registering a draft never sends it; confirmation only records the user's explicit action.
router.get("/communications", asyncHandler(async(req,res)=>{
  const [rows]=await pool.query<any[]>(`SELECT c.*,o.nombre organizacion,u.nombre responsable FROM comunicaciones c
    JOIN organizaciones o ON o.id=c.organizacion_id JOIN usuarios u ON u.id=c.usuario_responsable_id ORDER BY c.fecha_comunicacion DESC`);
  res.json({success:true,data:rows});
}));
router.post("/communications", allowRoles("ADMIN","FACILITADOR","GESTOR"), asyncHandler(async(req,res)=>{
  const d=communicationSchema.parse(req.body);
  const [result]=await pool.execute<any>(`INSERT INTO comunicaciones
    (organizacion_id,usuario_responsable_id,tipo_comunicacion,fecha_comunicacion,canal,resultado,respuesta,observaciones,es_borrador,enviado)
    VALUES(?,?,?,?,?,?,?,?,?,0)`,[d.organizacion_id,req.user!.id,d.tipo_comunicacion,d.fecha_comunicacion,d.canal,d.resultado,d.respuesta,d.observaciones,d.es_borrador?1:0]);
  res.status(201).json({success:true,data:{id:result.insertId,estado:d.es_borrador?"BORRADOR":"REGISTRADA"}});
}));
router.patch("/communications/:id/confirm", allowRoles("ADMIN","FACILITADOR","GESTOR"), asyncHandler(async(req,res)=>{
  const [result]=await pool.execute<any>("UPDATE comunicaciones SET enviado=1,es_borrador=0,fecha_envio=NOW() WHERE id=? AND usuario_responsable_id=? AND enviado=0",[Number(req.params.id),req.user!.id]);
  if(!result.affectedRows) throw httpError("No se encontró el borrador o no puedes confirmarlo.",404);
  res.json({success:true,message:"La comunicación quedó marcada como realizada. No se envió automáticamente ningún correo ni llamada."});
}));

// Follow-ups
router.get("/followups", asyncHandler(async(req,res)=>{
  const estado=String(req.query.estado||"");
  const where=estado ? "WHERE s.estado_seguimiento=?" : "";
  const args=estado?[estado]:[];
  const [rows]=await pool.query<any[]>(`SELECT s.*,o.nombre organizacion,u.nombre responsable,
    (s.estado_seguimiento='Pendiente' AND s.fecha_programada<NOW()) vencido
    FROM seguimientos s JOIN organizaciones o ON o.id=s.organizacion_id JOIN usuarios u ON u.id=s.usuario_responsable_id ${where}
    ORDER BY s.fecha_programada`,args);
  res.json({success:true,data:rows});
}));
router.post("/followups", allowRoles("ADMIN","FACILITADOR","GESTOR"), asyncHandler(async(req,res)=>{
  const d=followupSchema.parse(req.body);
  const responsible=d.usuario_responsable_id||req.user!.id;
  const [result]=await pool.execute<any>("INSERT INTO seguimientos(organizacion_id,usuario_responsable_id,fecha_programada,observaciones) VALUES(?,?,?,?)",[d.organizacion_id,responsible,d.fecha_programada,d.observaciones]);
  res.status(201).json({success:true,data:{id:result.insertId}});
}));
router.patch("/followups/:id/complete", allowRoles("ADMIN","FACILITADOR","GESTOR"), asyncHandler(async(req,res)=>{
  const {resultado}=z.object({resultado:z.string().trim().min(2).max(2000)}).parse(req.body);
  const [result]=await pool.execute<any>("UPDATE seguimientos SET estado_seguimiento='Realizado',resultado=?,fecha_realizacion=NOW() WHERE id=?",[resultado,Number(req.params.id)]);
  if(!result.affectedRows) throw httpError("Seguimiento no encontrado.",404);
  res.json({success:true,message:"Seguimiento cerrado con fecha y resultado."});
}));

// Reports
router.get("/reports/summary", allowRoles("ADMIN","METODOLOGO","COORDINADOR","GESTOR"), asyncHandler(async(_req,res)=>{
  const [rows]=await pool.query<any[]>(`SELECT
    COUNT(*) total,
    COUNT(*) FILTER (WHERE estado_vinculacion='Identificada') identificadas,
    COUNT(*) FILTER (WHERE estado_vinculacion='Contactada') contactadas,
    COUNT(*) FILTER (WHERE estado_vinculacion='En seguimiento') en_seguimiento,
    COUNT(*) FILTER (WHERE estado_vinculacion='Vinculada') vinculadas,
    COUNT(*) FILTER (WHERE estado_vinculacion='No interesada') no_interesadas
    FROM organizaciones`);
  const [responses]=await pool.query<any[]>(`SELECT
    COUNT(*) FILTER (WHERE respuesta='CON_RESPUESTA') con_respuesta,
    COUNT(*) FILTER (WHERE respuesta='SIN_RESPUESTA') sin_respuesta
    FROM comunicaciones WHERE enviado=1`);
  res.json({success:true,data:{...rows[0],...responses[0]}});
}));
router.get("/reports/organizations", allowRoles("ADMIN","METODOLOGO","COORDINADOR","GESTOR"), asyncHandler(async(req,res)=>{
  const {estado,sector,pais,mesa,desde,hasta}=req.query as Record<string,string>;
  const conditions:string[]=[];const args:any[]=[];
  if(estado){conditions.push("o.estado_vinculacion=?");args.push(estado);}
  if(sector){conditions.push("o.sector=?");args.push(sector);}
  if(pais){conditions.push("o.pais=?");args.push(pais);}
  if(mesa){conditions.push("o.mesa_sectorial_id=?");args.push(Number(mesa));}
  if(desde){conditions.push("o.fecha_registro>=?");args.push(desde);}
  if(hasta){conditions.push("o.fecha_registro<=?");args.push(hasta);}
  const [rows]=await pool.query<any[]>(`SELECT o.id,o.nombre,o.sector,o.ambito,o.pais,o.ciudad,o.tipo_organizacion,o.estado_vinculacion,o.fecha_registro,m.nombre mesa_sectorial
    FROM organizaciones o LEFT JOIN mesas_sectoriales m ON m.id=o.mesa_sectorial_id
    ${conditions.length?"WHERE "+conditions.join(" AND "):""} ORDER BY o.fecha_registro DESC`,args);
  res.json({success:true,data:rows});
}));

const zContact = z.object({
  nombre_contacto:z.string().trim().min(2).max(150),
  cargo:z.string().max(120).optional().default(""),
  correo:z.string().email().optional().or(z.literal("")),
  telefono:z.string().trim().min(5).max(40),
  es_principal:z.boolean().optional().default(false)
});
export default router;
