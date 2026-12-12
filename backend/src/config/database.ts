import { Pool, PoolClient, QueryResult, types } from "pg";
import { env } from "./env";

// PostgreSQL devuelve BIGINT como texto por defecto. Los IDs de esta app
// se manejan como números y se asume que están dentro del rango seguro.
types.setTypeParser(20, (value) => Number(value));

const pgPool = new Pool({
  host: env.DB_HOST,
  port: env.DB_PORT,
  user: env.DB_USER,
  password: env.DB_PASSWORD,
  database: env.DB_NAME,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000
});

// Permite conservar las consultas del proyecto que usan ? como marcador.
function prepareSql(sql: string): string {
  let index = 0;
  return sql.replace(/\?/g, () => `$${++index}`).replace(/\bLIKE\b/gi, "ILIKE");
}

async function run<T = any>(executor: Pool | PoolClient, sql: string, params: any[] = []): Promise<[T]> {
  const isInsert = /^\s*INSERT\s+INTO/i.test(sql);
  const finalSql = isInsert && !/\bRETURNING\b/i.test(sql)
    ? `${prepareSql(sql).trim().replace(/;$/, "")} RETURNING id`
    : prepareSql(sql);
  const result: QueryResult = await executor.query(finalSql, params);

  if (/^\s*(SELECT|WITH)\b/i.test(sql)) {
    return [result.rows as T];
  }

  return [{
    insertId: result.rows[0]?.id,
    affectedRows: result.rowCount ?? 0,
    rows: result.rows
  } as T];
}

class Connection {
  constructor(private client: PoolClient) {}
  query<T = any>(sql: string, params: any[] = []) { return run<T>(this.client, sql, params); }
  execute<T = any>(sql: string, params: any[] = []) { return run<T>(this.client, sql, params); }
  beginTransaction() { return this.client.query("BEGIN"); }
  commit() { return this.client.query("COMMIT"); }
  rollback() { return this.client.query("ROLLBACK"); }
  release() { this.client.release(); }
}

export const pool = {
  query<T = any>(sql: string, params: any[] = []) { return run<T>(pgPool, sql, params); },
  execute<T = any>(sql: string, params: any[] = []) { return run<T>(pgPool, sql, params); },
  async getConnection() { return new Connection(await pgPool.connect()); },
  end() { return pgPool.end(); }
};

export async function checkDatabase(): Promise<void> {
  await pgPool.query("SELECT 1");
  console.log("Conexión a PostgreSQL establecida.");
}
