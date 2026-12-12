import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { pool } from "../config/database";
import { env } from "../config/env";
import { authenticate } from "../middlewares/auth";
import { asyncHandler, httpError } from "../utils/asyncHandler";

const router = Router();
const credentials = z.object({ correo: z.string().email(), password: z.string().min(8).max(72) });
const publicRegistration = z.object({ nombre: z.string().trim().min(2).max(120), correo: z.string().email(), password: z.string().min(8).max(72) });

function issueToken(user: { id: number; nombre: string; correo: string; rol: string }) {
  return jwt.sign(user, env.JWT_SECRET, { expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions["expiresIn"] });
}
router.post("/register", asyncHandler(async (req, res) => {
  const data = publicRegistration.parse(req.body);
  const [existing] = await pool.execute<any[]>("SELECT id FROM usuarios WHERE correo = ?", [data.correo.toLowerCase()]);
  if (existing.length) throw httpError("Ya existe una cuenta con ese correo.", 409);
  const hash = await bcrypt.hash(data.password, 12);
  const [result] = await pool.execute<any>("INSERT INTO usuarios(nombre, correo, password_hash, rol) VALUES(?,?,?,'GESTOR')", [data.nombre, data.correo.toLowerCase(), hash]);
  const user = { id: result.insertId as number, nombre: data.nombre, correo: data.correo.toLowerCase(), rol: "GESTOR" };
  res.status(201).json({ success: true, data: { user, token: issueToken(user) } });
}));
router.post("/login", asyncHandler(async (req, res) => {
  const data = credentials.parse(req.body);
  const [rows] = await pool.execute<any[]>("SELECT id,nombre,correo,password_hash,rol,activo FROM usuarios WHERE correo = ? LIMIT 1", [data.correo.toLowerCase()]);
  const user = rows[0];
  if (!user || !user.activo || !(await bcrypt.compare(data.password, user.password_hash))) throw httpError("Correo o contraseña incorrectos.", 401);
  const safeUser = { id: user.id, nombre: user.nombre, correo: user.correo, rol: user.rol };
  res.json({ success: true, data: { user: safeUser, token: issueToken(safeUser) } });
}));
router.get("/me", authenticate, asyncHandler(async (req, res) => {
  const [rows] = await pool.execute<any[]>("SELECT id,nombre,correo,rol FROM usuarios WHERE id=? AND activo=1", [req.user!.id]);
  if (!rows[0]) throw httpError("Usuario no encontrado.", 404);
  res.json({ success: true, data: rows[0] });
}));
export default router;
