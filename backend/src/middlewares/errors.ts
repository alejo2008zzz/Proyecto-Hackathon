
import { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";

export function notFound(req: Request, res: Response) {
  res.status(404).json({
    success: false,
    message: "La ruta solicitada no existe.",
    ruta: req.originalUrl,
    metodo: req.method
  });
}

export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  if (error instanceof ZodError) {
    return res.status(400).json({
      success: false,
      message: "Datos inválidos.",
      errors: error.issues
    });
  }

  const err = error as Error & { status?: number };
  const status = err.status || 500;

  console.error(error);

  return res.status(status).json({
    success: false,
    message: status >= 500
      ? "Error interno del servidor."
      : err.message
  });
}
