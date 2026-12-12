import app from "./app";
import { env } from "./config/env";
import { checkDatabase, pool } from "./config/database";

async function start() {
  await checkDatabase();
  app.listen(env.PORT, ()=>console.log(`SectorLink API en http://localhost:${env.PORT}`));
}
start().catch(async error=>{ console.error("No fue posible iniciar SectorLink:",error.message); await pool.end(); process.exit(1); });
