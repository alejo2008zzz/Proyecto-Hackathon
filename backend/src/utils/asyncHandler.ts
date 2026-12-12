import { Request, Response, NextFunction, RequestHandler } from "express";
export const asyncHandler = (fn: (req: Request, res: Response, next: NextFunction) => Promise<unknown>): RequestHandler =>
  (req, res, next) => { Promise.resolve(fn(req, res, next)).catch(next); };
export function httpError(message: string, status = 400) {
  return Object.assign(new Error(message), { status });
}
