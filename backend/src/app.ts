
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { env } from "./config/env";
import authRoutes from "./routes/auth.routes";
import apiRoutes from "./routes/api.routes";
import { authenticate } from "./middlewares/auth";
import { errorHandler, notFound } from "./middlewares/errors";

const app = express();

app.use(helmet());
app.use(cors({
  origin: env.FRONTEND_URL.split(",").map(v => v.trim()),
  credentials: true
}));

app.use(express.json({ limit: "1mb" }));

// Ruta principal
app.get("/", (_req, res) => {
  res.json({
    success: true,
    message: "Bienvenido a SectorLink API",
    version: "1.0.0"
  });
});

// Estado del servidor
app.get("/api/health", (_req, res) => {
  res.json({
    success: true,
    message: "SectorLink API disponible"
  });
});

// Información de la API
app.get("/api/v1", (_req, res) => {
  res.json({
    success: true,
    message: "API SectorLink funcionando",
    endpoints: [
      "/api/v1/auth",
      "/api/v1/organizations",
      "/api/v1/communications",
      "/api/v1/followups",
      "/api/v1/reports"
    ]
  });
});

// Rutas
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1", authenticate, apiRoutes);

// Manejo de errores
app.use(notFound);
app.use(errorHandler);

export default app;
