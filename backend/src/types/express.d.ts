import "express";
declare global {
  namespace Express {
    interface Request {
      user?: { id: number; nombre: string; correo: string; rol: string };
    }
  }
}
export {};
