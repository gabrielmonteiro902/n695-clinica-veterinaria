import { Pool, type QueryResultRow } from "pg";

const globalForDb = globalThis as unknown as { pool?: Pool };

/** Uma única conexão compartilhada, criada só quando a primeira consulta acontece. */
function getPool(): Pool {
  if (!process.env.DATABASE_URL) {
    throw new Error("A variável DATABASE_URL não foi definida.");
  }
  globalForDb.pool ??= new Pool({ connectionString: process.env.DATABASE_URL });
  return globalForDb.pool;
}

/** Executa uma consulta parametrizada (protegida contra injeção de SQL). */
export async function query<Row extends QueryResultRow>(
  sql: string,
  params: unknown[] = [],
): Promise<Row[]> {
  const result = await getPool().query<Row>(sql, params);
  return result.rows;
}

export function isForeignKeyViolation(error: unknown): boolean {
  return (error as { code?: string })?.code === "23503";
}
