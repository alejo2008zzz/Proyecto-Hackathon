import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";

export function authenticate(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    return res.status(401).json({ success: false, message: "Se requiere un token Bearer." });
  }
  try {
    const payload = jwt.verify(header.slice(7), env.JWT_SECRET) as Express.Request["user"];
    if (!payload?.id) throw new Error("Token inválido");
    req.user = payload;
    next();
  } catch {
    return res.status(401).json({ success: false, message: "La sesión no es válida o ha expirado." });
  }
}

export function allowRoles(...roles: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.rol)) {
      return res.status(403).json({ success: false, message: "No tienes permisos para realizar esta acción." });
    }
    next();
  };
}
