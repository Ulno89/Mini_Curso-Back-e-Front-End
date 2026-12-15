import { Pool } from "pg";

const globalForPg = globalThis;

export function query(text, values = []) {
  if (!globalForPg.pgPool) {
    if (!process.env.DATABASE_URL) {
      throw new Error("Defina DATABASE_URL no arquivo .env.local");
    }

    globalForPg.pgPool = new Pool({
      connectionString: process.env.DATABASE_URL,
    });
  }

  return globalForPg.pgPool.query(text, values);
}
